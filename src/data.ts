export interface Project {
  slug: string;
  name: string;
  year: string;
  role: string;
  summary: string;
  body: string;
  tags: string[];
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'shifenta',
    name: 'Shifenta',
    year: '2026',
    role: 'Product design, UI, front end',
    summary: 'A clinic system where the patient books a slot and the clinic sees the same visit.',
    body: `Shifenta is a clinic system built around one idea: the patient and the clinic should never hold different versions of the same appointment.

It is three surfaces over one model. The patient app books a slot and shows where the visit stands. The clinic panel shows the day, the queue and the record the doctor writes. The owner panel covers the clinics, the staff and the money.

Design decisions that shaped it:
- One visual language across the patient app, the clinic panel and the owner panel, so a person moving between them does not relearn a screen.
- Every list is the same list: a queue, a day, a roster. Same row, same actions, same empty state.
- Digits are Latin, phone numbers are validated on the field, and the Arabic copy is written in formal Arabic, not dialect.
- The session holds: a signed in user stays signed in until they sign out, on a weak network too.`,
    tags: ['healthcare', 'mobile app', 'dashboard', 'design system'],
    stack: ['Android app', 'Clinic panel', 'Owner panel', 'REST API'],
  },
  {
    slug: 'alaa-office',
    name: 'Alaa Office',
    year: '2026',
    role: 'Product design, UI, front end',
    summary: 'A citizen app for a member of parliament\'s office, and the office dashboard behind it.',
    body: `A constituency office works in requests: a broken street light, a school that needs a wall, a complaint about a clinic. Each one has a place, a desk that owns it and a status the person who sent it wants to know.

Alaa Office splits that into two products. The citizen sends a request with a photo, a place and one sentence, and follows its status. The office gets a dashboard to route the request to the right desk, set the status and answer it.

Design decisions that shaped it:
- A request is one screen from the citizen's side: photo, place, one sentence. The form asks for the least it can and still route the request.
- Status names are the office's own words, so staff do not translate between the app and their process.
- The dashboard is built for a desk with a queue, not a case file: today, unassigned, late.
- Large touch targets and large type, because the app is used outdoors, in the sun, by people who are not power users.`,
    tags: ['civic', 'mobile app', 'dashboard', 'public service'],
    stack: ['Android app', 'Office dashboard', 'Worker API'],
  },
  {
    slug: 'jiwar',
    name: 'Jiwar',
    year: '2026',
    role: 'Product design, UI, build',
    summary: 'A neighbourhood app with its own dashboard, designed and built together.',
    body: `Jiwar is a neighbourhood product: people who live near each other share what happens on their street, and the team behind it runs the community from a dashboard.

I designed the app and the dashboard together, then built them. The dashboard is not a copy of the app with more buttons: it answers the questions the team asks, such as what is being reported and what needs a reply.

Design decisions that shaped it:
- Two audiences, two densities. The app is calm and large; the dashboard is dense and fast.
- Every empty state explains the next action, because a new neighbourhood has nothing in it.
- The app is built to be opened for a minute, not for a session.`,
    tags: ['community', 'mobile app', 'dashboard'],
    stack: ['Android app', 'Dashboard', 'Cloudflare'],
  },
  {
    slug: 'zareem',
    name: 'ZAREEM',
    year: '2025',
    role: 'Brand, web design, build',
    summary: 'My studio: a brand and a site that explains the work in one screen.',
    body: `ZAREEM is the studio I design under. The site is a single page that has to do one job: a visitor lands, understands what I do, and starts a conversation.

Design decisions that shaped it:
- Type does the work. No stock imagery, no carousel, no "learn more" that leads to another page.
- The offer is written as outcomes, not services.
- The contact route is a WhatsApp message, because that is where the conversation actually happens.`,
    tags: ['brand', 'web', 'identity'],
    stack: ['Static site', 'Brand system'],
  },
];

export const BIO = {
  name: 'Mustafa Alramady',
  role: 'Product Designer',
  place: 'Sohag, Egypt',
  about: `I am a product designer who ships. I design the product, the interface and the design system, and I build the front end, so what a user gets is what I designed.

I have worked on healthcare systems, civic tools, community apps and brand sites. I work in Arabic and English, and I write product copy in formal Arabic.

What I am looking for: a product design role where the work is real software used by real people, remote or in the Gulf.`,
  availability: 'Open to a full time product design role, remote or in Riyadh. Can start any time.',
};
