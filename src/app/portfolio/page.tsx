import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, EXPERIENCE, GITHUB, LINKEDIN, PAPERS, SKILLS, type Entry } from '../../components/portfolio/data';
import { Hills } from '../../components/portfolio/Hills';
import { InterviewPanel } from '../../components/portfolio/InterviewPanel';
import { Work } from '../../components/portfolio/Work';
import styles from '../../components/portfolio/portfolio.module.css';

export const metadata: Metadata = {
  title: 'Prem Kannan: AI agents and the tests that keep them honest',
  description:
    'Portfolio of Prem Kannan, AI Engineer Intern at Bloom Matrix and data science student in Coimbatore. Open to remote data science, ML and AI internships.',
};

function Entries({ entries }: { entries: Entry[] }) {
  return entries.map(({ label, title, text }) => (
    <div className={styles.row} key={title}>
      <p className={styles.label}>{label}</p>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </div>
  ));
}

export default function PortfolioPage() {
  return (
    <div className={styles.page}>
      <main>
        <div className={styles.sky}>
          <div className={styles.sun} />
          <Hills className={styles.hills} />
          <div className={styles.wrap}>
            <nav className={styles.nav} aria-label="Portfolio">
              <a href="#work">Work</a>
              <a href="#papers">Papers</a>
              <a href="#experience">Experience</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <Link href="/">The Zha Foundry</Link>
            </nav>
            <header className={styles.hero}>
              <div>
                <p className={styles.name}>Prem Kannan</p>
                <h1>I build AI agents, and the tests that keep them honest</h1>
                <p className={styles.intro}>
                  AI Engineer Intern at Bloom Matrix. Integrated MSc Data Science at Amrita,
                  Coimbatore. Open to remote data science / ML / AI internships.
                </p>
                <div className={styles.actions}>
                  <a className={styles.button} href={`mailto:${EMAIL}`}>Email me</a>
                  <a href={GITHUB}>GitHub</a>
                  <a href={LINKEDIN}>LinkedIn</a>
                </div>
              </div>
              <InterviewPanel />
            </header>
          </div>
        </div>

        <div className={styles.wrap}>
          <Work />
          <div className={`${styles.section} ${styles.record}`}>
            <section id="experience" aria-labelledby="experience-heading">
              <h2 id="experience-heading">Experience and education</h2>
              <Entries entries={EXPERIENCE} />
            </section>
            <div>
              <section id="papers" aria-labelledby="papers-heading">
                <h2 id="papers-heading">Papers</h2>
                <Entries entries={PAPERS} />
              </section>
              <section className={styles.skills} aria-labelledby="skills-heading">
                <h2 id="skills-heading">Skills</h2>
                <dl>
                  {SKILLS.map(([group, items]) => (
                    <div key={group}>
                      <dt>{group}</dt>
                      <dd>{items}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </div>

        <section className={styles.about} id="about" aria-labelledby="about-heading">
          <div className={`${styles.wrap} ${styles.aboutGrid}`}>
            <Image src="/founder.jpg" alt="Prem Kannan" width={512} height={512} sizes="300px" />
            <div className={styles.aboutText}>
              <h2 id="about-heading">About</h2>
              <p>
                I study data science at Amrita in Coimbatore and build AI products in Python. Most of
                my time goes into agents: giving them memory, then writing the tests that catch bad
                replies before a customer sees them.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.end} id="contact">
        <div className={styles.wrap}>
          <h2>Ask me the questions my agent can&apos;t answer</h2>
          <p>I am open to remote data science / ML / AI internships.</p>
          <div className={styles.actions}>
            <a className={`${styles.button} ${styles.buttonPale}`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={GITHUB}>GitHub</a>
            <a href={LINKEDIN}>LinkedIn</a>
          </div>
          <div className={styles.foot}>
            <span>Prem Kannan, Coimbatore, India</span>
            <Link href="/">The Zha Foundry</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
