// api/send-result.js
// Função serverless com nodemailer
const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const data = req.body;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });

  const html = `<h2>Roda do Mimo - Resultado</h2>
  <p><strong>Item:</strong> ${data.selected}</p>
  <p><strong>Data:</strong> ${new Date(data.timestamp).toLocaleString()}</p>`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.EMAIL_TO,
      subject: `Roda do Mimo - ${data.selected}`,
      html
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
};
