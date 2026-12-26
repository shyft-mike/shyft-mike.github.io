import {
  Cpu,
  ExternalLink as ExternalLinkIcon,
  Gamepad2,
  Github,
  Terminal,
} from 'lucide-react';
import { ExternalLink, Panel, SectionHeading, Tags } from '../components/ui';
import { github } from '../data';

export function LabSection() {
  return (
    <section id="lab">
      <SectionHeading
        title="The side-project lab"
        description="What I’m exploring beyond my day-to-day engineering work."
      />
      <div className="lab-grid">
        <Panel className="lab-card">
          <div className="lab-icon">
            <Gamepad2 size={29} />
          </div>
          <div>
            <div className="meta">Currently exploring</div>
            <h3>Godot &amp; open source</h3>
            <p>
              Learning more about engine internals and exploring opportunities
              to contribute to Godot and the wider game-development community.
            </p>
            <ExternalLink url="https://github.com/godotengine/godot">
              Explore Godot on GitHub <ExternalLinkIcon size={15} />
            </ExternalLink>
          </div>
        </Panel>
        <Panel className="lab-card">
          <div className="lab-icon">
            <Cpu size={29} />
          </div>
          <div>
            <div className="meta">Project concept</div>
            <h3>AI command center</h3>
            <p>
              Designing a personal workspace for organizing ideas, tracking
              tasks, and coordinating AI-assisted workflows.
            </p>
            <Tags items={['Agents', 'Automation', 'Cloud']} />
          </div>
        </Panel>
        <Panel className="lab-card">
          <div className="lab-icon">
            <Terminal size={29} />
          </div>
          <div>
            <div className="meta">Experiment</div>
            <h3>Embedded &amp; retro development</h3>
            <p>
              Exploring small interactive applications on constrained devices,
              including Flipper Zero, and experimenting with game-like
              interfaces.
            </p>
            <Tags items={['Embedded', 'Game design', 'UI']} />
          </div>
        </Panel>
      </div>
      <div className="lab-footer">
        <Github size={21} />
        <p>Follow my projects and experiments as they evolve.</p>
        <ExternalLink url={github}>
          Visit my GitHub <ExternalLinkIcon size={15} />
        </ExternalLink>
      </div>
    </section>
  );
}
