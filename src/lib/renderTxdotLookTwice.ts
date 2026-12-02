import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { txdotLookTwiceCopy as copy } from '../data/copy/txdot-look-twice.ts';
import { visibleExploreHtml } from './visibleCaseStudies.ts';

const DIR = join(process.cwd(), 'public', 'case', 'txdot-look-twice');

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function figure(file: string, alt: string, eager = false): string {
  const abs = join(DIR, file);
  const src = existsSync(abs) ? `/case/txdot-look-twice/${file}` : '';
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
  ['Industry', 'Government · Road safety'],
  ['Market', 'Texas, United States'],
  ['Timeline', '12 weeks'],
  ['Team', '6-person team'],
];

const campaign: [string, string, string][] = [
  ['25,000+', 'Exhibit interactions', 'Across the wider Look Twice campaign'],
  ['40+', 'News stories', 'Around the wider activation'],
  ['$1M+', 'Earned media', 'Reported for the wider campaign'],
  ['3', 'Road scenarios', 'Driver and motorcyclist perspectives'],
];

const roadmap: [string, string][] = [
  ['Adaptive difficulty', 'A proposed layer could raise or lower motorcycle distance, visibility, occlusion, lighting and complexity based on how consistently someone spots riders.'],
  ['AI voice coach', 'A proposed coach could explain a miss after the scenario and summarize the session, instead of leaving the participant with only a score.'],
  ['Gaze analytics', 'A proposed dashboard could aggregate anonymized gaze and missed-motorcycle patterns to show where riders are repeatedly overlooked.'],
  ['Multilingual narration', 'A proposed voice layer could keep English primary and add Spanish for Texas audiences without rebuilding the experience.'],
];

const journey: [string, string, string, string][] = [
  ['Spot the Rider', 'Gaze-based spotting across 3 scenarios', 'Adjust visibility, distance, occlusion or complexity', 'Keeps the challenge aligned with ability'],
  ['After a Miss', 'Points and scenario outcomes', 'Voice coach explains the miss and summarizes performance', 'Turns a miss into a clearer learning moment'],
  ['Across Sessions', 'Gaze already drives interaction', 'Aggregate anonymized gaze and miss patterns', 'Reveals recurring attention gaps'],
  ['See Both Sides', 'Driver and rider perspectives', 'Coaching can reference performance across scenarios', 'Connects perspective-taking to learning'],
  ['Language Access', 'Core event experience', 'English-primary, Spanish-secondary narration', 'Same lesson for a wider audience'],
  ['Campaign Learning', 'Broader campaign engagement data', 'Behavioral insight from future sessions', 'Another evidence layer, not a reattribution of campaign results'],
];

const built = [
  'Driver-focused spotting',
  'Rider perspective',
  'Three high-risk scenarios',
  'Texas roadway 360 footage',
  'Gaze-based interaction',
  'Performance scoring',
  'Gamification',
  'Live-event deployment',
  'Streaming support',
];

const layers: [string, string][] = [
  ['Existing experience layer', 'Live-action Texas roadway footage with Unity 3D, gaze interaction, scoring and scenario logic for event use.'],
  ['Proposed AI service layer', 'A future Python/FastAPI service could receive gaze and performance events, apply adaptive difficulty, write coaching summaries and support controlled narration.'],
  ['Proposed insight layer', 'Anonymized session events could feed a dashboard of missed motorcycles, attention gaps and scenario trends. This was not part of the original campaign results.'],
];

const value = [
  'Adaptive difficulty could keep practice challenging without forcing every participant through the same level.',
  'Coaching could explain why a motorcycle was missed, not only that it was missed.',
  'Aggregated patterns could show which situations repeatedly create attention gaps.',
  'Future work could use signals the experience already captures, instead of rebuilding it.',
  'English-first and Spanish-secondary narration could widen access while keeping the same lesson.',
];

const why: [string, string][] = [
  ['Looking is not seeing', 'The useful moment was realizing that looking toward the road is not the same as seeing the rider.'],
  ['The decision was the lesson', 'Participants had to search, notice and react, instead of only watching a safety message.'],
  ['AI stays a next step', 'The proposed roadmap uses gaze and scores the experience already creates. It was not part of the original delivery.'],
];

