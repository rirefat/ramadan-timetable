import React from 'react';
import { Github, Globe, Linkedin, Mail } from 'lucide-react';

const LINKS = [
  { href: 'https://rafiulrefat.vercel.app', label: 'Portfolio', Icon: Globe },
  { href: 'https://github.com/rirefat', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/rirefat', label: 'LinkedIn', Icon: Linkedin },
  { href: 'mailto:rirefat.official@gmail.com', label: 'Email', Icon: Mail },
];

const Footer: React.FC = () => (
  <footer className="site-footer">
    <p>
      Times from{' '}
      <a href="https://islamicfoundation.gov.bd" target="_blank" rel="noopener noreferrer">
        Islamic Foundation Bangladesh
      </a>
      . Made by{' '}
      <a href="https://rafiulrefat.vercel.app" target="_blank" rel="noopener noreferrer">
        Rafiul Refat
      </a>
      .
    </p>
    <nav aria-label="Author links">
      {LINKS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Icon size={16} />
        </a>
      ))}
    </nav>
  </footer>
);

export default Footer;
