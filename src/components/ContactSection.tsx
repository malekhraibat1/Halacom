import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import type { Language, SiteContent } from '../data/translations';

interface ContactSectionProps {
  language: Language;
  location: string;
  content: SiteContent['contactSection'];
}

interface FormState {
  name: string;
  phone: string;
  city: string;
  businessTypeIndex: number;
  quantity: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  city: '',
  businessTypeIndex: 0,
  quantity: '',
  notes: '',
};

export function ContactSection({
  language,
  location,
  content,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<'name' | 'phone' | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();

    if (!trimmedName) {
      setError('name');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setError('phone');
      return;
    }

    setError(null);

    const businessType =
      content.businessTypes[form.businessTypeIndex] ?? content.businessTypes[0];

    const message = content.whatsappGreeting({
      name: trimmedName,
      phone: trimmedPhone,
      businessType,
      city: form.city.trim(),
      quantity: form.quantity.trim(),
      notes: form.notes.trim(),
    });

    const url = `https://wa.me/${COMPANY.primaryPhone.whatsapp}?text=${encodeURIComponent(
      message,
    )}`;
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmittedUrl(null);
    setError(null);
  };

  const errorMessage =
    error === 'name'
      ? content.errorName
      : error === 'phone'
        ? content.errorPhone
        : null;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-border-hairline bg-surface"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-brand mb-3">
              {content.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
              {content.heading}
            </h2>
            <p className="text-base text-ink-muted leading-relaxed mb-10">
              {content.description}
            </p>

            <div className="divide-y divide-border-hairline border-y border-border-hairline">
              {/* Location */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-brand shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted mb-0.5">
                      {content.addressLabel}
                    </p>
                    <a
                      href="https://www.google.com/maps?q=31.4286070,34.9356963"
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-semibold text-ink hover:text-brand underline decoration-brand/40 underline-offset-4"
                    >
                      {location}
                    </a>
                  </div>
                </div>
              </div>

              {/* Primary Phone + WhatsApp */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-brand shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted mb-0.5">
                      {content.primaryPhoneLabel}
                    </p>
                    <a
                      href={`https://wa.me/${COMPANY.primaryPhone.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-semibold text-ink hover:text-brand transition-colors tabular-nums ltr-inline inline-block"
                    >
                      {COMPANY.primaryPhone.display}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('primary', COMPANY.primaryPhone.display)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink border border-border-hairline rounded-md transition-colors whitespace-nowrap shrink-0"
                  aria-label={content.copyWhatsappAria}
                >
                  {copiedKey === 'primary' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand" />
                      <span>{content.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{content.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Secondary Phone */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-brand shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted mb-0.5">
                      {content.secondaryPhoneLabel}
                    </p>
                    <a
                      href={`tel:${COMPANY.secondaryPhone.tel}`}
                      className="text-base font-semibold text-ink hover:text-brand transition-colors tabular-nums ltr-inline inline-block"
                    >
                      {COMPANY.secondaryPhone.display}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('secondary', COMPANY.secondaryPhone.display)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink border border-border-hairline rounded-md transition-colors whitespace-nowrap shrink-0"
                  aria-label={content.copyPhoneAria}
                >
                  {copiedKey === 'secondary' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand" />
                      <span>{content.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{content.copy}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail
                    className="w-5 h-5 text-brand shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-muted mb-0.5">
                      {content.emailLabel}
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-sm sm:text-base font-semibold text-ink hover:text-brand transition-colors ltr-inline inline-block break-all"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink border border-border-hairline rounded-md transition-colors whitespace-nowrap shrink-0"
                  aria-label={content.copyEmailAria}
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand" />
                      <span>{content.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{content.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-canvas border border-border-hairline rounded-xl p-6 sm:p-10">
            <h3 className="text-xl font-semibold text-ink mb-2">
              {content.formTitle}
            </h3>
            <p className="text-sm text-ink-muted mb-7">
              {content.formSubtitlePrefix}{' '}
              <span className="tabular-nums font-medium text-ink ltr-inline">
                {COMPANY.primaryPhone.display}
              </span>
              {content.formSubtitleSuffix}
            </p>

            {submittedUrl ? (
              <div className="bg-surface border border-border-hairline rounded-lg p-6 sm:p-8 text-center">
                <div className="w-11 h-11 rounded-full bg-brand-soft text-brand inline-flex items-center justify-center mb-4">
                  <Check className="w-5 h-5" strokeWidth={2.25} />
                </div>
                <h4 className="text-lg font-semibold text-ink mb-2">
                  {content.successTitle}
                </h4>
                <p className="text-sm text-ink-muted mb-6 leading-relaxed max-w-md mx-auto">
                  {content.successDescription}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.sendWhatsappNow}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-3 text-sm font-medium text-ink-muted hover:text-ink border border-border-hairline bg-surface rounded-md transition-colors whitespace-nowrap"
                  >
                    {content.editOrder}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      {content.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder={content.namePlaceholder}
                      className="w-full h-11 px-3.5 text-sm bg-surface text-ink border border-border-hairline rounded-md focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      {content.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder={content.phonePlaceholder}
                      className={`w-full h-11 px-3.5 text-sm bg-surface text-ink border border-border-hairline rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors ${
                        language === 'ar' ? 'text-right' : 'text-left'
                      }`}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      {content.businessLabel}
                    </label>
                    <select
                      id="contact-business"
                      value={form.businessTypeIndex}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          businessTypeIndex: Number(e.target.value),
                        }))
                      }
                      className="w-full h-11 px-3.5 text-sm bg-surface text-ink border border-border-hairline rounded-md focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors"
                    >
                      {content.businessTypes.map((type, idx) => (
                        <option key={type} value={idx}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      {content.cityLabel}
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, city: e.target.value }))
                      }
                      placeholder={content.cityPlaceholder}
                      className="w-full h-11 px-3.5 text-sm bg-surface text-ink border border-border-hairline rounded-md focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-quantity"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    {content.quantityLabel}
                  </label>
                  <input
                    id="contact-quantity"
                    type="text"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder={content.quantityPlaceholder}
                    className="w-full h-11 px-3.5 text-sm bg-surface text-ink border border-border-hairline rounded-md focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    {content.notesLabel}
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder={content.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-surface text-ink border border-border-hairline rounded-md focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.submitButton}</span>
                  </button>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm font-medium text-ink-muted hover:text-brand transition-colors whitespace-nowrap"
                  >
                    {content.emailAlternative}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

