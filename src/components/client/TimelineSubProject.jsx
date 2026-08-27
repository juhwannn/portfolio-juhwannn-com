'use client';

import { useState } from 'react';
import experienceStyles from '@/components/server/ExperienceSection/ExperienceSection.module.css';
import styles from '@/components/client/TimelineSubProject.module.css';

export default function TimelineSubProject({
  title,
  techs = [],
  items = [],
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={styles.subProject}>
      <button
        type="button"
        className={styles.subProjectHeader}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className={styles.subProjectTitle}>{title}</span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
          ⌄
        </span>
      </button>

      {open && (
        <div className={styles.subProjectBody}>
          <div className={experienceStyles.projectTech}>
            {techs.map((tech) => (
              <span key={tech} className={experienceStyles.techTag}>
                {tech}
              </span>
            ))}
          </div>
          <ul className={experienceStyles.timelineList}>
            {items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
