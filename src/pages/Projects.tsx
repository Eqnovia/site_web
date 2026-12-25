import { Band, BandHead } from '../components/Band';
import { ProjectCard } from '../components/ProjectCard';
import { RevealTitle } from '../components/RevealTitle';
import { ButtonLink, Eyebrow, Figure } from '../components/ui';
import { media } from '../data/media';
import { projects } from '../data/projects';
import { useText } from '../locales';

export function Projects() {
  const { nav, realisations: text } = useText();
  return (
    <>
      <section className="page-hero is-plain">
        <div className="wrap">
          <Eyebrow>{text.eyebrow}</Eyebrow>
          <h1>{text.title}</h1>
          <p className="lead">{text.lead}</p>
        </div>
      </section>

      <Band>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <p className="note">{text.note}</p>
      </Band>

      <Band tone="surface">
        <BandHead {...text.others} />
        <div className="others">
          {text.others.list.map((caption, index) => (
            <Figure key={caption} src={media.otherProjects[index]} alt={caption} caption={caption} />
          ))}
        </div>
      </Band>

      <Band>
        <div className="next">
          <RevealTitle>{text.next}</RevealTitle>
          <ButtonLink href="#contact">{nav.start}</ButtonLink>
        </div>
      </Band>
    </>
  );
}
