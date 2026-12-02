import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { totalParcoQuartzRoboCopy as copy } from '../data/copy/total-parco-quartz-robo.ts';
import { visibleExploreHtml } from './visibleCaseStudies.ts';

const DIR = join(process.cwd(), 'public', 'case', 'total-parco-quartz-robo');

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function figure(file: string, alt: string, eager = false): string {
  const abs = join(DIR, file);
  const src = existsSync(abs) ? `/case/total-parco-quartz-robo/${file}` : '';
  const loading = eager ? '' : ' loading="lazy"';
  const inner = src
    ? `<img width="1024" height="576" src="${src}" alt="${esc(alt)}"${loading} decoding="async" class="block h-auto w-full object-cover">`
    : `<div class="bg-ink" style="aspect-ratio:16/9" role="img" aria-label="${esc(alt)}"></div>`;
  return `<div class="overflow-hidden rounded-3xl border border-white/10 bg-ink">${inner}</div>`;
}

function h2(lead: string): string {
  return `<h2 class="cm-h2 mt-5 font-display font-extrabold leading-[1.08] text-white">${esc(lead)}</h2>`;
}

function card(title: string, text: string): string {
  return `<div class="dw-rise h-full"><div class="glass glare relative h-full p-7"><h3 class="cm-xl font-display font-bold text-white">${esc(title)}</h3><p class="mt-3 text-sm leading-relaxed text-white/70">${esc(text)}</p></div></div>`;
}

const style = `<style>.checkmate-copy h2.cm-h2,.checkmate-copy h2.cm-cta{font-size:26px}@media (min-width:768px){.checkmate-copy h2.cm-h2,.checkmate-copy h2.cm-cta{font-size:30px}}@media (min-width:1024px){.checkmate-copy h2.cm-h2,.checkmate-copy h2.cm-cta{font-size:36px}}.checkmate-copy h3.cm-lg{font-size:.945rem}.checkmate-copy h3.cm-xl{font-size:1.05rem}@keyframes dw-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}.dw-rise{animation:dw-rise .6s cubic-bezier(.21,.65,.36,1) both}@media (prefers-reduced-motion:reduce){.dw-rise{animation:none;opacity:1;transform:none}}.checkmate-copy p.cm-quote{font-size:24px;line-height:30px;font-weight:500}</style>`;

const snapshot: [string, string][] = [
  ['Industry', 'Oil & gas · Lubricants'],
  ['Market', 'South Asia'],
  ['Timeline', '10 weeks'],
  ['Team', '5-person team'],
];

const campaign: [string, string, string][] = [
  ['12,000', 'Exhibit interactions', 'Across the wider Quartz Robo launch'],
  ['20+', 'Stories', 'Around the wider launch campaign'],
  ['PKR 10M', 'Earned media', 'Approximate, for the wider campaign'],
  ['3', 'Personalization layers', 'Behavior, preference, and context'],
];

const solution: [string, string][] = [
  ['Behavior-aware personalization', 'Interaction signals influenced what content came next, so the customer journey did not have to follow one fixed sequence.'],
  ['Preference-based product relevance', 'Expressed interests influenced which product benefits and messages received more emphasis, making the product story more specific to the individual.'],
  ['Context and tone adaptation', 'Message emphasis and tone changed with the stage and context of the interaction, helping the experience feel more natural and less repetitive.'],
];

const journey: [string, string, string, string][] = [
  ['First interaction', 'Same message for everyone', 'Behavior-aware content routing', 'Interaction signals influenced the next content path'],
  ['Product interest', 'Fixed product emphasis', 'Preference-based product selection', 'Expressed interests influenced which product benefits received more emphasis'],
  ['Conversation', 'Static message and tone', 'Context-aware messaging', 'Tone and emphasis changed with the stage and context of the interaction'],
  ['Next step', 'Predetermined sequence', 'Adaptive decision logic', 'Behavior, preferences, and context guided the next content decision'],
  ['Brand consistency', 'One static campaign script', 'Controlled adaptive content', 'Core Quartz Robo story stayed consistent while delivery changed'],
  ['Campaign context', 'Wider launch activity', 'AI personalization within the wider campaign', '12,000 interactions, 20+ stories, and about PKR 10M earned media are wider-campaign metrics, not AI-only uplift'],
];

const built = [
  'Customer signal capture',
  'Behavior-based content routing',
  'Preference-based product emphasis',
  'Context-aware message selection',
  'Adaptive decision rules',
  'Controlled Quartz Robo content logic',
];

