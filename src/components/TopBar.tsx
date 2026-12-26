import { Linkedin, MapPin, Menu, Terminal, X } from 'lucide-react';
import type { Ref } from 'react';
import { linkedin } from '../data';
import { ExternalLink } from './ui';

interface TopBarProps {
  mobileOpen: boolean;
  toggleRef: Ref<HTMLButtonElement>;
  onToggleNavigation: () => void;
}

export function TopBar({
  mobileOpen,
  toggleRef,
  onToggleNavigation,
}: TopBarProps) {
  return (
    <header className="topbar">
      <button
        ref={toggleRef}
        className="mobile-toggle"
        aria-controls="site-sidebar"
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        onClick={onToggleNavigation}
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>
      <div className="topbar-title">
        <Terminal size={19} />{' '}
        <span>
          michael<span className="faint"> / </span>portfolio
        </span>
      </div>
      <div className="topbar-right">
        <span className="location">
          <MapPin size={16} /> Omaha, Nebraska
        </span>
        <ExternalLink className="connect-small" url={linkedin}>
          <Linkedin size={16} /> Connect
        </ExternalLink>
      </div>
    </header>
  );
}
