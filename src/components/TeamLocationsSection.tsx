import { MapPin } from 'lucide-react';
import { STUDIO_CONTACT, TEAM_MEMBERS } from '../data/studioData';

export function TeamLocationsSection() {
  return (
    <section
      id="team"
      className="py-20 md:py-28 px-6 md:px-10 lg:px-14 bg-stone-soft/50 hairline-t"
    >
      <div className="mx-auto max-w-[1360px] space-y-20">
        {/* Leadership Team */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs text-slate-subtle mb-3">
                Leadership · Makandar Designs
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-slate-ink leading-[1.08]">
                Our Team
              </h2>
            </div>
            <p className="text-sm text-slate-muted max-w-md leading-relaxed">
              Founded on combined expertise in real estate development, civil
              engineering, architecture, and interior craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-stone-line/80 p-7 md:p-9 rounded-xs flex flex-col justify-between gap-6"
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center bg-slate-ink text-brass-light font-display text-2xl font-medium tracking-tight rounded-xs"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs md:text-sm font-medium text-brass-dark mt-1.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-muted leading-relaxed pt-5 hairline-t">
                  {member.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Service Locations */}
        <div className="pt-14 hairline-t">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs text-slate-subtle mb-2">
                Regional Presence
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-slate-ink">
                Our Locations
              </h2>
            </div>
            <p className="text-sm text-slate-muted max-w-sm leading-relaxed">
              Serving residential, commercial, and real estate clients across four
              key cities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 hairline-t pt-8">
            {STUDIO_CONTACT.locations.map((city, idx) => (
              <div key={city} className="space-y-1.5">
                <p className="font-mono-num text-xs text-brass-dark flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} />
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <p className="font-display text-2xl md:text-3xl font-medium text-slate-ink">
                  {city}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