const layers: [string, string][] = [
  ['Signal layer', 'Captured interaction behavior and expressed preferences that informed the next step in the journey.'],
  ['Decision layer', 'Used behavior, preferences, and context to determine the most relevant content path or product message at that moment.'],
  ['Content layer', 'Delivered the selected product message while keeping the wider Quartz Robo story consistent and controlled.'],
];

const value: [string, string][] = [
  ['More relevant product communication', 'The experience moved away from one fixed script and toward product messaging shaped by customer behavior and interests.'],
  ['Controlled personalization', 'The brand did not need to choose between relevance and consistency. The logic changed emphasis and sequence while preserving the core product story.'],
  ['Clearer journey decisioning', 'Instead of broad audience labels alone, the experience connected customer signals to the next content decision inside the journey.'],
  ['A stronger foundation for brand recall', 'The launch objective was a positive and memorable association with Quartz Robo. The personalization layer supported that by making the product story feel less generic.'],
];

const why: [string, string][] = [
  ['Each layer had a job', 'Understand behavior, recognize preference, and adapt the message to the moment. Personalization was not treated as a decorative feature.'],
  ['The journey stayed intentional', 'Content decisions became more specific without treating the wider campaign metrics as proof of an AI-only uplift.'],
  ['Signals changed a real decision', 'Useful personalization starts when customer signals change what content comes next, not when a label is added to a fixed script.'],
];

