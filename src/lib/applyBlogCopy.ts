import { blogCopy } from '../data/copy/blog';
import { applyCtas } from './applyCtas';
import { fileHrefs, injectBodyLinks, mustReplace } from './ssrCopy';

export function applyBlogCopy(html: string): string {
  let out = html;
  out = mustReplace(
    out,
    'Fueling Growth through<!-- --> </span><span class="text-gradient">Innovation and Creativity</span>',
    `${blogCopy.h1Lead}<!-- --> </span><span class="text-gradient">${blogCopy.h1Gradient}</span>`,
  );
  out = mustReplace(
    out,
    'Stay in touch with the latest industry trends, market insights, and news shaping the world of tomorrow.',
    blogCopy.hero,
  );

  const chipsAt = out.indexOf('<div class="mb-12 flex flex-wrap justify-center gap-3"');
  const gridAt = out.indexOf('<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">');
  const gridEnd =
    gridAt < 0 ? -1 : out.indexOf('</div></div><div class="relative mx-auto max-w-3xl text-center"', gridAt);
  if (chipsAt < 0 || gridAt < 0 || gridEnd < 0) throw new Error('SSR copy: blog listing missing');
  out = out.slice(0, chipsAt) + out.slice(gridEnd + '</div></div>'.length);

  return applyCtas(fileHrefs(injectBodyLinks(out, blogCopy.bodyLinks)));
}
