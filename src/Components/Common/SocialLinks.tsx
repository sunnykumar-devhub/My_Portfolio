import React from 'react';
import SocialIcon from './SocialIcon';
import { getSocialLink, type SocialId } from '../../data/profile';

type Props = {
  ids?: SocialId[];
};

const isExternal = (href: string) => href.startsWith('http');

const SocialLinks: React.FC<Props> = ({ ids = ['github', 'linkedin', 'x', 'email'] }) => {
  const links = ids.map(getSocialLink);

  return (
    <ul style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target={isExternal(link.href) ? '_blank' : undefined}
            rel={isExternal(link.href) ? 'noopener noreferrer' : undefined}
            aria-label={isExternal(link.href) ? `${link.label} (opens in a new tab)` : `${link.label}: ${link.handle}`}
            className="icon-btn"
          >
            <SocialIcon id={link.id} />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
