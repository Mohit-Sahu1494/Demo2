import { useState, type FormEvent } from 'react';
import { BUSINESS_INFO, FOOTER_CONTENT, NAV_LINKS } from '../data/site';
import { Button } from './Button';
import { Facebook, Instagram, Mail, Phone, Pin, WhatsApp } from './icons';

/**
 * Four-column footer with studio info, quick links, contact details,
 * newsletter sign-up, and social links.
 */
export function Footer() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setFeedback('Please enter a valid email address.');
      return;
    }

    setEmail('');
    setFeedback(FOOTER_CONTENT.newsletterThanks);
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;

  return (
    <footer id="contact" className="border-t border-line bg-card pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <a href="#home" className="inline-flex flex-col">
              <span className="font-display text-2xl font-semibold leading-none text-forest">
                {BUSINESS_INFO.brandName}
              </span>
              <span className="mt-1 text-[8.5px] font-medium uppercase leading-none tracking-[0.2em] text-gold">
                {BUSINESS_INFO.brandSubtitle}
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {BUSINESS_INFO.description}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarya Beauty Lounge on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest transition-colors hover:bg-blush hover:text-gold"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aarya Beauty Lounge on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest transition-colors hover:bg-blush hover:text-gold"
              >
                <Facebook size={16} />
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Aarya Beauty Lounge on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest transition-colors hover:bg-blush hover:text-gold"
              >
                <WhatsApp size={16} />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold text-forest">
              {FOOTER_CONTENT.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-forest"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold text-forest">
              {FOOTER_CONTENT.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="transition-colors hover:text-forest"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="break-all transition-colors hover:text-forest"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Pin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold text-forest">
              {FOOTER_CONTENT.newsletterTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {FOOTER_CONTENT.newsletterSubtitle}
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {FOOTER_CONTENT.newsletterEmailLabel}
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={FOOTER_CONTENT.newsletterPlaceholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (feedback) {
                    setFeedback('');
                  }
                }}
                className="min-w-0 flex-1 rounded-md border border-line bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted"
              />
              <Button type="submit" variant="primary" className="shrink-0">
                {FOOTER_CONTENT.newsletterButton}
              </Button>
            </form>

            <p className="mt-2 min-h-[18px] text-xs text-forest" aria-live="polite">
              {feedback}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-center text-xs text-muted">
          {BUSINESS_INFO.copyright}
        </div>
      </div>
    </footer>
  );
}
