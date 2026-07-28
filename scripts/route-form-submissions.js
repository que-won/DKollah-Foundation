const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src', 'lib', 'supabase.js');
const marker = 'FORM_SUBMISSION_TABLES';

let source = fs.readFileSync(filePath, 'utf8');

if (source.includes(marker)) {
  process.exit(0);
}

const helper = `

const FORM_SUBMISSION_TABLES = {
  general: 'contact_messages',
  contact: 'contact_messages',
  newsletter: 'newsletter_subscribers',
  donation: 'donations',
  donate: 'donations',
  comment: 'comments',
  volunteer: 'volunteer_applications',
};

function routeFormSubmissionsToDedicatedTables(client) {
  const baseFrom = client.from.bind(client);

  client.from = (tableName) => {
    const query = baseFrom(tableName);

    if (tableName !== 'form_submissions') {
      return query;
    }

    const baseInsert = query.insert.bind(query);

    query.insert = (values, options) => {
      const rows = Array.isArray(values) ? values : [values];

      if (!rows.length || rows.some((row) => !row || typeof row !== 'object')) {
        return baseInsert(values, options);
      }

      const submissionType = rows[0].type;
      const targetTable = FORM_SUBMISSION_TABLES[submissionType];

      if (!targetTable || rows.some((row) => row.type !== submissionType)) {
        return baseInsert(values, options);
      }

      const routedRows = rows.map(({ type, ...row }) => row);
      const routedValues = Array.isArray(values) ? routedRows : routedRows[0];

      return baseFrom(targetTable).insert(routedValues, options);
    };

    return query;
  };
}
`;

const exportAssignment = /(export\\s+const\\s+(\\w+)\\s*=\\s*createClient\\s*\\([^;\\n]+\\)\\s*;?)/m;
const localAssignment = /(const\\s+(\\w+)\\s*=\\s*createClient\\s*\\([^;\\n]+\\)\\s*;?)/m;

let clientName;

if (exportAssignment.test(source)) {
  source = source.replace(exportAssignment, (match, assignment, name) => {
    clientName = name;
    return `${assignment}\nrouteFormSubmissionsToDedicatedTables(${name});`;
  });
} else if (localAssignment.test(source)) {
  source = source.replace(localAssignment, (match, assignment, name) => {
    clientName = name;
    return `${assignment}\nrouteFormSubmissionsToDedicatedTables(${name});`;
  });
}

if (!clientName) {
  throw new Error('Could not find the Supabase createClient assignment in src/lib/supabase.js');
}

fs.writeFileSync(filePath, `${source.trimEnd()}${helper}\n`, 'utf8');
