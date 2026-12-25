/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus, Phone, Plus } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ElevationCompare } from './components/ElevationCompare';
import { Header } from './components/Header';
import { Lightbox } from './components/Lightbox';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ProjectsSection } from './components/ProjectsSection';
import { SafeImage } from './components/SafeImage';
import { TeamLocationsSection } from './components/TeamLocationsSection';
import {
  MATERIAL_PALETTE,
  SERVICES,
  STUDIO_CONTACT,
  STUDIO_IMAGES,
  STUDIO_PHOTOS,
  type ProjectItem,
} from './data/studioData';

export default function App() {
  const [studioLightboxIndex, setStudioLightboxIndex] = useState<number | null>(
    null
  );
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [expandedService, setExpandedService] = useState<string>('interior-design');

  const receptionPhoto = STUDIO_PHOTOS[0];
  const exteriorPhoto = STUDIO_PHOTOS[1];
  const pantryPhoto = STUDIO_PHOTOS[2];

  const toggleService = (id: string) => {
    setExpandedService((current) => (current === id ? '' : id));
  };

  return (
    <div id="top" className="min-h-screen bg-limestone text-slate-ink">
      <Header />

      <main>
        {/* Split-Screen Editorial Hero */}
        <section className="px-6 md:px-10 lg:px-14 pt-8 md:pt-12 pb-10">
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Typographic Column */}
              <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6 space-y-10">
                <div className="space-y-6">
                  <p className="text-xs text-slate-subtle">
                    Makandar Designs · {STUDIO_CONTACT.motto}
                  </p>

                  <h1 className="font-display text-[clamp(2.65rem,4.7vw,4.5rem)] font-medium tracking-[-0.02em] text-slate-ink leading-[1.03]">
                    Spaces planned, built, and styled for lasting comfort
                  </h1>

                  <p className="text-sm md:text-base text-slate-muted leading-relaxed max-w-[46ch]">
                    M.K Designs delivers real estate advisory, architectural
                    construction, interior design, and bespoke furniture work
                    across Bengaluru, Belagavi, Mumbai, and Hubballi–Dharwad.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex flex-wrap items-center gap-6">
                    <a
                      href="#projects"
                      className="inline-flex items-center justify-center gap-2 bg-slate-ink px-6 py-3 text-xs font-medium tracking-wide text-limestone hover:bg-brass-dark transition-colors whitespace-nowrap rounded-xs"
                    >
                      Explore Our Projects
                      <ArrowDownRight className="w-4 h-4" strokeWidth={1.6} />
                    </a>

                    <a
                      href="#contact"
                      className="text-xs font-medium text-slate-ink underline underline-offset-4 decoration-stone-line hover:decoration-brass transition-colors whitespace-nowrap"
                    >
                      Book Consultation
                    </a>
                  </div>

                  <div className="pt-4 hairline-t flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-muted font-mono-num">
                    {STUDIO_CONTACT.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="hover:text-brass-dark transition-colors whitespace-nowrap"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Hero Media Column (Equal Height) */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setStudioLightboxIndex(0)}
                  className="group relative block h-full min-h-[340px] sm:min-h-[460px] lg:min-h-[580px] w-full overflow-hidden bg-stone-soft text-left rounded-xs"
                  aria-label="Open Reception & Client Lounge photo in fullscreen viewer"
                >
                  <SafeImage
                    src={STUDIO_IMAGES.reception}
                    alt={receptionPhoto.alt}
                    loading="eager"
                    fallbackTitle="M.K Designs Reception"
                    className="h-full w-full lg:absolute lg:inset-0 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 md:px-7 pb-5 pt-16 text-limestone">
                    <div>
                      <p className="text-xs text-limestone/80">
                        M.K Designs Flagship Studio
                      </p>
                      <p className="font-display text-2xl md:text-3xl font-medium leading-tight">
                        Reception & Client Lounge
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-limestone/90 whitespace-nowrap shrink-0">
                      Inspect
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Full-Width 4-Pillar Services Strip Below Hero Split */}
            <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-7 hairline-t hairline-b">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href="#services"
                  onClick={() => setExpandedService(service.id)}
                  className="group block"
                >
                  <p className="font-mono-num text-xs text-brass-dark">
                    {service.index}
                  </p>
                  <p className="font-display text-xl font-medium text-slate-ink mt-1 group-hover:text-brass-dark transition-colors">
                    {service.title}
                  </p>
                  <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                    {service.lead}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Completed Projects Portfolio Showcase */}
        <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />

        {/* Studio Interior & Exterior Showcase */}
        <section id="studio" className="py-20 md:py-28 px-6 md:px-10 lg:px-14 bg-limestone">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
              <div className="max-w-2xl">
                <p className="text-xs text-slate-subtle mb-3">
                  Inside the Office · Designed by M.K Designs
                </p>
                <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-slate-ink leading-[1.08]">
                  A studio built to reflect our craft
                </h2>
              </div>
              <p className="text-sm text-slate-muted max-w-sm leading-relaxed">
                Select any photograph to open the fullscreen view with material
                notes and lighting specifications.
              </p>
            </div>

            {/* Official Architectural Brand Mark */}
            <div className="mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#dfe0e3]/60 border border-stone-line/70 p-6 md:p-8 rounded-xs">
              <div className="md:col-span-5 lg:col-span-4">
                <div className="aspect-square w-full max-w-[300px] mx-auto md:mx-0 overflow-hidden bg-[#d6d7da] rounded-xs">
                  <SafeImage
                    src={STUDIO_IMAGES.brandLogo}
                    alt="Official M.K Designs — Makandar Designs architectural brand logo"
                    fallbackTitle="M.K Designs Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <div className="md:col-span-7 lg:col-span-8 space-y-3">
                <p className="text-xs text-brass-dark font-medium">
                  Official Studio Mark
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-medium text-slate-ink">
                  M.K Designs — Makandar Designs
                </h3>
                <p className="text-sm md:text-base text-slate-muted leading-relaxed max-w-2xl">
                  Architecture, Interior Design, Real Estate, Construction, and
                  Furniture Work brought together under one unified identity—rooted
                  in our signature limestone, dark stone, fluted timber, and warm
                  architectural lighting.
                </p>
                <p className="text-xs text-slate-subtle pt-2">
                  {STUDIO_CONTACT.motto} · {STUDIO_CONTACT.locations.join(' · ')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Tall Exterior Facade Frame */}
              <article className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setStudioLightboxIndex(1)}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-soft rounded-xs">
                    <SafeImage
                      src={exteriorPhoto.src}
                      alt={exteriorPhoto.alt}
                      fallbackTitle={exteriorPhoto.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-subtle font-mono-num">
                        {exteriorPhoto.index} · {exteriorPhoto.discipline} ·{' '}
                        {exteriorPhoto.zone}
                      </p>
                      <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink mt-1 group-hover:text-brass-dark transition-colors">
                        {exteriorPhoto.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-slate-muted shrink-0 group-hover:text-brass-dark transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="mt-2 text-sm text-slate-muted leading-relaxed">
                    {exteriorPhoto.summary}
                  </p>
                </button>
              </article>

              {/* Stacked Interior Frames */}
              <div className="lg:col-span-7 space-y-12">
                <article>
                  <button
                    type="button"
                    onClick={() => setStudioLightboxIndex(0)}
                    className="group block w-full text-left"
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-soft rounded-xs">
                      <SafeImage
                        src={receptionPhoto.src}
                        alt={receptionPhoto.alt}
                        fallbackTitle={receptionPhoto.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-subtle font-mono-num">
                          {receptionPhoto.index} · {receptionPhoto.discipline} ·{' '}
                          {receptionPhoto.zone}
                        </p>
                        <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink mt-1 group-hover:text-brass-dark transition-colors">
                          {receptionPhoto.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="w-5 h-5 text-slate-muted shrink-0 group-hover:text-brass-dark transition-colors"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="mt-2 text-sm text-slate-muted leading-relaxed max-w-2xl">
                      {receptionPhoto.summary}
                    </p>
                  </button>
                </article>

                <article>
                  <button
                    type="button"
                    onClick={() => setStudioLightboxIndex(2)}
                    className="group block w-full text-left"
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-soft rounded-xs">
                      <SafeImage
                        src={pantryPhoto.src}
                        alt={pantryPhoto.alt}
                        fallbackTitle={pantryPhoto.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-subtle font-mono-num">
                          {pantryPhoto.index} · {pantryPhoto.discipline} ·{' '}
                          {pantryPhoto.zone}
                        </p>
                        <h3 className="font-display text-2xl md:text-3xl font-medium text-slate-ink mt-1 group-hover:text-brass-dark transition-colors">
                          {pantryPhoto.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="w-5 h-5 text-slate-muted shrink-0 group-hover:text-brass-dark transition-colors"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="mt-2 text-sm text-slate-muted leading-relaxed max-w-2xl">
                      {pantryPhoto.summary}
                    </p>
                  </button>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Concept Sketch to Built Form Dark Slate Band */}
        <section
          id="craft"
          className="bg-slate-ink text-limestone py-20 md:py-28 px-6 md:px-10 lg:px-14"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-xs text-brass-light mb-3">
                  Design Process · Sketch to Execution
                </p>
                <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08]">
                  From hand-drawn elevation to finished stone and glass
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-limestone/75 leading-relaxed">
                  Every commission begins with proportion studies and detailed
                  drawings—aligning timber louvers, stone textures, and warm
                  lighting before fabrication begins on site.
                </p>
              </div>
            </div>

            <ElevationCompare />

            {/* Studio Material Palette */}
            <div className="mt-16 pt-12 hairline-dark-t">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-limestone">
                  Signature Material Palette
                </h3>
                <p className="text-xs text-limestone/60">
                  Core finishes used across our residences and studio spaces
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MATERIAL_PALETTE.map((swatch) => (
                  <div key={swatch.name} className="space-y-3">
                    <div
                      className={`h-20 w-full rounded-xs ${
                        swatch.border ? 'border border-limestone/25' : ''
                      }`}
                      style={{ backgroundColor: swatch.color }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-xl font-medium text-limestone">
                        {swatch.name}
                      </p>
                      <p className="text-xs text-brass-light mt-0.5">
                        {swatch.finish}
                      </p>
                      <p className="text-xs text-limestone/65 mt-1.5 leading-relaxed">
                        {swatch.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Accordion Section */}
        <section
          id="services"
          className="py-20 md:py-28 px-6 md:px-10 lg:px-14 bg-limestone"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-xs text-slate-subtle mb-3">
                  Our Services · {STUDIO_CONTACT.motto}
                </p>
                <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-slate-ink leading-[1.08]">
                  Complete delivery from site plan to custom furniture
                </h2>
                <p className="mt-4 text-sm text-slate-muted leading-relaxed">
                  One coordinated studio spanning real estate advisory, civil
                  construction, interior styling, and bespoke furniture work.
                </p>
              </div>

              <div className="lg:col-span-8 hairline-t">
                {SERVICES.map((service) => {
                  const isOpen = expandedService === service.id;
                  return (
                    <div key={service.id} className="hairline-b">
                      <button
                        type="button"
                        onClick={() => toggleService(service.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-6 py-7 text-left group"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                          <span className="font-mono-num text-xs text-brass-dark shrink-0">
                            {service.index}
                          </span>
                          <div>
                            <h3 className="font-display text-2xl md:text-4xl font-medium text-slate-ink group-hover:text-brass-dark transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-sm text-slate-muted mt-1.5">
                              {service.lead}
                            </p>
                          </div>
                        </div>

                        <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center text-slate-ink group-hover:text-brass-dark transition-colors">
                          {isOpen ? (
                            <Minus className="w-5 h-5" strokeWidth={1.5} />
                          ) : (
                            <Plus className="w-5 h-5" strokeWidth={1.5} />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-8 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-6">
                          <p className="md:col-span-6 text-sm text-slate-muted leading-relaxed">
                            {service.description}
                          </p>
                          <ul className="md:col-span-6 space-y-2 text-sm text-slate-ink">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 leading-snug"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-brass-dark font-mono-num text-xs mt-0.5"
                                >
                                  —
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team & Locations */}
        <TeamLocationsSection />

        {/* Consultation & Contact Section */}
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <footer className="bg-slate-ink text-limestone px-6 md:px-10 lg:px-14 pt-16 pb-10">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 hairline-dark-b">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-xs bg-[#d6d7da] shrink-0">
                  <SafeImage
                    src={STUDIO_IMAGES.brandLogo}
                    alt="M.K Designs — Makandar Designs logo"
                    fallbackTitle="M.K Designs"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-3xl md:text-4xl font-medium tracking-tight leading-none">
                    M.K Designs
                  </p>
                  <p className="text-xs text-brass-light tracking-wide mt-1.5">
                    Makandar Designs · {STUDIO_CONTACT.motto}
                  </p>
                </div>
              </div>
              <p className="text-sm text-limestone/70 max-w-md leading-relaxed pt-1">
                Real Estate · Construction · Interior Design · Furniture Work.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-xs text-limestone/55">Navigation</p>
              <ul className="space-y-2 text-sm text-limestone/85">
                <li>
                  <a href="#projects" className="hover:text-brass-light transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:text-brass-light transition-colors">
                    Studio
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-brass-light transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#team" className="hover:text-brass-light transition-colors">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-brass-light transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-xs text-limestone/55">Locations</p>
              <ul className="space-y-2 text-sm text-limestone/85">
                {STUDIO_CONTACT.locations.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs text-limestone/55">Contact Us</p>
              <ul className="space-y-2.5 text-sm text-limestone/90 font-mono-num">
                {STUDIO_CONTACT.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-2 hover:text-brass-light transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-brass-light" strokeWidth={1.6} />
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-7 text-xs text-limestone/55">
            <p>© 2026 M.K Designs — Makandar Designs. All rights reserved.</p>
            <a href="#top" className="hover:text-limestone transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <Lightbox
        photos={STUDIO_PHOTOS}
        activeIndex={studioLightboxIndex}
        onClose={() => setStudioLightboxIndex(null)}
        onChangeIndex={(idx) => setStudioLightboxIndex(idx)}
      />

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
