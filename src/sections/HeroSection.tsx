import { Window } from '@bruceblay/materia-ui';
import { Code2, Github } from 'lucide-react';
import { ExternalLink, Panel, PortfolioButton } from '../components/ui';
import { github } from '../data';

export function HeroSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section id="home" className="hero-section">
      <Panel className="hero" flush>
        <div className="hero-main">
          <div className="hero-kicker">
            <span className="status-dot" /> Open to engineering opportunities
          </div>
          <h1>
            Michael
            <br />
            Ferguson<span>.</span>
          </h1>
          <h2>
            Senior software engineer.
            <br />
            Curious by nature.
          </h2>
          <p>
            I build, modernize, and untangle complex software. From enterprise
            architecture to the developer experience, I believe in leaving every
            codebase better than I found it.
          </p>
          <div className="hero-actions">
            <PortfolioButton className="primary" onClick={onExplore}>
              Explore my work
            </PortfolioButton>
            <ExternalLink url={github}>
              <Github size={18} /> GitHub
            </ExternalLink>
          </div>
        </div>
        <div className="hero-aside">
          <div
            className="identity-art"
            aria-label="Original Michael Ferguson monogram"
          >
            <div className="orbit orbit1" />
            <div className="orbit orbit2" />
            <div className="orbit orbit3" />
            <div className="art-cross a" />
            <div className="art-cross b" />
            <div className="art-cross c" />
            <div className="art-cross d" />
            <div className="core">
              <span>MF</span>
              <div className="core-line" />
            </div>
            <span className="art-caption">
              <Code2 size={16} /> BUILD · LEARN · REFACTOR
            </span>
          </div>
          <Window compact className="hero-info">
            <div className="hero-stat">
              <div>
                15<span>+</span>
              </div>
              <small>Years in software</small>
            </div>
            <div className="hero-stat">
              <div>
                Full<span>-</span>stack
              </div>
              <small>Systems to interface</small>
            </div>
          </Window>
          <div className="hero-stack">
            <span className="meta">Primary focus</span>
            <div>
              <span className="stack-dot" /> .NET <span className="stack-dot" />{' '}
              Cloud <span className="stack-dot" /> Modernization
            </div>
          </div>
        </div>
      </Panel>
    </section>
  );
}