export function totalParcoSectionsHtml(): string {
  const hero = figure('hero.webp', 'Visitor using a VR headset at a Total PARCO Quartz Robo activation booth', true);
  const activation = figure('activation.webp', 'Crowd gathered around a Total PARCO Quartz Robo VR booth in a mall');
  const gameplay = figure('gameplay.webp', 'First-person Quartz Robo oil-selection challenge with a timer and score overlay');
  const environment = figure('environment.webp', 'Total PARCO station forecourt used as the Quartz Robo brand environment');

  const table = journey
    .map(
      ([moment, fixed, personalized, change]) =>
        `<tr class="border-t border-white/10"><th scope="row" class="px-4 py-4 font-display text-sm font-bold text-white">${esc(moment)}</th><td class="px-4 py-4 text-white/70">${esc(fixed)}</td><td class="px-4 py-4 text-white/70">${esc(personalized)}</td><td class="px-4 py-4 text-white/70">${esc(change)}</td></tr>`,
    )
    .join('');

  const faqs = copy.faqs
    .map(
      (item) =>
        `<div class="dw-rise h-full"><div class="glass glare relative h-full p-7"><h3 class="cm-xl font-display font-bold text-white">${esc(item.q)}</h3><p class="mt-3 text-sm leading-relaxed text-white/70">${esc(item.a)}</p></div></div>`,
    )
    .join('');

  return `${style}<div class="checkmate-copy"><section class="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 md:pt-44"><div class="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full bg-cyan/10 blur-[140px]" aria-hidden="true"></div><div class="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-electric/10 blur-[120px]" aria-hidden="true"></div><div class="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2"><div class="min-w-0"><nav class="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70" aria-label="Breadcrumb"><a class="hover:text-cyan" href="/">Home</a><span>/</span><a class="hover:text-cyan" href="/case-studies">Case Studies</a><span>/</span><span class="text-white/70">Quartz Robo</span></nav><span class="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white"><span class="h-1.5 w-1.5 rounded-full bg-cyan"></span> ${esc(copy.label)}</span><h1 class="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-dusk sm:text-5xl">${esc(copy.h1Line1)}<br><span class="text-gradient">${esc(copy.h1Line2)}</span></h1><p class="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">${esc(copy.intro)}</p><p class="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">The AI personalization work focused on three decisions: what content should come next, which product benefit deserved more emphasis, and how the message should adapt to the customer moment.</p><div class="mt-8 flex flex-wrap gap-4"><a class="btn-primary !px-8 !py-3.5" href="/contact">${esc(copy.primaryCta)} <span aria-hidden="true">→</span></a><a class="btn-ghost !px-8 !py-3.5" href="/case-studies">${esc(copy.secondaryCta)}</a></div><p class="mt-3 text-xs text-white/70">${esc(copy.microcopy)}</p></div><div class="relative min-w-0">${hero}</div></div></section><section class="relative px-6 sm:px-10"><div class="dw-rise mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-dusk/10 md:grid-cols-4">${snapshot
    .map(([k, v]) => `<div class="min-w-0 bg-ink/80 p-5"><p class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">${esc(k)}</p><p class="mt-1.5 text-sm font-semibold text-white">${esc(v)}</p></div>`)
    .join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Campaign context, at a glance')}</div><p class="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-relaxed text-white/70">Because the published campaign did not isolate an AI-only uplift percentage, these figures describe the wider Quartz Robo launch. They are separate from the changes created by the personalization layer.</p><div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${campaign
    .map(([stat, title, detail]) => `<div class="dw-rise h-full"><div class="glass glare relative flex h-full flex-col overflow-hidden p-7"><p class="font-display text-3xl font-extrabold text-white sm:text-4xl">${esc(stat)}</p><h3 class="cm-lg mt-3 font-display font-bold text-white">${esc(title)}</h3><p class="mt-2 text-sm leading-relaxed text-white/70">${esc(detail)}</p></div></div>`)
    .join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${h2('Why One-Size Messaging Was Not Enough')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">A product launch can reach a large audience and still feel generic. Different customers care about different things: performance, protection, confidence, or simple product clarity. A single fixed message gives every customer the same information in the same sequence, even when their behavior and interests are different.</p><p class="mt-4 text-[15px] leading-relaxed text-white/70">For Quartz Robo, the challenge was to make the product story more relevant to the individual while keeping the core brand message clear and consistent.</p></div><div class="min-w-0">${environment}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${activation}</div><div class="min-w-0">${h2('Why Custom Personalization Made Sense')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">A generic campaign tool can segment audiences. This project needed personalization inside the product story itself. Customer signals had to connect directly to content decisions so the journey could change without fragmenting the Quartz Robo message.</p><p class="mt-4 text-[15px] leading-relaxed text-white/70">That is what justified a custom personalization layer: behavior, preferences, and context influenced what the customer saw next while the core story remained controlled.</p></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('The AI Personalization Solution')}</div><div class="mt-12 grid gap-6 lg:grid-cols-3">${solution.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${h2('What Changed in the Customer Journey')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">The personalization layer changed how the next message was chosen. It did not replace the Quartz Robo story, and it is not the source of the wider launch totals.</p></div><div class="min-w-0">${gameplay}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="overflow-x-auto"><table class="w-full min-w-[44rem] border-collapse text-left text-sm"><thead><tr class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"><th scope="col" class="px-4 py-3">Customer moment</th><th scope="col" class="px-4 py-3">One-size experience</th><th scope="col" class="px-4 py-3">Personalized experience</th><th scope="col" class="px-4 py-3">What changed</th></tr></thead><tbody>${table}</tbody></table></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10">${h2('What Was Built')}<div class="mt-8 flex flex-wrap gap-2.5">${built.map((chip) => `<span class="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">${esc(chip)}</span>`).join('')}</div><div class="mt-10 grid gap-6 md:grid-cols-3">${layers.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Commercial Value')}</div><div class="mt-12 grid gap-6 md:grid-cols-2">${value.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative px-6 py-16 sm:px-10"><div class="dw-rise mx-auto max-w-4xl"><div class="glass-strong relative overflow-hidden p-10 text-center md:p-14"><p class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">Client perspective</p><p class="cm-quote relative mt-4 font-display text-white">“${esc(copy.quote)}”</p><p class="relative mt-6 text-sm font-semibold text-white/70">${esc(copy.quoteBy)}</p></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Why This Project Worked')}</div><div class="mt-12 grid gap-6 md:grid-cols-3">${why.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Frequently Asked Questions')}</div><div class="mt-12 grid gap-6 md:grid-cols-2">${faqs}</div></div></section>${visibleExploreHtml('total-parco-quartz-robo')}<section class="relative overflow-hidden px-6 py-16 sm:px-10"><div class="relative mx-auto max-w-3xl text-center"><h2 class="cm-cta font-display font-extrabold leading-[1.08] text-white">Make the Message Feel Chosen, Not Broadcast</h2><p class="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">If a customer journey feels too generic, AI personalization can connect behavior, preferences, and context to real content decisions while keeping the core brand message consistent.</p><div class="mt-10 flex flex-wrap items-center justify-center gap-4"><a class="btn-primary !px-9 !py-4 !text-base" href="/contact">Book a Free Discovery Call <span aria-hidden="true">→</span></a><a class="btn-ghost !px-8 !py-3.5" href="/services/ai-ml-development">Explore AI Personalization Services</a></div><p class="mt-4 text-xs text-white/70">${esc(copy.microcopy)}</p></div></section></div>`;
}
