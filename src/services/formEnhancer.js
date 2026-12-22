const ENDPOINT = '/.netlify/functions/submit-form';
const pendingForms = new WeakSet();

function ready(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
  } else {
    callback();
  }
}

function normalizeKey(key) {
  return String(key || '')
    .trim()
    .replace(/\*/g, '')
    .replace(/\(required\)/gi, '')
    .replace(/[^a-zA-Z0-9_\-\s.:[\]]+/g, '')
    .replace(/[-_\s]+(.)?/g, (_, chr) => (chr ? chr.toUpperCase() : ''))
    .replace(/[.:[\]]+(.)?/g, (_, chr) => (chr ? chr.toUpperCase() : ''))
    .replace(/^(.)/, (chr) => chr.toLowerCase());
}

function labelForField(field) {
  if (field.id) {
    const labels = Array.from(field.form?.querySelectorAll('label[for]') || []);
    const label = labels.find((item) => item.getAttribute('for') === field.id);
    if (label?.textContent) return label.textContent;
  }

  const wrappingLabel = field.closest('label');
  if (wrappingLabel?.textContent) return wrappingLabel.textContent;

  const previous = field.previousElementSibling;
  if (previous?.tagName === 'LABEL' && previous.textContent) return previous.textContent;

  return '';
}

function keyForField(field) {
  return normalizeKey(
    field.name ||
      field.id ||
      field.dataset.field ||
      field.dataset.name ||
      field.getAttribute('aria-label') ||
      field.getAttribute('placeholder') ||
      labelForField(field)
  );
}

function hasAnyKey(payload, patterns) {
  return Object.keys(payload).some((key) => {
    const normalized = key.toLowerCase();
    return patterns.some((pattern) => pattern.test(normalized));
  });
}

function inferType(form, payload = {}) {
  const marker = [
    form.dataset.formType,
    form.getAttribute('name'),
    form.id,
    form.getAttribute('action'),
    form.className,
    form.closest('[id],[class]')?.id,
    form.closest('[id],[class]')?.className,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (marker.includes('newsletter') || marker.includes('subscribe')) return 'newsletter';
  if (marker.includes('volunteer')) return 'volunteer';
  if (marker.includes('donat')) return 'donation';
  if (marker.includes('partner')) return 'partnership';
  if (marker.includes('contact')) return 'contact';

  const hasEmail = hasAnyKey(payload, [/email$/]) || Boolean(form.querySelector('input[type="email"]'));
  const hasName = hasAnyKey(payload, [/^name$/, /name$/, /fullname$/]);
  const hasMessage = hasAnyKey(payload, [/message$/, /comments$/, /details$/, /description$/]);
  const hasSubject = hasAnyKey(payload, [/subject$/, /topic$/, /reason$/]);
  const hasTextarea = Boolean(form.querySelector('textarea'));

  if (hasEmail && !hasName && !hasMessage && !hasSubject && !hasTextarea) {
    return 'newsletter';
  }

  return form.dataset.formType || 'general';
}

function formPayload(form) {
  const data = new FormData(form);
  const payload = {};

  for (const [key, value] of data.entries()) {
    if (value instanceof File) continue;
    const normalized = normalizeKey(key);
    if (payload[normalized]) {
      payload[normalized] = Array.isArray(payload[normalized])
        ? [...payload[normalized], value]
        : [payload[normalized], value];
    } else {
      payload[normalized] = String(value).trim();
    }
  }

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    if (field.disabled || field.type === 'submit' || field.type === 'button' || field.type === 'file') {
      return;
    }

    if ((field.type === 'checkbox' || field.type === 'radio') && !field.checked) {
      return;
    }

    const key = keyForField(field);
    if (!key || payload[key]) return;
    payload[key] = String(field.value || '').trim();
  });

  return payload;
}

function first(payload, keys, patterns = []) {
  for (const key of keys) {
    if (payload[key]) return payload[key];
  }

  for (const [key, value] of Object.entries(payload)) {
    if (!value) continue;
    const normalized = key.toLowerCase();
    if (patterns.some((pattern) => pattern.test(normalized))) return value;
  }

  return '';
}

