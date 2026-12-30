export const CTA_HEADER = 'Book a Call';
export const CTA_PRIMARY = 'Book a Free Discovery Call';
export const CTA_SECONDARY = 'View Case Studies';
export const CTA_MICRO = 'Free discovery session - Reply within 1 business day';

const MICRO = `<p class="w-full text-center text-xs text-dusk/55">${CTA_MICRO}</p>`;

export function applyCtas(html: string): string {
  let out = html.replaceAll(
    '<button class="btn-primary whitespace-nowrap !px-5">Get in Touch</button>',
    `<a class="btn-primary whitespace-nowrap !px-5" href="/contact.html">${CTA_HEADER}</a>`,
  );
  out = out.replaceAll(
    '<a class="btn-primary whitespace-nowrap !px-5" href="/contact.html">Book a Free Discovery Call</a>',
    `<a class="btn-primary whitespace-nowrap !px-5" href="/contact.html">${CTA_HEADER}</a>`,
  );
  out = out.replaceAll(
    '<button class="btn-primary mt-4 w-full">Get in Touch</button>',
    `<a class="btn-primary mt-4 w-full" href="/contact.html">${CTA_HEADER}</a>`,
  );
  out = out.replaceAll(
    '<a class="btn-primary mt-4 w-full" href="/contact.html">Book a Free Discovery Call</a>',
    `<a class="btn-primary mt-4 w-full" href="/contact.html">${CTA_HEADER}</a>`,
  );
  out = out.split('Get in Touch').join(CTA_PRIMARY);
  out = out.split('See Our Work').join(CTA_SECONDARY);
  out = out.split('Explore Our Work').join(CTA_SECONDARY);
  out = out.split('Discover <span aria-hidden="true">→</span>').join(
    `${CTA_PRIMARY} <span aria-hidden="true">→</span>`,
  );

  const serviceHeroClose = `<a class="btn-ghost" href="/case-studies.html">${CTA_SECONDARY}</a></div></div>`;
  const serviceHeroWithMicro = `<a class="btn-ghost" href="/case-studies.html">${CTA_SECONDARY}</a></div>${MICRO}</div>`;
  if (out.includes(serviceHeroClose)) {
    out = out.split(serviceHeroClose).join(serviceHeroWithMicro);
  }

  const homeHeroClose = `href="/case-studies.html">${CTA_SECONDARY}</a></div></div>`;
  const homeHeroWithMicro = `href="/case-studies.html">${CTA_SECONDARY}</a></div>${MICRO}</div>`;
  if (out.includes(homeHeroClose) && !out.includes(`${MICRO}</div></div><button type="button"`)) {
    out = out.replace(homeHeroClose, homeHeroWithMicro);
  }

  return unifySiteFooter(out);
}

function unifySiteFooter(html: string): string {
  let out = html;
  const pairs: [string, string][] = [
    [
      'Ready to engineer<!-- --> </span><span class="text-gradient">what comes next?</span>',
      'Ready to Build<!-- --> </span><span class="text-gradient">What Comes Next?</span>',
    ],
    [
      "Tell us about your business, the challenge you're facing, and what you're looking to build. We'll help you explore the right approach to move from your initial idea to a practical AI solution.",
      "Tell us what you want to improve, automate, or build. We'll help shape the right AI approach and turn your idea into a practical solution ready for real business use.",
    ],
    ['Start the conversation', 'Start the Conversation'],
    [
      'We reply within 1 business day. By submitting you agree to our',
      'We reply within 1 business day. By submitting, you agree to our',
    ],
  ];
  for (const [from, to] of pairs) {
    if (out.includes(from)) out = out.split(from).join(to);
  }
  const offices = '<h3 class="mt-1 font-display text-lg font-bold text-dusk">Our Offices</h3>';
  const officesCopy =
    '<h3 class="mt-1 font-display text-lg font-bold text-dusk">Our Offices</h3><p class="mt-2 max-w-xl text-sm leading-relaxed text-dusk/60">With teams in the US and UK, DigiWorks AI stays close to clients across key markets while supporting projects globally.</p>';
  if (out.includes(offices) && !out.includes('With teams in the US and UK, DigiWorks AI stays close')) {
    out = out.split(offices).join(officesCopy);
  }
  return out;
}
