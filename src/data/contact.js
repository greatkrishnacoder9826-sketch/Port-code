import { GITHUB_PROFILE_URL } from './navigation';

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '43f6944c-c5f8-44a6-aba5-0febbfd4df38';

export const CONTACT_SECTION_CONTENT = {
  eyebrow: '04 / Get In Touch',
  heading: "Let's Build Something Together.",
  subtitle:
    'Open to Data Science, Machine Learning, Generative AI collaborations, and full-stack web opportunities.',
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@greatkrishnacoder9826-sketch',
    href: GITHUB_PROFILE_URL,
    isExternal: true,
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/krishna-great-226290417',
    href: 'https://www.linkedin.com/in/krishna-great-226290417/',
    isExternal: true,
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'greatkrishnashah@gmail.com',
    href: 'mailto:greatkrishnashah@gmail.com',
    isExternal: false,
    isPlaceholder: false,
  },
];

export const FOOTER_CONTENT = {
  copyright: '© 2026 Krishna. Built with passion.',
};
