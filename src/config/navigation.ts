type NavItem = { label: string; id: string; href: string };

// Home page sections in page order, shared by the menu, the dot nav and the command palette
export const navItems: NavItem[] = [
  { label: 'Work', id: 'work', href: '/#work' },
  { label: 'About', id: 'about', href: '/#about' },
  { label: 'Experience', id: 'experience', href: '/#experience' },
  { label: 'What I do', id: 'services', href: '/#services' },
  { label: 'Skills', id: 'skills', href: '/#skills' },
];

export const contactNav: NavItem = { label: 'Contact', id: 'contact', href: '/#contact' };

// The hero, for the dot nav's first dot
export const introNav: NavItem = { label: 'Intro', id: 'hero', href: '/#hero' };

// Standalone routes, and the home section each one corresponds to (for the active menu item)
export const pageRoutes = [
  { label: 'All projects', path: '/projects', section: 'work' },
  { label: 'About, experience & skills', path: '/about', section: 'about' },
  { label: 'Skills', path: '/skills', section: 'skills' },
  { label: 'Contact', path: '/contact', section: 'contact' },
];
