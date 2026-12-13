import { useState, type FormEvent } from 'react';
import { BOOKING_CONTENT, BUSINESS_INFO } from '../data/site';
import { Button } from './Button';
import { Sparkle, WhatsApp } from './icons';

interface BookingErrors {
  name?: string;
  phone?: string;
}

/**
 * Full-width forest green WhatsApp booking banner with validated name and phone inputs.
 */
export function BookingBand() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): BookingErrors => {
    const nextErrors: BookingErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (validationErrors.name || validationErrors.phone) {
      setErrors(validationErrors);
      setStatusMessage('');
      return;
    }

    setErrors({});
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const message = `Hello ${BUSINESS_INFO.fullName}, I would like to book an appointment. Name: ${cleanName}, Phone: ${cleanPhone}`;
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

    setStatusMessage(
      `Opening WhatsApp booking for ${cleanName}. If a new tab did not open, please allow pop-ups.`,
    );
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="pb-14 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-lg border border-gold/30 bg-forest px-6 py-11 text-cream shadow-soft sm:px-10 sm:py-14 lg:grid-cols-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-gold/10 blur-2xl"
          />

          <div className="relative min-w-0 lg:col-span-8">
            <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              <Sparkle size={12} />
              <span>Reserve Your Visit</span>
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-[40px]">
              {BOOKING_CONTENT.title}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-cream/85">
              {BOOKING_CONTENT.subtitle}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 grid gap-3 sm:grid-cols-3 sm:items-end"
            >
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-xs font-medium text-cream/90"
                >
                  {BOOKING_CONTENT.nameLabel}
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={BOOKING_CONTENT.namePlaceholder}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className="w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-xs font-medium text-cream/90"
                >
                  {BOOKING_CONTENT.phoneLabel}
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={BOOKING_CONTENT.phonePlaceholder}
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  className="w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted"
                />
              </div>

              <div>
                <Button type="submit" variant="gold" className="w-full shadow-soft">
                  <WhatsApp size={16} />
                  <span>{BOOKING_CONTENT.submitLabel}</span>
                </Button>
              </div>
            </form>

            <div className="mt-2.5 min-h-[20px]" aria-live="polite">
              {errors.name ? (
                <p id="booking-name-error" className="text-xs text-gold">
                  {errors.name}
                </p>
              ) : null}
              {errors.phone ? (
                <p id="booking-phone-error" className="text-xs text-gold">
                  {errors.phone}
                </p>
              ) : null}
              {statusMessage ? (
                <p className="text-xs text-gold">{statusMessage}</p>
              ) : null}
            </div>
          </div>

          <div className="relative min-w-0 lg:col-span-4 lg:text-right">
            <p className="font-script text-4xl leading-snug text-gold sm:text-5xl">
              {BOOKING_CONTENT.rightScript}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
