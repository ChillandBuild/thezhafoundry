import Image from 'next/image';
import Link from 'next/link';
import { MORE_PROJECTS, PROJECTS, type Project } from './data';
import { DamageDrawing, FieldPassDrawing, ThermogramDrawing, WordErrorChart } from './Drawings';
import styles from './portfolio.module.css';

function ProjectCard({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <article className={styles.project}>
      {children}
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      {project.mine && (
        <p className={styles.mine}>
          <b>My part:</b> {project.mine}
        </p>
      )}
      <p className={styles.tools}>{project.tools}</p>
      <div className={styles.links}>
        {project.links.map(({ label, href }) => (
          <a key={href} href={href} aria-label={`${project.name}: ${label}`}>
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}

function Screen({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      className={styles.picture}
      src={src}
      alt={alt}
      width={1240}
      height={930}
      sizes="(max-width: 620px) 100vw, 560px"
    />
  );
}

export function Work() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      <div className={styles.lead}>
        <ProjectCard project={PROJECTS.anril}>
          <Screen src="/portfolio/anril.jpg" alt="Example chat from the Anril AI site: an agent answers a customer in Tanglish on WhatsApp" />
        </ProjectCard>
        <ProjectCard project={PROJECTS.docket}>
          <Screen src="/portfolio/docket.jpg" alt="Docket refusing one stablecoin and approving another" />
        </ProjectCard>
      </div>
      <div className={styles.four} data-swipe-row>
        <ProjectCard project={PROJECTS.asr}><WordErrorChart /></ProjectCard>
        <ProjectCard project={PROJECTS.fieldpass}><FieldPassDrawing /></ProjectCard>
        <ProjectCard project={PROJECTS.damage}><DamageDrawing /></ProjectCard>
        <ProjectCard project={PROJECTS.thermogram}><ThermogramDrawing /></ProjectCard>
      </div>
      <p className={styles.caption}>
        The Anril AI and Docket pictures come from their own sites. FieldPass, Damage AI and Thermogram are drawings.
      </p>
      <details className={styles.more}>
        <summary>Show {MORE_PROJECTS.length} more projects</summary>
        <ul>
          {MORE_PROJECTS.map(({ name, text, href }) => (
            <li key={name}>
              <Link href={href}>{name}</Link>
              <br />
              {text}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
