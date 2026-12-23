import { ANSWERS } from './data';
import styles from './portfolio.module.css';

/** Native <details> with a shared name: one question open at a time, no client script. */
export function InterviewPanel() {
  return (
    <section className={styles.ask} aria-labelledby="interview-heading">
      <h2 id="interview-heading">Interview my agent</h2>
      <p className={styles.note}>
        It drafts an answer about me. A check compares it with my real record before it is sent.
        Scripted example, no AI runs here.
      </p>
      {ANSWERS.map(({ question, draft, passed, check, sent }, i) => (
        <details key={question} name="interview" open={i === 0}>
          <summary>{question}</summary>
          <dl className={styles.run}>
            <dt>Draft</dt>
            <dd className={passed ? undefined : styles.struck}>{draft}</dd>
            <dt>Check</dt>
            <dd className={passed ? styles.passed : styles.blocked}>{check}</dd>
            <dt>Sent</dt>
            <dd className={styles.sent}>{sent}</dd>
          </dl>
        </details>
      ))}
    </section>
  );
}
