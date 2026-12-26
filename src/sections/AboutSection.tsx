import {
  Cpu,
  Gamepad2,
  Github,
  Guitar,
  Linkedin,
  Sparkles,
} from 'lucide-react';
import { ExternalLink, Panel, SectionHeading } from '../components/ui';
import { github, linkedin } from '../data';

export function AboutSection() {
  return (
    <section id="about">
      <SectionHeading title="Beyond the keyboard" />
      <div className="about-grid">
        <Panel className="about-main">
          <h3>Always learning. Always making.</h3>
          <p>
            I’m a Nebraska-based engineer who enjoys solving problems, finding
            practical ways to simplify complexity, and figuring out how things
            work. I’m at my best when I can stay close to the code and
            collaborate with people who care about building thoughtful software.
          </p>
          <p>
            Away from work, I play guitar, bass, and drums, make music, enjoy
            game development, and tinker with new technology. Creative work and
            technical work both scratch the same itch: making something that
            didn’t exist before.
          </p>
          <div className="interest-list">
            <span>
              <Guitar size={18} /> Music &amp; instruments
            </span>
            <span>
              <Gamepad2 size={18} /> Game development
            </span>
            <span>
              <Cpu size={18} /> Electronics &amp; tinkering
            </span>
          </div>
        </Panel>
        <Panel className="contact-panel">
          <div className="contact-icon">
            <Sparkles size={28} />
          </div>
          <h3>Let's build something better.</h3>
          <p>
            I’m interested in senior and staff-level, hands-on engineering
            roles, particularly modernization, architecture, developer tooling,
            and delivery.
          </p>
          <ExternalLink className="primary" url={linkedin}>
            <Linkedin size={19} /> Connect on LinkedIn
          </ExternalLink>
          <ExternalLink url={github}>
            <Github size={19} /> View GitHub profile
          </ExternalLink>
        </Panel>
      </div>
    </section>
  );
}
