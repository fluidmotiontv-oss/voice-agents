import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ImageWithFallback } from './components/ImageWithFallback';
import { VoiceDemoPlayer } from './components/VoiceDemoPlayer';
import { ComparisonTable } from './components/ComparisonTable';
import { FaqAccordion } from './components/FaqAccordion';
import { BusinessCaseModal } from './components/BusinessCaseModal';
import { ConsultForm } from './components/ConsultForm';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import {
  DEPLOYMENT_STEPS,
  HERO_IMAGE_PATH,
  MODEL_FREEDOM_ITEMS,
  OWNERSHIP_PILLARS,
  PROBLEM_ITEMS,
  REAL_RESULTS,
  SWITCHING_STATS,
  TEAM_MEMBERS,
  WHY_KAIRO_PILLARS,
} from './data/kairoData';

export default function App() {
  const [businessCaseOpen, setBusinessCaseOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [consultTopic, setConsultTopic] = useState('');

  const handlePartnerInquiry = () => {
    setConsultTopic('Partnership enquiry: Interested in becoming a KAIRO distribution partner.');
    const el = document.getElementById('consult');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F7F4] text-[#111315]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="border-b border-neutral-200 bg-[#F7F7F4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#575B62]">
                    AI Voice Agents · New Zealand
                  </p>
                  <h1
                    style={{ textWrap: 'balance' }}
                    className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#111315]"
                  >
                    KAIRO — Custom AI Voice Agents for New Zealand Businesses: Built once. Owned forever.
                  </h1>
                  <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A4E54]">
                    AI voice agents designed for real businesses — built directly into your infrastructure, and integrated into your workflows, leaving you with transparency and control.
                  </p>
                  <p className="mt-3 text-base font-semibold text-[#111315]">
                    KAIRO is different.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0D6E5B] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0A5748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
                  >
                    <span>Hear It In Action</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#consult"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] underline decoration-neutral-400 underline-offset-4 transition-colors hover:text-[#0D6E5B] hover:decoration-[#0D6E5B] whitespace-nowrap shrink-0"
                  >
                    <span>Book a Consult</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="h-full min-h-[280px] lg:min-h-[420px] overflow-hidden rounded-lg border border-neutral-200 bg-[#E6E6DF]">
                  <ImageWithFallback
                    src={HERO_IMAGE_PATH}
                    alt="KAIRO Auckland voice engineering studio overlooking Waitemata Harbour"
                    className="h-full w-full object-cover"
                    fallbackLabel="KAIRO Auckland"
                    fallbackSubtext="Custom AI Voice Agents for New Zealand Businesses"
                  />
                </div>
              </div>
            </div>

            {/* Exclusively Sold Through Strip */}
            <div className="mt-12 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <span className="text-xs font-medium uppercase tracking-wider text-[#575B62]">
                  Exclusively Sold Through
                </span>
                <span className="font-display text-base font-bold tracking-tight text-[#111315]">
                  Reach
                </span>
                <span className="text-neutral-300" aria-hidden="true">
                  /
                </span>
                <span className="font-display text-base font-bold tracking-tight text-[#111315]">
                  Mortal
                </span>
              </div>
              <button
                type="button"
                onClick={handlePartnerInquiry}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D6E5B] hover:text-[#0A5748] whitespace-nowrap shrink-0"
              >
                <span>Become a Partner</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 01 — The Problem */}
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-wider text-[#575B62]">
                  01 — The Problem
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                >
                  The AI voice market has a problem.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4A4E54]">
                  Most AI voice providers in New Zealand resell the same underlying infrastructure with heavy markups and limited ownership.
                </p>
                <p className="mt-3 text-base font-medium text-[#111315]">
                  We think businesses deserve better.
                </p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#575B62] pb-3">
                  That usually means
                </p>
                <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                  {PROBLEM_ITEMS.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-4 py-4 text-base sm:text-lg font-medium text-[#111315]"
                    >
                      <span>{item}</span>
                      <span className="font-mono text-xs tabular-nums text-[#8A949E]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Ownership */}
        <section id="ownership" className="border-b border-neutral-200 bg-[#F7F7F4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium tracking-wider text-[#0D6E5B]">
                  02 — Ownership
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                >
                  Ownership is the category.
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A4E54]">
                  KAIRO builds directly into infrastructure you control.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-2.5 text-sm sm:text-base font-medium text-[#111315]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#0D6E5B]" aria-hidden="true">→</span>
                  <span>Tailored to your business.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#0D6E5B]" aria-hidden="true">→</span>
                  <span>Deployed to your ecosystem.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#0D6E5B]" aria-hidden="true">→</span>
                  <span>True ownership of your data &amp; workflows.</span>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {OWNERSHIP_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-neutral-200 bg-white p-6"
                >
                  <h3 className="font-display text-xl font-bold text-[#111315]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4E54]">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-14 border-t border-neutral-200">
              <div className="max-w-2xl">
                <h3
                  style={{ textWrap: 'balance' }}
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
                >
                  Because you own it, you choose.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4A4E54]">
                  Unlike traditional AI platforms, you&apos;re never locked into one technology stack. As new models emerge, your AI Voice Agent can evolve with them — without rebuilding your solution or changing providers.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MODEL_FREEDOM_ITEMS.map((item) => (
                  <div key={item.title} className="pt-4 border-t border-neutral-300">
                    <h4 className="font-display text-base font-bold text-[#111315]">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4E54]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 — The Difference */}
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs font-medium tracking-wider text-[#575B62]">
                03 — The Difference
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
              >
                Most AI voice companies sell access. KAIRO builds ownership.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4E54]">
                Built directly into your infrastructure — not locked inside ours.
              </p>
            </div>

            <ComparisonTable />

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#575B62]">
              <p>
                * Typical Providers refers to common SaaS AI voice platforms. Individual provider capabilities may vary.
              </p>
              <p className="font-medium text-[#111315]">
                Every business is different. KAIRO can extend and customise every deployment to suit your requirements.
              </p>
            </div>
          </div>
        </section>

        {/* 04 — Why KAIRO */}
        <section id="why-kairo" className="border-b border-neutral-200 bg-[#F7F7F4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-wider text-[#0D6E5B]">
                  04 — Why KAIRO
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                >
                  Most providers sit at one end of the spectrum. We are the spectrum.
                </h2>
              </div>
              <div className="lg:col-span-7 flex flex-col justify-end">
                <p className="text-base leading-relaxed text-[#4A4E54]">
                  Successful AI deployment requires more than technical capability alone. KAIRO combines commercial strategy, workflow automation, operational practicality and AI implementation expertise — helping businesses deploy AI Voice Agents that actually work in your environment.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_KAIRO_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-lg border border-neutral-200 bg-white p-7"
                >
                  <div className="font-mono text-sm font-medium tabular-nums text-[#0D6E5B]">
                    {pillar.index}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#111315]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4E54]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — Why businesses are switching */}
        <section id="why-ai" className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#575B62]">
                05 — Why businesses are switching
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
              >
                The numbers make the case.*
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E54]">
                Businesses aren&apos;t adopting AI Voice Agents because they&apos;re new. They&apos;re adopting them because they answer more calls, reduce operating costs and create better customer experiences.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-t border-b border-neutral-200 py-10">
              {SWITCHING_STATS.map((stat) => (
                <div key={stat.value + stat.title} className="flex flex-col justify-between">
                  <div className="font-display text-4xl font-bold tracking-tight tabular-nums text-[#0D6E5B]">
                    {stat.value}
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-semibold text-[#111315]">{stat.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#575B62]">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
                  The technology answers every call. Your business knowledge makes every conversation meaningful.
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#4A4E54]">
                  Every KAIRO Voice Agent is powered by your website, documents, FAQs and internal processes — so it delivers accurate, context-aware conversations that reflect your business, not a generic AI model.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — In Action */}
        <section id="demo" className="bg-[#0E1114] text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs font-medium tracking-wider text-[#5FD4B8]">
                06 — In Action
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Hear it for yourself.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A3ABB4]">
                Every KAIRO Voice Agent is built around the business it represents. Explore a few real-world examples below.
              </p>
            </div>

            <VoiceDemoPlayer />
          </div>
        </section>

        {/* 07 — Real Results */}
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#575B62]">
                07 — Real Results
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
              >
                AI Voice Agents already making an impact.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REAL_RESULTS.map((result) => (
                <article
                  key={result.industry}
                  className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-[#F7F7F4] p-6"
                >
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-[#575B62]">
                      {result.industry}
                    </div>
                    <div className="mt-4 font-display text-4xl font-bold tracking-tight tabular-nums text-[#111315]">
                      {result.metric}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[#0D6E5B]">
                      {result.headline}
                    </h3>
                  </div>
                  <p className="mt-4 pt-4 border-t border-neutral-200 text-sm leading-relaxed text-[#4A4E54]">
                    {result.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 08 — Team */}
        <section id="team" className="border-b border-neutral-200 bg-[#F7F7F4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-[#0D6E5B]">
                  08 — Team
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                >
                  The people behind the system.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4A4E54]">
                AI powers the conversations. Our dedicated team powers your success. From implementation to ongoing optimisation, the KAIRO team is with you every step of the way.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className="overflow-hidden rounded-lg border border-neutral-200 bg-white flex flex-col"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAEAE4]">
                    <ImageWithFallback
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      className="h-full w-full object-cover object-top"
                      fallbackLabel={member.initials}
                      fallbackSubtext={member.name}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-medium uppercase tracking-wider text-[#0D6E5B]">
                      {member.role}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#111315]">
                      {member.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A4E54]">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 09 — FAQ */}
        <section id="faq" className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-24">
                  <p className="font-mono text-xs font-medium tracking-wider text-[#575B62]">
                    09 — FAQ
                  </p>
                  <h2
                    style={{ textWrap: 'balance' }}
                    className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                  >
                    Questions, answered.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#4A4E54]">
                    KAIRO helps New Zealand businesses build and deploy AI voice agents that include AI phone answering systems, AI customer service workflows, calendar sync, appointment booking automation and CRM integrations — all built on customer-owned infrastructure.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </section>

        {/* 10 — Build Your Business Case */}
        <section id="business-case" className="border-b border-neutral-200 bg-[#F7F7F4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[#0D6E5B]">
                  10 — Build Your Business Case
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                >
                  Your path to deployment.
                </h2>
                <p className="mt-2 text-lg font-medium text-[#111315]">
                  From first conversation to a live AI Voice Agent.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#4A4E54]">
                  Whether you&apos;re exploring AI Voice Agents for the first time or preparing a proposal for leadership, we&apos;ll help you build the business case, demonstrate the opportunity, and deliver a solution tailored to your business. Most KAIRO Voice Agents are designed, built and ready to launch in as little as 2 weeks.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBusinessCaseOpen(true)}
                className="inline-flex items-center justify-center rounded-md border border-[#111315] bg-white px-5 py-3 text-sm font-semibold text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#111315] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
              >
                Download Our Business Case Template
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {DEPLOYMENT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-neutral-200 bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-xs font-medium tabular-nums text-[#0D6E5B]">
                      {item.step}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#111315]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E54]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11 — Get In Touch */}
        <section id="consult" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs font-medium tracking-wider text-[#0D6E5B]">
                    11 — Get In Touch
                  </p>
                  <h2
                    style={{ textWrap: 'balance' }}
                    className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]"
                  >
                    Own the conversation. Own the outcome.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#4A4E54]">
                    Book a live walkthrough and see how ownership-first AI Agents could work inside your business.
                  </p>

                  <div className="mt-8 space-y-3 text-sm font-medium text-[#111315]">
                    <a
                      href="mailto:connect@kairoai.nz"
                      className="flex items-center gap-3 hover:text-[#0D6E5B] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#0D6E5B]" aria-hidden="true" />
                      <span>connect@kairoai.nz</span>
                    </a>
                    <a
                      href="tel:08005247624"
                      className="flex items-center gap-3 hover:text-[#0D6E5B] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#0D6E5B]" aria-hidden="true" />
                      <span className="tabular-nums">0800 KAIRO AI</span>
                    </a>
                  </div>
                </div>

                <p className="mt-10 pt-6 border-t border-neutral-200 text-sm font-medium text-[#4A4E54]">
                  No inflated infrastructure markups. True asset ownership. Full visibility and control.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ConsultForm initialTopic={consultTopic} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-neutral-200 bg-[#F7F7F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <div className="font-display text-xl font-bold tracking-tight text-[#111315]">
                KAIRO — Built once. Owned forever.
              </div>
              <p className="mt-2 text-sm text-[#575B62] max-w-sm">
                Custom AI Voice Agents designed for New Zealand businesses on customer-owned infrastructure.
              </p>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#575B62]">
                Contact
              </div>
              <div className="mt-3 space-y-2 text-sm text-[#111315]">
                <div>
                  <a href="mailto:connect@kairoai.nz" className="hover:text-[#0D6E5B]">
                    connect@kairoai.nz
                  </a>
                </div>
                <div>
                  <a href="tel:08005247624" className="hover:text-[#0D6E5B] tabular-nums">
                    0800 KAIRO AI
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#575B62]">
                Location
              </div>
              <p className="mt-3 text-sm text-[#111315]">
                Auckland,
                <br />
                New Zealand
              </p>
            </div>

            <div className="md:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#575B62]">
                Utility
              </div>
              <div className="mt-3 flex flex-col items-start gap-2 text-sm text-[#111315]">
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="hover:text-[#0D6E5B] text-left"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="hover:text-[#0D6E5B] text-left"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => setLegalDoc('sources')}
                  className="hover:text-[#0D6E5B] text-left"
                >
                  Sources*
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs text-[#575B62]">
            <span>© {new Date().getFullYear()} KAIRO New Zealand. Exclusively sold through Reach &amp; Mortal.</span>
            <div className="flex items-center gap-5">
              <a href="#ownership" className="hover:text-[#111315]">
                Ownership
              </a>
              <a href="#demo" className="hover:text-[#111315]">
                Voice Demos
              </a>
              <a href="#team" className="hover:text-[#111315]">
                Team
              </a>
              <a href="#consult" className="hover:text-[#111315]">
                Follow us / Connect
              </a>
            </div>
          </div>
        </div>
      </footer>

      <BusinessCaseModal open={businessCaseOpen} onClose={() => setBusinessCaseOpen(false)} />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
