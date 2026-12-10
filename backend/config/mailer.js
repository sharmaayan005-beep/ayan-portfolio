const nodemailer = require('nodemailer');

/**
 * Sends a notification email when a visitor submits the portfolio contact form.
 * Skips sending gracefully if SMTP credentials are not configured yet.
 */
async function sendContactEmail({ name, email, projectType, budget, message }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'sharmaayan005@gmail.com';

  if (!smtpUser || !smtpPass) {
    console.warn('SMTP_USER or SMTP_PASS not set; skipping email notification.');
    return { sent: false, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const mailOptions = {
    from: `"Portfolio Contact" <${smtpUser}>`,
    to: receiver,
    replyTo: email,
    subject: `New Portfolio Inquiry: ${projectType} from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`,
      `Budget: ${budget || 'Not specified'}`,
      '',
      'Message:',
      message,
    ].join('\n'),
  };

  await transporter.sendMail(mailOptions);
  return { sent: true };
}

module.exports = { sendContactEmail };
