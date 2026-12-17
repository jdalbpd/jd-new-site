export const site = {
  name: 'JD Albarrán',
  legalName: 'José David Albarrán Velásquez',
  role: 'Senior Product Designer',
  location: 'Rome, Italy',
  email: 'hello@jdalbpd.me',
  availability: 'Open to Senior Product Designer roles, EU or remote',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jdalbpd/' },
    { label: 'GitHub', href: 'https://github.com/jdalbpd' },
    { label: 'Behance', href: 'https://www.behance.net/jdalbpd' },
  ],
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Approach', href: '/approach/' },
    { label: 'About', href: '/about/' },
  ],
};

/** Prefixes public paths with the configured base, so the site also works under a sub-path */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
