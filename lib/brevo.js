const RECIPIENT_DEFAULT = 'yash@mindmapdigital.ai';

function row(label, value) {
  if (!value?.trim()) return '';
  const safe = String(value).replace(/</g, '&lt;');
  return `<tr><td style="padding:8px 12px;border:1px solid #e5e5e5;font-weight:600;width:38%">${label}</td><td style="padding:8px 12px;border:1px solid #e5e5e5">${safe}</td></tr>`;
}

function buildHtml(data) {
  const rows = [
    row('Full Name', data.fullName),
    row('Team / Department', data.teamDepartment),
    row('Email ID', data.email),
    row('Phone Number', data.phone),
    row('Share References', data.shareReferences),
    row('Reference Name', data.referenceName),
    row('Company / Organization', data.companyOrg),
    row('Designation', data.designation),
    row('Contact Number', data.contactNumber),
    row('Reference Email', data.refEmail),
    row('LinkedIn', data.linkedin),
    row('Relationship / Context', data.relationshipContext),
    row('Purpose of Connecting', data.purposeConnecting),
    row('Topics to Discuss', data.topicsDiscuss),
    row('Preferred Location / City', data.preferredLocation),
    row('Specific Queries', data.specificQueries),
    row('Additional Notes', data.additionalNotes),
  ].join('');

  return `<!DOCTYPE html><html><body style="font-family:sans-serif"><h2>US Visit – Connections &amp; Queries</h2><table style="border-collapse:collapse;width:100%;max-width:640px">${rows}</table></body></html>`;
}

export async function sendVisitFormEmail(data, env = process.env) {
  const apiKey = env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error('Server missing BREVO_API_KEY. Add it to .env or Vercel.');
  }

  const senderEmail = env.BREVO_SENDER_EMAIL;
  if (!senderEmail) {
    throw new Error('Server missing BREVO_SENDER_EMAIL (verify sender in Brevo).');
  }

  if (!data?.fullName?.trim() || !data?.email?.trim()) {
    throw new Error('Full name and email are required.');
  }

  const recipient = env.RECIPIENT_EMAIL || RECIPIENT_DEFAULT;
  const senderName = env.BREVO_SENDER_NAME || 'Visit Us Query';

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: recipient, name: 'US Visit Inbox' }],
      replyTo: { email: data.email, name: data.fullName },
      subject: `US Visit Form – ${data.fullName}`,
      htmlContent: buildHtml(data),
    }),
  });

  const text = await response.text();
  let result = {};
  if (text) {
    try {
      result = JSON.parse(text);
    } catch {
      result = { message: text };
    }
  }

  if (!response.ok) {
    throw new Error(
      result?.message || result?.code || `Brevo error (${response.status})`
    );
  }

  return { success: true, messageId: result?.messageId };
}
