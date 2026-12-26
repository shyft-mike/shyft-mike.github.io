import { Panel, SectionHeading, Tags } from '../components/ui';
import { portfolioIcons, skills } from '../data';

export function SkillsSection() {
  return (
    <section id="skills">
      <SectionHeading
        title="My toolbox"
        description="Tools, patterns, and practices I use to make software better."
      />
      <div className="skills-grid">
        {skills.map((group) => {
          const Icon = portfolioIcons[group.icon];
          return (
            <Panel className="skill-panel" key={group.name}>
              <span className="skill-icon">
                <Icon size={22} />
              </span>
              <h3>{group.name}</h3>
              <p>{group.description}</p>
              <Tags items={group.items} />
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
