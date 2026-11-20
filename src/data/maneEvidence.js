const media = import.meta.env.BASE_URL + 'assets/cinema/';

export const maneEvidence = [
  {
    id: 'home',
    label: 'Welcome',
    image: media + 'mane-home.webp',
    alt: 'Mane Mess home screen with a Royal Thali beside View Menu and Our Plans.',
    caption: 'The welcome screen offers two ways in: today’s menu and recurring meal plans.',
    title: 'Start with lunch.',
    text: 'I built the public pages and customer portal for this tiffin service in Karvenagar, Pune. A first-time visitor can look at the food before deciding how often to eat here.',
  },
  {
    id: 'menu',
    label: 'Menu',
    image: media + 'mane-menu.webp',
    alt: 'Today’s Special on Mane Mess, showing full and half thali options.',
    caption: 'Customers can compare the full and half thali options on the daily menu.',
    title: 'See what’s cooking.',
    text: 'The customer sees the day’s menu. Behind that page, I built a dashboard where the team can update the menu and track orders.',
  },
  {
    id: 'plans',
    label: 'Meal plans',
    image: media + 'mane-plans.webp',
    alt: 'Dine-in and tiffin plans shown side by side on the Mane Mess subscription screen.',
    caption: 'The public plan comparison shows the choices for eating in and getting a tiffin.',
    title: 'Make it a routine.',
    text: 'A regular customer can compare dine-in and tiffin plans. For the team handling those meals, I integrated QR-based tracking to record the daily handoff.',
  },
];