export function txdotLookTwiceSectionsHtml(): string {
  const hero = figure('hero.webp', 'Participant using a VR headset on a motorcycle during an outdoor Look Twice demonstration', true);
  const activation = figure('activation.webp', 'People trying VR headsets at an outdoor public activation');
  const driver = figure('driver.webp', 'Driver’s-eye view of a city street with a motorcycle ahead');
  const production = figure('production.webp', 'Crew preparing a 360 capture rig beside a roadway');

  const table = journey
    .map(
      ([moment, today, next, value]) =>
        `<tr class="border-t border-white/10"><th scope="row" class="px-4 py-4 font-display text-sm font-bold text-white">${esc(moment)}</th><td class="px-4 py-4 text-white/70">${esc(today)}</td><td class="px-4 py-4 text-white/70">${esc(next)}</td><td class="px-4 py-4 text-white/70">${esc(value)}</td></tr>`,
    )
    .join('');

  const faqs = copy.faqs
    .map(
      (item) =>
        `<div class="dw-rise h-full"><div class="glass glare relative h-full p-7"><h3 class="cm-xl font-display font-bold text-white">${esc(item.q)}</h3><p class="mt-3 text-sm leading-relaxed text-white/70">${esc(item.a)}</p></div></div>`,
    )
    .join('');

  return `${style}<div class="checkmate-copy"><section class="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 md:pt-44"><div class="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full bg-cyan/10 blur-[140px]" aria-hidden="true"></div><div class="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-electric/10 blur-[120px]" aria-hidden="true"></div><div class="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2"><div class="min-w-0"><nav class="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70" aria-label="Breadcrumb"><a class="hover:text-cyan" href="/">Home</a><span>/</span><a class="hover:text-cyan" href="/case-studies">Case Studies</a><span>/</span><span class="text-white/70">Look Twice</span></nav><span class="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white"><span class="h-1.5 w-1.5 rounded-full bg-cyan"></span> ${esc(copy.label)}</span><h1 class="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-dusk sm:text-5xl">${esc(copy.h1Line1)}<br><span class="text-gradient">${esc(copy.h1Line2)}</span></h1><p class="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">${esc(copy.intro)}</p><div class="mt-8 flex flex-wrap gap-4"><a class="btn-primary !px-8 !py-3.5" href="/contact">${esc(copy.primaryCta)} <span aria-hidden="true">→</span></a><a class="btn-ghost !px-8 !py-3.5" href="/case-studies">${esc(copy.secondaryCta)}</a></div><p class="mt-3 text-xs text-white/70">${esc(copy.microcopy)}</p></div><div class="relative min-w-0">${hero}</div></div></section><section class="relative px-6 sm:px-10"><div class="dw-rise mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-dusk/10 md:grid-cols-4">${snapshot
    .map(([k, v]) => `<div class="min-w-0 bg-ink/80 p-5"><p class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">${esc(k)}</p><p class="mt-1.5 text-sm font-semibold text-white">${esc(v)}</p></div>`)
    .join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Wider Look Twice campaign, at a glance')}</div><p class="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-relaxed text-white/70">These figures describe the wider campaign. They are not results of the proposed AI features, which were not part of the delivered experience.</p><div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${campaign
    .map(([stat, title, detail]) => `<div class="dw-rise h-full"><div class="glass glare relative flex h-full flex-col overflow-hidden p-7"><p class="font-display text-3xl font-extrabold text-white sm:text-4xl">${esc(stat)}</p><h3 class="cm-lg mt-3 font-display font-bold text-white">${esc(title)}</h3><p class="mt-2 text-sm leading-relaxed text-white/70">${esc(detail)}</p></div></div>`)
    .join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${h2('The Challenge Was Attention, Not Information')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">Most drivers already know motorcycles can be vulnerable on the road. A rider can sit in a blind spot, be harder to notice at a busy intersection, or be missed when the driver believes they already checked the road. TXDOT needed an experience that made that gap visible without placing anyone in real danger.</p></div><div class="min-w-0">${driver}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${activation}</div><div class="min-w-0">${h2('A Standard Safety Video Could Not Show Who Noticed the Rider')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">A video can tell a driver to look twice. It cannot show whether that driver noticed the motorcycle when attention was divided. Live-action Texas roadway footage, gaze-based interaction, scoring and scenario logic turned the message into something participants had to search, notice, decide and react to.</p></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Two Perspectives, One Road')}</div><div class="mt-12 grid gap-6 lg:grid-cols-2">${card('Put the driver in the decision', 'Participants started in the driver’s position and had to spot motorcycles across three high-risk situations. Gaze-based controls made attention part of the interaction. Points rewarded a successful spot. A miss made the lesson immediate.')}${card('Then show the same road from the rider’s side', 'The second experience revisited those situations from the motorcyclist’s point of view. The question was no longer only “Did you look?” It was “Did you actually see the rider?”')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2"><div class="min-w-0">${h2('Gaze Is Already a Learning Signal')}<p class="mt-6 text-[15px] leading-relaxed text-white/70">Where someone looked, and whether the motorcycle was noticed, is the core learning question. Combined with scenario performance, that signal is a foundation for future adaptive training. The delivered experience did not include the AI capabilities below. They are a proposed next step.</p></div><div class="min-w-0">${production}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Proposed AI Roadmap')}</div><p class="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-relaxed text-white/70">The useful step is not adding AI as another feature. It is using what each person notices, misses and needs to practice. None of these capabilities shipped with the original experience.</p><div class="mt-12 grid gap-6 md:grid-cols-2">${roadmap.map(([title, text]) => card(title, text)).join('')}</div><p class="mt-6 text-sm text-white/55">Example of the kind of line a future coach could say: “You missed 3 of 5 motorcycles at intersections.”</p></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="mb-10">${h2('How the Learning Journey Could Evolve')}</div><div class="overflow-x-auto"><table class="w-full min-w-[44rem] border-collapse text-left text-sm"><thead><tr class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"><th scope="col" class="px-4 py-3">Learning moment</th><th scope="col" class="px-4 py-3">What exists today</th><th scope="col" class="px-4 py-3">Proposed AI response</th><th scope="col" class="px-4 py-3">Training value</th></tr></thead><tbody>${table}</tbody></table></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10">${h2('What Was Built')}<p class="mt-6 max-w-3xl text-[15px] leading-relaxed text-white/70">The delivered experience combines Unity 3D, live-action 360 video, gaze interaction, scoring and gamification. A future layer could add Python/FastAPI services, adaptive difficulty, voice coaching, gaze analytics and English/Spanish narration.</p><div class="mt-8 flex flex-wrap gap-2.5">${built.map((chip) => `<span class="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">${esc(chip)}</span>`).join('')}</div><div class="mt-10 grid gap-6 md:grid-cols-3">${layers.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10">${h2('What a Future Layer Could Change')}<ul class="mt-6 space-y-3.5">${value.map((item) => `<li class="relative pl-7 text-[15px] leading-relaxed text-white/70"><span class="absolute left-0 top-[9px] h-2 w-2 rounded-sm bg-cyan" aria-hidden="true"></span>${esc(item)}</li>`).join('')}</ul></div></section><section class="relative px-6 py-16 sm:px-10"><div class="dw-rise mx-auto max-w-4xl"><div class="glass-strong relative overflow-hidden p-10 text-center md:p-14"><p class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">Client feedback</p><p class="cm-quote relative mt-4 font-display text-white">“${esc(copy.quote)}”</p><p class="relative mt-6 text-sm font-semibold text-white/70">${esc(copy.quoteBy)}</p></div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Why This Project Worked')}</div><div class="mt-12 grid gap-6 md:grid-cols-3">${why.map(([title, text]) => card(title, text)).join('')}</div></div></section><section class="relative w-full py-16"><div class="relative mx-auto w-full max-w-6xl px-6 sm:px-10"><div class="text-center">${h2('Frequently Asked Questions')}</div><div class="mt-12 grid gap-6 md:grid-cols-2">${faqs}</div></div></section>${visibleExploreHtml('txdot-look-twice')}<section class="relative overflow-hidden px-6 py-16 sm:px-10"><div class="relative mx-auto max-w-3xl text-center"><h2 class="cm-cta font-display font-extrabold leading-[1.08] text-white">Make Training Respond to Real Behavior</h2><p class="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">If a safety experience already captures where people look and what they miss, DigiWorks AI can connect those signals to adaptive practice, coaching and analytics.</p><div class="mt-10 flex flex-wrap items-center justify-center gap-4"><a class="btn-primary !px-9 !py-4 !text-base" href="/contact">Build Something Similar <span aria-hidden="true">→</span></a><a class="btn-ghost !px-8 !py-3.5" href="/services/ai-ml-development">Explore AI Development</a></div><p class="mt-4 text-xs text-white/70">${esc(copy.microcopy)}</p></div></section></div>`;
}
