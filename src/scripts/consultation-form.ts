/**
 * Consultation enquiry form.
 *
 * - Client-side validation with inline errors, an error summary and focus
 *   management. Native constraint attributes stay in place as a no-JS baseline.
 * - Pre-selects the programme from ?programme=… (used by programme CTAs).
 * - Submission:
 *   1. If data-endpoint is set (PUBLIC_FORM_ENDPOINT), POST JSON to it.
 *   2. Otherwise open the visitor's email app with a pre-filled message to the
 *      published contact address, and say clearly that this is what happened.
 */

type Values = Record<string, string>;

const LABELS: Record<string, string> = {
  name: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  situation: 'Current situation',
  programme: 'Support you are interested in',
  goals: 'Your goals and background',
  consent: 'Consent',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,25}$/;

function validate(v: Values): Record<string, string> {
  const e: Record<string, string> = {};
  if (!v.name?.trim()) e.name = 'Enter your full name.';
  else if (v.name.trim().length < 2) e.name = 'Your name must be at least 2 characters.';

  if (!v.email?.trim()) e.email = 'Enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim()))
    e.email = 'Enter an email address in the correct format, like name@example.com.';

  if (v.phone?.trim() && !PHONE_RE.test(v.phone.trim()))
    e.phone = 'Enter a valid phone number, including the country code if outside the UK.';

  if (!v.situation) e.situation = 'Select your current situation.';
  if (!v.programme)
    e.programme = 'Select the support you are interested in, or "I\'m not sure yet".';

  const goals = v.goals?.trim() ?? '';
  if (!goals) e.goals = 'Tell us briefly about your goals and background.';
  else if (goals.length < 20) e.goals = 'Please add a little more detail (at least 20 characters).';

  if (v.consent !== 'yes')
    e.consent = 'Confirm that we can use your details to respond to your enquiry.';
  return e;
}

export function initConsultationForm(form: HTMLFormElement) {
  const summary = form.querySelector<HTMLElement>('[data-error-summary]')!;
  const summaryList = form.querySelector<HTMLElement>('[data-error-list]')!;
  const sendError = form.querySelector<HTMLElement>('[data-send-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]')!;
  const success = document.querySelector<HTMLElement>('[data-success]')!;
  const endpoint = form.dataset.endpoint ?? '';
  const email = form.dataset.email ?? '';
  let touched = false;

  // Pre-select a programme from the query string.
  const pre = new URLSearchParams(location.search).get('programme');
  if (pre) {
    const radio = form.querySelector<HTMLInputElement>(
      `input[name="programme"][value="${CSS.escape(pre)}"]`,
    );
    if (radio) radio.checked = true;
  }

  const read = (): Values => {
    const fd = new FormData(form);
    const out: Values = {};
    fd.forEach((val, key) => (out[key] = String(val)));
    return out;
  };

  const fieldEl = (name: string) =>
    name === 'programme'
      ? form.querySelector<HTMLElement>('[data-group="programme"]')
      : form.querySelector<HTMLElement>(`[name="${name}"]`);

  const showErrors = (errors: Record<string, string>, withSummary: boolean) => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => {
      const name = el.dataset.errorFor!;
      const msg = errors[name] ?? '';
      el.textContent = msg;
      const f = fieldEl(name);
      if (f) {
        if (msg) f.setAttribute('aria-invalid', 'true');
        else f.removeAttribute('aria-invalid');
      }
    });

    const keys = Object.keys(errors);
    if (withSummary) {
      summaryList.innerHTML = '';
      for (const k of keys) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const target =
          k === 'programme'
            ? form.querySelector<HTMLInputElement>('input[name="programme"]')
            : fieldEl(k);
        a.href = `#${target?.id || ''}`;
        a.textContent = `${LABELS[k]}: ${errors[k]}`;
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          (target as HTMLElement | null)?.focus();
        });
        li.append(a);
        summaryList.append(li);
      }
      summary.hidden = keys.length === 0;
    } else if (keys.length === 0) {
      summary.hidden = true;
    }
  };

  // Give every programme radio an id so the error summary can link to it.
  form
    .querySelectorAll<HTMLInputElement>('input[name="programme"]')
    .forEach((r, i) => (r.id ||= `f-programme-${i}`));

  // Re-validate as the user corrects fields, once they have tried to submit.
  form.addEventListener('input', () => touched && showErrors(validate(read()), false));
  form.addEventListener('change', () => touched && showErrors(validate(read()), false));

  const buildMessage = (v: Values) =>
    [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.phone ? `Phone: ${v.phone}` : '',
      `Current situation: ${v.situation}`,
      `Interested in: ${form.querySelector<HTMLInputElement>('input[name="programme"]:checked')?.nextElementSibling?.textContent ?? v.programme}`,
      '',
      'Goals and background:',
      v.goals,
    ]
      .filter((l) => l !== '')
      .join('\n');

  const showSuccess = (mode: 'sent' | 'mailto') => {
    if (mode === 'mailto') {
      success.querySelector('[data-success-title]')!.textContent =
        'Your email app should now be open.';
      success.querySelector('[data-success-text]')!.innerHTML = '';
      const p = success.querySelector('[data-success-text]')!;
      p.append(
        'Press send in your email app to complete your enquiry. If it did not open, email ',
        Object.assign(document.createElement('a'), { href: `mailto:${email}`, textContent: email }),
        ' directly.',
      );
    }
    form.hidden = true;
    success.hidden = false;
    success.focus();
    success.scrollIntoView({ block: 'start' });
  };

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    touched = true;
    sendError.hidden = true;
    const values = read();

    if (values.website) return; // Spam trap filled: silently ignore.

    const errors = validate(values);
    showErrors(errors, true);
    if (Object.keys(errors).length) {
      summary.focus();
      return;
    }

    if (!endpoint) {
      const subject = encodeURIComponent(`Career consultation enquiry: ${values.name}`);
      const body = encodeURIComponent(buildMessage(values));
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      showSuccess('mailto');
      return;
    }

    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    submitLabel.textContent = 'Sending…';
    try {
      const { website: _hp, ...payload } = values;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...payload,
          _subject: `Career consultation enquiry: ${values.name}`,
          page: location.href,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      showSuccess('sent');
    } catch {
      sendError.innerHTML = '';
      sendError.append(
        'Sorry, your enquiry could not be sent. Please try again, or email ',
        Object.assign(document.createElement('a'), { href: `mailto:${email}`, textContent: email }),
        '.',
      );
      sendError.hidden = false;
    } finally {
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
      submitLabel.textContent = 'Send enquiry';
    }
  });
}
