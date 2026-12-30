import type { BodyLink, CopyPage } from './types';

export const blogCopy: CopyPage & {
  h1: string;
  h1Lead: string;
  h1Gradient: string;
  hero: string;
  bodyLinks: BodyLink[];
} = {
  title: 'Enterprise AI Blog | Production Guides | DigiWorks',
  description:
    'DigiWorks AI blog. Book a discovery call if you want to talk through a production AI project.',
  h1: 'Enterprise AI Blog for production work',
  h1Lead: 'Enterprise AI Blog',
  h1Gradient: 'for production work',
  hero: 'Book a discovery call if you want to talk through a production AI project.',
  bodyLinks: [{ phrase: 'Book a discovery call', href: '/contact' }],
  faqs: [],
};
