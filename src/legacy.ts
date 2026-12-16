import { apps } from './apps';

// App Store listings link to these addresses, so they keep their .html endings.
export const legacyPages = [
  { file: 'privacy', title: 'Privacy notice', name: 'Site privacy', description: 'How amritghimire.com handles personal information.' },
  { file: 'finrup', app: 'Finrup', title: 'Finrup privacy policy', name: 'Finrup privacy', description: 'The privacy policy for the Finrup app.' },
  { file: 'biznava', app: 'BizNava', title: 'BizNava privacy policy', name: 'BizNava privacy', description: 'The privacy policy for the BizNava app.' },
  { file: 'terms', app: 'BizNava', title: 'BizNava terms of use', name: 'BizNava terms', description: 'The terms of use for the BizNava app.' },
  { file: 'biblioform', app: 'Biblioform', title: 'Biblioform privacy policy', name: 'Biblioform privacy', description: 'The privacy policy for the Biblioform app.' },
  { file: 'support', app: 'Finrup', title: 'How to use Finrup', description: 'Find your way around Finrup, with tips for tracking your money.' },
  {
    file: 'finrup-budgeting-tips',
    app: 'Finrup',
    title: '20 Best Budgeting Tips for 2025',
    description: 'Budgeting tips, including the 50/30/20 rule and zero-based budgeting, and how Finrup helps with each.',
  },
].map((page) => ({ ...page, url: `/${page.file}.html`, app: apps.find(({ name }) => name === page.app) }));
