import personal from '../contents/personal.json';

export const apps = [
  {
    name: 'Finrup',
    summary: 'Expenses, income and budgets',
    platforms: 'iPhone, iPad, Mac and Vision Pro',
    about: 'Finrup answers everyday money questions: what you spent, what is left this month, and what a trip will do to the rest of the year.',
    screens: [
      { file: 'overview', caption: 'The month so far' },
      { file: 'budgets', caption: 'What is left in each budget' },
      { file: 'assistant', caption: 'Record or ask in your own words' },
    ],
    features: [
      'Record spending by hand, with Siri, or from a bank message or receipt.',
      'Keep monthly groceries and yearly travel in the same budget list.',
      'Separate personal and business money with profiles.',
      'Save towards a goal, and hold accounts in more than one currency.',
    ],
    notes: [
      'Finrup is free, with no ads or in‑app purchases. Your records stay on your devices and in your own iCloud.',
      'Reading bank messages and receipts needs a device with Apple Intelligence.',
    ],
    support: { title: 'How to use Finrup', url: '/support.html' },
    email: 'finrup@amritghimire.com',
    policies: [{ title: 'Privacy policy', url: '/finrup.html' }],
  },
  {
    name: 'BizNava',
    summary: 'Bookings, clients and payments',
    platforms: 'iPhone, iPad and Mac',
    about: 'BizNava is for people who run a service business on their own. It follows each visit from booking to payment, and shows who still owes you.',
    screens: [
      { file: 'schedule', caption: 'The day’s bookings' },
      { file: 'booking', caption: 'A new booking' },
      { file: 'money', caption: 'Received, and still owed' },
    ],
    features: [
      'Book one service or several for a client.',
      'Record a full or part payment, and share an invoice.',
      'Keep each client’s details and past visits together.',
      'Turn an inquiry into a booking.',
    ],
    notes: [
      'The free version covers one business, 10 clients, 50 bookings and five services. BizNava Pro, a yearly subscription, removes the limits and adds calendar sync.',
      'BizNava keeps a record of payments. It does not charge cards or move money.',
    ],
    support: { title: 'BizNava support', url: '/tech/biznava-support/' },
    email: 'biznava@amritghimire.com',
    policies: [
      { title: 'Privacy policy', url: '/biznava.html' },
      { title: 'Terms of use', url: '/terms.html' },
    ],
  },
  {
    name: 'Biblioform',
    summary: 'The books you own, and what you have read',
    platforms: 'iPhone, iPad and Mac',
    about: 'Biblioform remembers where every book is, down to the shelf, and how far you have read.',
    screens: [
      { file: 'library', caption: 'Your shelves' },
      { file: 'locations', caption: 'Where the books are' },
      { file: 'stats', caption: 'A goal for the year' },
    ],
    features: [
      'Add books by scanning the barcode, searching, or typing.',
      'Give each book a place: a room, a shelf, a spot on the shelf.',
      'Note who borrowed a book and when it is due back.',
      'Keep a wishlist, track pages and set a goal for the year.',
    ],
    notes: [
      'Biblioform is free, with no in‑app purchases. Your library stays on your device, or syncs through your own iCloud.',
    ],
    support: { title: 'Biblioform support', url: '/tech/biblioform-support/' },
    email: 'biblioform@amritghimire.com',
    policies: [{ title: 'Privacy policy', url: '/biblioform.html' }],
  },
].map((app) => {
  const tag = app.name.toLowerCase();
  return { ...app, tag, url: `/apps/${tag}/`, store: personal.projects.find(({ title }) => title === app.name)?.link };
});
