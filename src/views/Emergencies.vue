<template>
  <main class="bg-[#fffaf5] text-[#101828]">
    <section class="relative isolate overflow-hidden bg-[#111827] text-white">
      <img
        class="absolute inset-0 -z-20 h-full w-full object-cover"
        src="https://images.unsplash.com/photo-1609139003551-ee40f5f73ec0?auto=format&fit=crop&w=1800&q=85"
        alt=""
      />
      <div
        class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,20,48,0.92),rgba(9,20,48,0.7)_48%,rgba(229,51,42,0.54)),linear-gradient(0deg,rgba(9,20,48,0.65),rgba(9,20,48,0.1))]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto grid min-h-[620px] w-[min(1180px,calc(100%-2rem))] items-end pb-16 pt-32">
        <div class="max-w-4xl">
          <p class="mb-4 inline-flex bg-[#e5332a] px-4 py-2 text-sm font-black uppercase tracking-[0]">
            Emergency response
          </p>
          <h1 class="max-w-4xl text-[clamp(3rem,7vw,6.5rem)] font-black uppercase leading-[0.95] tracking-[0]">
            Children in crisis need urgent support now
          </h1>
          <p class="mt-6 max-w-3xl text-[clamp(1.1rem,2vw,1.45rem)] font-bold leading-relaxed text-white/90">
            When conflict, hunger, floods, disease, or family hardship disrupt a
            child&apos;s life, fast care can protect their health, safety, and
            future.
          </p>

          <div class="mt-8 flex flex-wrap gap-4">
            <RouterLink
              to="/donate"
              class="inline-flex min-h-[54px] items-center justify-center rounded bg-[#e5332a] px-7 text-base font-black uppercase text-white no-underline shadow-lg shadow-black/20 transition hover:bg-[#c93721]"
            >
              Donate now
            </RouterLink>
            <a
              href="#take-action"
              class="inline-flex min-h-[54px] items-center justify-center rounded border-2 border-white px-7 text-base font-black uppercase text-white no-underline transition hover:bg-white hover:text-[#101828]"
            >
              Take action
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="take-action" class="bg-white py-[clamp(3rem,7vw,6rem)]">
      <div class="mx-auto w-[min(1180px,calc(100%-2rem))]">
        <div class="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="mb-3 text-sm font-black uppercase tracking-[0] text-[#e5332a]">
              Take action today
            </p>
            <h2 class="max-w-3xl text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none text-[#07111f]">
              Help us reach families before crisis becomes catastrophe
            </h2>
          </div>
          <p class="max-w-md text-base font-semibold leading-relaxed text-[#4b5563]">
            Your voice, time, and giving help move food, care, learning support,
            and protection to children when they need it most.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <article class="border-t-4 border-[#e5332a] bg-[#fff7f2] p-7 shadow-sm">
            <p class="mb-4 text-sm font-black uppercase text-[#e5332a]">01</p>
            <h3 class="text-2xl font-black uppercase leading-tight text-[#07111f]">
              Fund emergency care
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#374151]">
              Help provide food, water, temporary shelter, school materials, and
              basic health support to children affected by emergencies.
            </p>
            <RouterLink
              to="/donate"
              class="mt-6 inline-flex font-black uppercase text-[#e5332a] no-underline"
            >
              Give today
            </RouterLink>
          </article>

          <article class="border-t-4 border-[#009ca6] bg-[#f1fbfc] p-7 shadow-sm">
            <p class="mb-4 text-sm font-black uppercase text-[#009ca6]">02</p>
            <h3 class="text-2xl font-black uppercase leading-tight text-[#07111f]">
              Protect learning
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#374151]">
              Support children whose education is interrupted with safe spaces,
              learning kits, tutoring, and family follow-up.
            </p>
            <RouterLink
              to="/programs"
              class="mt-6 inline-flex font-black uppercase text-[#007f87] no-underline"
            >
              See our work
            </RouterLink>
          </article>

          <article class="border-t-4 border-[#ffb100] bg-[#fffbeb] p-7 shadow-sm">
            <p class="mb-4 text-sm font-black uppercase text-[#a16207]">03</p>
            <h3 class="text-2xl font-black uppercase leading-tight text-[#07111f]">
              Share the need
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#374151]">
              Raise awareness in your community and help more people understand
              how quickly children&apos;s needs grow during emergencies.
            </p>
            <a
              href="#learn-share"
              class="mt-6 inline-flex font-black uppercase text-[#a16207] no-underline"
            >
              Learn and share
            </a>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-[#07111f] py-[clamp(3rem,7vw,6rem)] text-white">
      <div class="mx-auto grid w-[min(1180px,calc(100%-2rem))] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="overflow-hidden">
          <img
            class="h-full min-h-[360px] w-full object-cover"
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=85"
            alt=""
          />
        </div>

        <div class="flex flex-col justify-center bg-white p-[clamp(2rem,5vw,4rem)] text-[#07111f]">
          <p class="mb-3 text-sm font-black uppercase tracking-[0] text-[#e5332a]">
            Emergency fund
          </p>
          <h2 class="text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none">
            Donate to help children recover from crisis
          </h2>
          <p class="mt-5 text-lg leading-relaxed text-[#374151]">
            Flexible emergency funding helps the DKollah Foundation respond
            quickly where the need is greatest, from immediate relief to the
            patient work of helping children return to school and stability.
          </p>
          <RouterLink
            to="/donate"
            class="mt-7 inline-flex min-h-[52px] w-fit items-center justify-center rounded bg-[#e5332a] px-7 font-black uppercase text-white no-underline transition hover:bg-[#c93721]"
          >
            Donate now
          </RouterLink>
        </div>
      </div>
    </section>

    <section id="learn-share" class="bg-[#fffaf5] py-[clamp(3rem,7vw,6rem)]">
      <div class="mx-auto w-[min(1180px,calc(100%-2rem))]">
        <div class="mb-10">
          <p class="mb-3 text-sm font-black uppercase tracking-[0] text-[#e5332a]">
            Learn and share
          </p>
          <h2 class="text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none text-[#07111f]">
            Emergency support starts with awareness
          </h2>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <article class="bg-white p-6 shadow-sm">
            <p class="text-sm font-black uppercase text-[#6b7280]">Guide</p>
            <h3 class="mt-3 text-2xl font-black leading-tight text-[#07111f]">
              How to support children during emergencies
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#4b5563]">
              Keep routines, listen carefully, and connect families to trusted
              support so children feel protected while recovery begins.
            </p>
          </article>

          <article class="bg-white p-6 shadow-sm">
            <p class="text-sm font-black uppercase text-[#6b7280]">Community</p>
            <h3 class="mt-3 text-2xl font-black leading-tight text-[#07111f]">
              Build local readiness before disaster strikes
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#4b5563]">
              Strong local networks help identify needs quickly and reduce the
              time it takes for children and caregivers to receive help.
            </p>
          </article>

          <article class="bg-white p-6 shadow-sm">
            <p class="text-sm font-black uppercase text-[#6b7280]">Action</p>
            <h3 class="mt-3 text-2xl font-black leading-tight text-[#07111f]">
              Help keep children safe after crisis
            </h3>
            <p class="mt-4 text-base leading-relaxed text-[#4b5563]">
              Recovery includes food and supplies, but also protection,
              psychosocial support, education, and steady follow-up.
            </p>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
