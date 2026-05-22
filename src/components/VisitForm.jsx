import { useState } from 'react';

const INITIAL = {
  fullName: '',
  teamDepartment: '',
  email: '',
  phone: '',
  shareReferences: '',
  referenceName: '',
  companyOrg: '',
  designation: '',
  contactNumber: '',
  refEmail: '',
  linkedin: '',
  relationshipContext: '',
  purposeConnecting: '',
  topicsDiscuss: '',
  preferredLocation: '',
  specificQueries: '',
  additionalNotes: '',
};

function Field({ label, required, hint, children }) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {required && <span className="required" aria-hidden="true">*</span>}
      </span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className="section-fields">{children}</div>
    </section>
  );
}

export default function VisitForm() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const showReferences = form.shareReferences === 'yes';

  function update(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const required = [
      ['fullName', 'Full Name'],
      ['teamDepartment', 'Team / Department'],
      ['email', 'Email ID'],
      ['phone', 'Phone Number'],
      ['shareReferences', 'Share references (Yes/No)'],
      ['purposeConnecting', 'Purpose of Connecting'],
      ['topicsDiscuss', 'Topics to Discuss'],
    ];

    for (const [key, label] of required) {
      if (!form[key]?.trim()) {
        return `${label} is required.`;
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return 'Please enter a valid email address.';
    }

    if (showReferences) {
      const refRequired = [
        ['referenceName', 'Reference Name'],
        ['companyOrg', 'Company / Organization'],
        ['designation', 'Designation'],
        ['contactNumber', 'Contact Number'],
        ['refEmail', 'Reference Email ID'],
        ['relationshipContext', 'Relationship / Context'],
      ];
      for (const [key, label] of refRequired) {
        if (!form[key]?.trim()) {
          return `${label} is required when sharing references.`;
        }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.refEmail)) {
        return 'Please enter a valid reference email address.';
      }
    }

    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('submitting');

    const payload = {
      ...form,
      shareReferences: showReferences ? 'Yes' : 'No',
    };

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const text = await response.text();
      let data = {};
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error(
            'Server returned an invalid response. Use npm run dev or npx vercel dev.'
          );
        }
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed. Please try again.');
      }

      setStatus('success');
      setForm(INITIAL);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-card status-card" role="status">
        <div className="status-icon" aria-hidden="true">✓</div>
        <h2>Thank you</h2>
        <p>
          Your submission was received. We will review your details and get
          back to you if needed.
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setStatus('idle')}
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <Section title="Basic Details">
        <Field label="Full Name" required>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            autoComplete="name"
            required
          />
        </Field>
        <Field label="Team / Department" required>
          <input
            type="text"
            name="teamDepartment"
            value={form.teamDepartment}
            onChange={(e) => update('teamDepartment', e.target.value)}
            required
          />
        </Field>
        <Field label="Email ID" required>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            autoComplete="email"
            required
          />
        </Field>
        <Field label="Phone Number" required>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            autoComplete="tel"
            required
          />
        </Field>
      </Section>

      <Section
        title="Reference / Connection Details"
        description="Optional — share people or organizations we should connect with."
      >
        <fieldset className="radio-group">
          <legend className="field-label">
            Do you want to share any references or connections?
            <span className="required" aria-hidden="true">*</span>
          </legend>
          <div className="radio-options">
            <label className="radio-pill">
              <input
                type="radio"
                name="shareReferences"
                value="yes"
                checked={form.shareReferences === 'yes'}
                onChange={(e) => update('shareReferences', e.target.value)}
              />
              <span>Yes</span>
            </label>
            <label className="radio-pill">
              <input
                type="radio"
                name="shareReferences"
                value="no"
                checked={form.shareReferences === 'no'}
                onChange={(e) => update('shareReferences', e.target.value)}
              />
              <span>No</span>
            </label>
          </div>
        </fieldset>

        {showReferences && (
          <div className="reference-panel">
            <Field label="Reference Name" required>
              <input
                type="text"
                name="referenceName"
                value={form.referenceName}
                onChange={(e) => update('referenceName', e.target.value)}
              />
            </Field>
            <Field label="Company / Organization" required>
              <input
                type="text"
                name="companyOrg"
                value={form.companyOrg}
                onChange={(e) => update('companyOrg', e.target.value)}
              />
            </Field>
            <Field label="Designation" required>
              <input
                type="text"
                name="designation"
                value={form.designation}
                onChange={(e) => update('designation', e.target.value)}
              />
            </Field>
            <Field label="Contact Number" required>
              <input
                type="tel"
                name="contactNumber"
                value={form.contactNumber}
                onChange={(e) => update('contactNumber', e.target.value)}
              />
            </Field>
            <Field label="Email ID" required>
              <input
                type="email"
                name="refEmail"
                value={form.refEmail}
                onChange={(e) => update('refEmail', e.target.value)}
              />
            </Field>
            <Field label="LinkedIn Profile" hint="Optional">
              <input
                type="url"
                name="linkedin"
                value={form.linkedin}
                onChange={(e) => update('linkedin', e.target.value)}
                placeholder="https://linkedin.com/in/..."
              />
            </Field>
            <Field label="Relationship / Context of Introduction" required>
              <textarea
                name="relationshipContext"
                rows={3}
                value={form.relationshipContext}
                onChange={(e) => update('relationshipContext', e.target.value)}
                placeholder="How do you know them? Why this introduction?"
              />
            </Field>
          </div>
        )}
      </Section>

      <Section title="Meeting / Collaboration Purpose">
        <Field label="Purpose of Connecting" required>
          <textarea
            name="purposeConnecting"
            rows={3}
            value={form.purposeConnecting}
            onChange={(e) => update('purposeConnecting', e.target.value)}
            placeholder="e.g. Partnership discussion, product demo, networking"
            required
          />
        </Field>
        <Field label="Topics to Discuss" required>
          <textarea
            name="topicsDiscuss"
            rows={3}
            value={form.topicsDiscuss}
            onChange={(e) => update('topicsDiscuss', e.target.value)}
            required
          />
        </Field>
        <Field label="Preferred Location / City" hint="If applicable">
          <input
            type="text"
            name="preferredLocation"
            value={form.preferredLocation}
            onChange={(e) => update('preferredLocation', e.target.value)}
            placeholder="e.g. San Francisco, New York"
          />
        </Field>
      </Section>

      <Section title="Additional Queries or Requests">
        <Field label="Any specific queries, support needed, or discussions during the US visit?">
          <textarea
            name="specificQueries"
            rows={4}
            value={form.specificQueries}
            onChange={(e) => update('specificQueries', e.target.value)}
          />
        </Field>
      </Section>

      <Section title="Additional Notes">
        <Field label="Any other comments or information">
          <textarea
            name="additionalNotes"
            rows={3}
            value={form.additionalNotes}
            onChange={(e) => update('additionalNotes', e.target.value)}
          />
        </Field>
      </Section>

      {status === 'error' && errorMessage && (
        <div className="alert alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Sending…' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
