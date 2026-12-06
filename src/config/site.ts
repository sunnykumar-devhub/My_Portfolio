export const SITE_URL = 'https://sunnykdev.vercel.app';

// Resume PDF served from /public. Keep it in sync with the LinkedIn resume.
export const RESUME_URL: string | null = '/Sunny_Kumar_Resume.pdf';
// Saved filename for the download attribute on "Download resume" links
export const RESUME_FILENAME = 'Sunny_Kumar_Resume.pdf';

// Free access key from https://web3forms.com (delivered to sunnykumar91728@gmail.com).
// Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local and in the Vercel project's environment variables.
// The provider expects this public form identifier in the browser.
export const WEB3FORMS_KEY: string | undefined = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || undefined;

export const CONTACT_EMAIL = 'sunnykumar91728@gmail.com';
