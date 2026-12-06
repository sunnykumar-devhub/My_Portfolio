'use client';

import React, { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import Icon from '../../Components/Common/Icon';
import Toast from '../../Components/Common/Toast';
import { CONTACT_EMAIL, WEB3FORMS_KEY } from '../../config/site';
import styles from './ContactForm.module.css';

type Field = 'name' | 'email' | 'message';
type FormValues = Record<Field, string>;
type Notice = { message: string; tone: 'success' | 'error' } | null;

const FIELDS: Field[] = ['name', 'email', 'message'];
const EMPTY_FORM: FormValues = { name: '', email: '', message: '' };
const NOT_TOUCHED: Record<Field, boolean> = { name: false, email: false, message: false };
const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// True after hydration. Until then the browser's own required/email checks guard the plain HTML form.
const subscribeNoop = () => () => {};
const useHydrated = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

// What's wrong with each field, if anything (whitespace alone counts as empty)
const validate = (values: FormValues): Partial<Record<Field, string>> => {
  const email = values.email.trim();
  return {
    ...(!values.name.trim() && { name: 'Enter your name' }),
    ...(!email ? { email: 'Enter your email address' } : !EMAIL_PATTERN.test(email) && { email: 'Enter a valid email address' }),
    ...(!values.message.trim() && { message: 'Enter a message' }),
  };
};

const sendWithWeb3Forms = async (values: FormValues) => {
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(12_000),
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `Portfolio message from ${values.name}`,
      from_name: values.name,
      ...values,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
};

// Rendered only when the public Web3Forms key is configured.
// `level` is one below the section title, which is the page's h1 on /contact.
const ContactForm: React.FC<{ level: 'h2' | 'h3' }> = ({ level: Heading }) => {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  // Errors show once a field has been left, or after a submit attempt, never while someone is still typing
  const [touched, setTouched] = useState(NOT_TOUCHED);
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const hydrated = useHydrated();

  const errors = validate(values);
  const shownError = (field: Field) => ((touched[field] || submitted) && errors[field]) || undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // Leaving an untouched empty field (tabbing past it) isn't a mistake yet
    if (value) setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlight.current) return;

    const firstInvalid = FIELDS.find((field) => errors[field]);
    if (firstInvalid) {
      setSubmitted(true);
      // Focus lands on the first problem, and its message is read out with it (aria-describedby)
      e.currentTarget.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    // Honeypot: the hidden "botcheck" box is invisible to people, so a tick means a spam bot filled the form
    if (new FormData(e.currentTarget).get('botcheck')) {
      setValues(EMPTY_FORM);
      return;
    }

    inFlight.current = true;
    setSending(true);
    setNotice(null);
    try {
      await sendWithWeb3Forms({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() });
      setNotice({ message: 'Thanks for reaching out. Your message is on its way.', tone: 'success' });
      setValues(EMPTY_FORM);
      setTouched(NOT_TOUCHED);
      setSubmitted(false);
    } catch {
      setNotice({ message: `The message could not be sent. Please email ${CONTACT_EMAIL} instead.`, tone: 'error' });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  // Shared props for the three fields: value, change/blur handling, error state and its description
  const fieldProps = (field: Field) => {
    const error = shownError(field);
    return {
      id: `contact-${field}`,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      readOnly: sending,
      required: true,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `contact-${field}-error` : undefined,
    };
  };

  const fieldError = (field: Field) => {
    const error = shownError(field);
    return error ? (
      <p id={`contact-${field}-error`} className={styles.error}>
        {error}
      </p>
    ) : null;
  };

  const clearNotice = useCallback(() => setNotice(null), []);

  return (
    <>
      <form
        method="post"
        action={FORM_ENDPOINT}
        onSubmit={handleSubmit}
        // Once React runs, its inline messages replace the browser's validation pop-ups
        noValidate={hydrated}
        aria-busy={sending}
        aria-labelledby="contact-form-title"
        className={styles.form}
      >
        <Heading id="contact-form-title" className={styles.title}>
          Or send a message
        </Heading>
        <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden hidden />

        <div className={styles.field}>
          <label htmlFor="contact-name">Your name</label>
          <input {...fieldProps('name')} autoComplete="name" maxLength={100} />
          {fieldError('name')}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email">Your email</label>
          <input {...fieldProps('email')} type="email" autoComplete="email" maxLength={254} />
          {fieldError('email')}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-message">Message</label>
          <textarea {...fieldProps('message')} rows={5} maxLength={3000} placeholder="Tell me about the role or project" />
          {fieldError('message')}
        </div>

        {/* aria-disabled rather than disabled while sending, so keyboard focus stays on the button */}
        <button type="submit" aria-disabled={sending} className={`btn btn-outline btn-lg ${styles.submit}`}>
          {sending ? 'Sending…' : 'Send message'}
          <Icon name="arrowRight" className="nudge-right" />
        </button>
      </form>

      <Toast message={notice?.message ?? null} tone={notice?.tone} onDone={clearNotice} />
    </>
  );
};

export default ContactForm;
