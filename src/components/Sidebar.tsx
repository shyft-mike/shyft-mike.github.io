import { Window } from '@bruceblay/materia-ui';
import { ExternalLink, Github, Linkedin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { github, linkedin } from '../data';
import { navigation, type SectionId } from '../navigation';
import { ThemePicker } from './ThemePicker';

interface SidebarProps {
  activeSection: SectionId;
  mobileOpen: boolean;
  onNavigate: (id: SectionId) => void;
}

export function Sidebar({
  activeSection,
  mobileOpen,
  onNavigate,
}: SidebarProps) {
  const brandLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (mobileOpen) brandLink.current?.focus();
  }, [mobileOpen]);

  return (
    <aside
      id="site-sidebar"
      className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}
      aria-label="Main navigation"
    >
      <a
        ref={brandLink}
        className="brand"
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('home');
        }}
      >
        <span className="brandmark">MF</span>
        <span>
          <b>Michael Ferguson</b>
          <small>SOFTWARE ENGINEER</small>
        </span>
      </a>
      <div className="sidebar-content">
        <Window className="sidebar-menu" flush>
          <nav aria-label="Page sections">
            {navigation.map(({ id, label, Icon }) => {
              const active = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={active ? 'active' : ''}
                  aria-current={active ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(id);
                  }}
                >
                  <Icon size={19} />
                  <span>{label}</span>
                  {active && <span className="nav-light" aria-hidden="true" />}
                </a>
              );
            })}
          </nav>
        </Window>
        <div className="sidebar-bottom">
          <div className="sidebar-socials">
            <a href={github} target="_blank" rel="noopener noreferrer">
              <Github size={17} /> GitHub <ExternalLink size={13} />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} /> LinkedIn <ExternalLink size={13} />
            </a>
          </div>
          <ThemePicker />
        </div>
      </div>
    </aside>
  );
}
