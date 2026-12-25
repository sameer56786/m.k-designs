import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  STUDIO_CONTACT,
  type ConsultationRecord,
  type ServiceCategory,
} from '../data/studioData';

const INQUIRIES_KEY = 'mk_designs_consultations_v2';

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Real Estate',
  'Construction',
  'Interior Design',
  'Furniture Work',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState<ServiceCategory>('Interior Design');
  const [city, setCity] = useState<string>(STUDIO_CONTACT.locations[0]);
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationRecord | null>(
    null
  );
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(INQUIRIES_KEY);
      if (existing) {
        const parsed = JSON.parse(existing) as ConsultationRecord[];
        setSavedCount(parsed.length);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleCopyPhone = async (tel: string, display: string) => {
    try {
      await navigator.clipboard.writeText(display);
      setCopiedPhone(tel);
      window.setTimeout(() => setCopiedPhone(null), 1800);
    } catch {
      setCopiedPhone(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please enter a phone number or email address.');
      return;
    }
    setError('');

    const record: ConsultationRecord = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      contact: contact.trim(),
      service,
      city,
      area: area.trim() || 'To be discussed',
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = window.localStorage.getItem(INQUIRIES_KEY);
      const list = existing ? (JSON.parse(existing) as ConsultationRecord[]) : [];
      const updated = [record, ...list];
      window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      // Fallback cleanly if storage is unavailable
    }

    setSubmittedRecord(record);
    setName('');
    setContact('');
    setArea('');
    setNotes('');
  };

  const whatsappBriefUrl = (record: ConsultationRecord) => {
    const message = [
      `Hello M.K Designs, I'd like to discuss a ${record.service} project in ${record.city}.`,
      `Name: ${record.name}`,
      `Contact: ${record.contact}`,
      `Approx. Area: ${record.area}`,
      record.notes ? `Details: ${record.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${STUDIO_CONTACT.phones[0].whatsapp}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-6 md:px-10 lg:px-14 bg-limestone hairline-t"
    >
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left column: Real Studio Contact Details */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs text-slate-subtle mb-3">
              Contact Us · {STUDIO_CONTACT.motto}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-slate-ink leading-[1.08]">
              Speak directly with our studio team
            </h2>
            <p className="mt-4 text-sm md:text-base text-slate-muted leading-relaxed">
              Call or message us on WhatsApp to discuss real estate opportunities,
              construction planning, interior design, or custom furniture work.
            </p>
          </div>

          <div className="space-y-4 pt-5 hairline-t">
            {STUDIO_CONTACT.phones.map((phone) => {
              const isCopied = copiedPhone === phone.tel;
              return (
                <div
                  key={phone.tel}
                  className="bg-white border border-stone-line/80 p-5 flex items-center justify-between gap-4 rounded-xs"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-slate-subtle">{phone.label}</p>
                    <a
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-2 font-mono-num text-lg md:text-xl font-medium text-slate-ink hover:text-brass-dark transition-colors"
                    >
                      <Phone
                        className="w-4 h-4 text-brass-dark shrink-0"
                        strokeWidth={1.6}
                      />
                      <span>{phone.display}</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`https://wa.me/${phone.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message ${phone.display} on WhatsApp`}
                      className="inline-flex h-10 w-10 items-center justify-center border border-stone-line text-slate-ink hover:border-brass hover:text-brass-dark transition-colors rounded-xs"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(phone.tel, phone.display)}
                      aria-label={`Copy ${phone.display}`}
                      className="inline-flex h-10 w-10 items-center justify-center border border-stone-line text-slate-ink hover:border-brass hover:text-brass-dark transition-colors rounded-xs"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-brass-dark" strokeWidth={1.75} />
                      ) : (
                        <Copy className="w-4 h-4" strokeWidth={1.6} />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 hairline-t flex items-start gap-3.5 text-sm">
            <MapPin
              className="w-4 h-4 text-brass-dark mt-1 shrink-0"
              strokeWidth={1.6}
            />
            <div>
              <p className="font-medium text-slate-ink">Serving Locations</p>
              <p className="text-slate-muted mt-1 leading-relaxed">
                {STUDIO_CONTACT.locations.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Consultation Request Form */}
        <div className="lg:col-span-7 bg-white border border-stone-line/80 p-6 md:p-10 rounded-xs">
          {submittedRecord ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-brass-dark shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-display text-3xl font-medium text-slate-ink">
                    Consultation request ready
                  </h3>
                  <p className="text-sm text-slate-muted mt-2 leading-relaxed">
                    Thank you, {submittedRecord.name}. Your inquiry for{' '}
                    <span className="text-slate-ink font-medium">
                      {submittedRecord.service}
                    </span>{' '}
                    in {submittedRecord.city} is saved. Send it directly to our
                    studio WhatsApp below for the fastest reply.
                  </p>
                </div>
              </div>

              <div className="hairline-t pt-5 space-y-2 text-xs text-slate-muted">
                <div className="flex justify-between gap-4">
                  <span>Contact</span>
                  <span className="text-slate-ink">{submittedRecord.contact}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>City</span>
                  <span className="text-slate-ink">{submittedRecord.city}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Approximate Area</span>
                  <span className="text-slate-ink">{submittedRecord.area}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappBriefUrl(submittedRecord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-ink px-5 py-2.5 text-xs font-medium text-limestone hover:bg-brass-dark transition-colors rounded-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2.5 text-xs font-medium text-slate-muted hover:text-slate-ink transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="flex items-baseline justify-between gap-4 pb-4 hairline-b">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink">
                  Request a consultation
                </h3>
                {savedCount > 0 && (
                  <span className="text-xs text-slate-subtle font-mono-num">
                    {savedCount} saved
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-xs font-medium text-slate-ink mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full border border-stone-line bg-limestone/40 px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-subtle/60 focus:border-brass focus:bg-white focus:outline-none rounded-xs transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-contact"
                    className="block text-xs font-medium text-slate-ink mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="consult-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Best way to reach you"
                    required
                    className="w-full border border-stone-line bg-limestone/40 px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-subtle/60 focus:border-brass focus:bg-white focus:outline-none rounded-xs transition-colors"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-ink mb-2">
                  Service Required
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        className={`px-3 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap rounded-xs ${
                          active
                            ? 'border-slate-ink bg-slate-ink text-limestone'
                            : 'border-stone-line bg-limestone/40 text-slate-muted hover:text-slate-ink hover:border-slate-ink/40'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="consult-city"
                    className="block text-xs font-medium text-slate-ink mb-1.5"
                  >
                    Location
                  </label>
                  <select
                    id="consult-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-stone-line bg-limestone/40 px-3.5 py-2.5 text-sm text-slate-ink focus:border-brass focus:bg-white focus:outline-none rounded-xs transition-colors"
                  >
                    {STUDIO_CONTACT.locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                    <option value="Other City">Other City</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-area"
                    className="block text-xs font-medium text-slate-ink mb-1.5"
                  >
                    Plot / Built-Up Area
                  </label>
                  <input
                    id="consult-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g., 20'×40' or 1,200 sq.ft"
                    className="w-full border border-stone-line bg-limestone/40 px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-subtle/60 focus:border-brass focus:bg-white focus:outline-none rounded-xs transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-xs font-medium text-slate-ink mb-1.5"
                >
                  Project Brief
                </label>
                <textarea
                  id="consult-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your plot size, room requirements, or interior vision..."
                  className="w-full border border-stone-line bg-limestone/40 px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-subtle/60 focus:border-brass focus:bg-white focus:outline-none rounded-xs resize-none transition-colors"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-subtle">
                  Instant WhatsApp handoff included after submitting.
                </p>
                <button
                  type="submit"
                  className="bg-slate-ink px-6 py-3 text-xs font-medium tracking-wide text-limestone hover:bg-brass-dark transition-colors whitespace-nowrap shrink-0 rounded-xs"
                >
                  Send Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
