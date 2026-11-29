import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ConsultFormProps {
  initialTopic?: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  phoneNumber?: string;
}

export function ConsultForm({ initialTopic = '' }: ConsultFormProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notes, setNotes] = useState(initialTopic);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setNotes(initialTopic);
      setSubmitted(false);
    }
  }, [initialTopic]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail.trim()) {
      next.workEmail = 'Please enter your work email.';
    } else if (!emailRegex.test(workEmail.trim())) {
      next.workEmail = 'Please enter a valid work email address.';
    }
    const digitsOnly = phoneNumber.replace(/[^\d+]/g, '');
    if (!phoneNumber.trim()) {
      next.phoneNumber = 'Please enter a contact phone number.';
    } else if (digitsOnly.length < 7) {
      next.phoneNumber = 'Please enter a valid New Zealand or international phone number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-[#0D6E5B]/30 bg-white p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#0D6E5B] mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-bold text-[#111315]">
              Consult request received
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[#4A4E54]">
              Thank you, {fullName}. Our Auckland team will review your workflow notes and follow up at{' '}
              <span className="font-medium text-[#111315]">{workEmail}</span> within one business day to schedule your live walkthrough.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setWorkEmail('');
                  setCompany('');
                  setPhoneNumber('');
                  setNotes('');
                }}
                className="rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-[#111315] hover:bg-neutral-100"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-neutral-200 bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="full-name" className="block text-xs font-semibold text-[#111315]">
            Full Name <span className="text-[#0D6E5B]">*</span>
          </label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Full Name *"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="work-email" className="block text-xs font-semibold text-[#111315]">
            Work Email <span className="text-[#0D6E5B]">*</span>
          </label>
          <input
            id="work-email"
            name="workEmail"
            type="email"
            required
            value={workEmail}
            onChange={(e) => {
              setWorkEmail(e.target.value);
              if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
            }}
            placeholder="Work Email *"
            aria-invalid={Boolean(errors.workEmail)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
          />
          {errors.workEmail && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.workEmail}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-semibold text-[#111315]">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone-number" className="block text-xs font-semibold text-[#111315]">
            Phone Number <span className="text-[#0D6E5B]">*</span>
          </label>
          <input
            id="phone-number"
            name="phoneNumber"
            type="tel"
            required
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              if (errors.phoneNumber) setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
            }}
            placeholder="Phone Number *"
            aria-invalid={Boolean(errors.phoneNumber)}
            className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
          />
          {errors.phoneNumber && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phoneNumber}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="business-notes" className="block text-xs font-semibold text-[#111315]">
          Tell us about your business
        </label>
        <textarea
          id="business-notes"
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your business"
          className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-neutral-400 focus:border-[#0D6E5B] focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#575B62]">
          By submitting, you agree to be contacted about KAIRO. We respect your data.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md bg-[#0D6E5B] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0A5748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          Request a Consult
        </button>
      </div>
    </form>
  );
}
