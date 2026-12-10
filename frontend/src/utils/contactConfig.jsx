export const CONTACT_EMAIL = 'sharmaayan005@gmail.com';
export const WHATSAPP_NUMBER = '918959514285';

export const DIRECT_EMAIL_HREF =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}` +
  `&su=${encodeURIComponent('Portfolio Inquiry')}` +
  `&body=${encodeURIComponent('Hi Ayan,\n\nI saw your portfolio and would like to connect regarding...')}`;

export const WHATSAPP_HREF =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Ayan! I visited your portfolio and would like to connect with you.'
  )}`;

/**
 * Builds a WhatsApp redirect URL pre-filled with the user's contact form inputs.
 */
export function buildWhatsAppMessageUrl({ name, email, projectType, budget, message }) {
  const lines = ['Hi Ayan! I visited your portfolio and would like to connect.'];

  if (name?.trim()) lines.push(`Name: ${name.trim()}`);
  if (email?.trim()) lines.push(`Email: ${email.trim()}`);
  if (projectType) lines.push(`Project Type: ${projectType}`);
  if (budget) lines.push(`Budget: ${budget}`);
  if (message?.trim()) {
    lines.push('', `Message:\n${message.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}
