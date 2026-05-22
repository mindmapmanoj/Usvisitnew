import { sendVisitFormEmail } from '../lib/brevo.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    await sendVisitFormEmail(req.body);
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to send email.',
    });
  }
}