function validate(type, payload) {
  const errors = {};
  const email = first(payload, ['email', 'emailAddress'], [/email$/]);
  const fullName = first(payload, ['fullName', 'name', 'full_name', 'firstName'], [
    /^name$/,
    /name$/,
    /fullname$/,
  ]);
  const phone = first(payload, ['phone', 'phoneNumber', 'tel'], [/phone$/, /tel$/]);
  const message = first(payload, ['message', 'comments', 'details', 'description'], [
    /message$/,
    /comments$/,
    /details$/,
    /description$/,
  ]);

  if (type !== 'newsletter' && !fullName) errors.fullName = 'Full name is required.';
  if (!email) errors.email = 'Email address is required.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (phone && !/^[+()\-\s.\d]{7,30}$/.test(phone)) errors.phone = 'Enter a valid phone number.';
  if ((type === 'contact' || type === 'partnership') && !message) {
    errors.message = 'Message is required.';
  }
  if (type === 'volunteer' && !phone) errors.phone = 'Phone number is required.';

  return errors;
}

function ensureHoneypot(form) {
  if (form.querySelector('[name="_dkollah_company_site"]')) return;

  const field = document.createElement('div');
  field.setAttribute('aria-hidden', 'true');
  field.style.position = 'absolute';
  field.style.left = '-10000px';
  field.style.width = '1px';
  field.style.height = '1px';
  field.style.overflow = 'hidden';
  field.innerHTML = '<label>Website <input type="text" name="_dkollah_company_site" tabindex="-1" autocomplete="off"></label>';
  form.appendChild(field);
}

function statusNode(form) {
  let node = form.querySelector('[data-form-status]');
  if (!node) {
    node = document.createElement('div');
    node.setAttribute('data-form-status', '');
    node.setAttribute('role', 'status');
    node.setAttribute('aria-live', 'polite');
    node.style.marginTop = '0.75rem';
    form.appendChild(node);
  }
  return node;
}

function setStatus(form, type, message) {
  const node = statusNode(form);
  node.textContent = message || '';
  node.dataset.state = type || '';
  node.style.color = type === 'error' ? '#b91c1c' : type === 'success' ? '#166534' : '#374151';
}

function setLoading(form, loading) {
  const buttons = form.querySelectorAll('button[type="submit"], input[type="submit"]');
  form.setAttribute('aria-busy', loading ? 'true' : 'false');
  buttons.forEach((button) => {
    if (loading) {
      button.dataset.originalText = button.value || button.textContent || '';
      button.disabled = true;
      if ('value' in button) button.value = 'Sending...';
      else button.textContent = 'Sending...';
    } else {
      button.disabled = false;
      const original = button.dataset.originalText;
      if (original) {
        if ('value' in button) button.value = original;
        else button.textContent = original;
      }
    }
  });
}

async function submitForm(form) {
  if (pendingForms.has(form)) return;

  const payload = formPayload(form);
  const type = inferType(form, payload);
  const errors = validate(type, payload);

  if (Object.keys(errors).length > 0) {
    const firstError = Object.values(errors)[0];
    setStatus(form, 'error', firstError);
    form.dispatchEvent(new CustomEvent('form:error', { detail: { errors } }));
    return;
  }

  pendingForms.add(form);
  setLoading(form, true);
  setStatus(form, 'loading', 'Sending...');

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        type,
        payload,
        sourcePage: window.location.href,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.ok === false) {
      const fieldMessage = data.fields ? Object.values(data.fields)[0] : '';
      throw new Error(fieldMessage || data.error || 'Submission failed.');
    }

    form.reset();
    setStatus(form, 'success', data.message || 'Thank you. Your submission was received.');
    form.dispatchEvent(new CustomEvent('form:success', { detail: data }));
  } catch (error) {
    setStatus(form, 'error', error.message || 'Something went wrong. Please try again.');
    form.dispatchEvent(new CustomEvent('form:error', { detail: { error } }));
  } finally {
    pendingForms.delete(form);
    setLoading(form, false);
  }
}

function enhanceForm(form) {
  if (form.dataset.noEnhance === 'true' || form.dataset.enhancedSubmission === 'true') return;
  form.dataset.enhancedSubmission = 'true';
  ensureHoneypot(form);

  form.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      submitForm(form);
    },
    true
  );
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
ready(() => {
  document.querySelectorAll('form').forEach(enhanceForm);

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches('form')) enhanceForm(node);
        node.querySelectorAll?.('form').forEach(enhanceForm);
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
});
}
