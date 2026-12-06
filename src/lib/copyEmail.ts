import { CONTACT_EMAIL } from '../config/site';

export type CopyResult = { message: string; tone: 'success' | 'error' };

// Copies the contact address; when the browser refuses (no clipboard API, permission denied, insecure context)
// the message shows the address so it can be copied by hand.
export const copyEmail = async (): Promise<CopyResult> => {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    return { message: 'Email address copied', tone: 'success' };
  } catch {
    return { message: `Couldn’t copy automatically. The address is ${CONTACT_EMAIL}`, tone: 'error' };
  }
};
