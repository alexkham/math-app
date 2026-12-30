
import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import styles from './IntroSection.module.css';

const IntroSection = ({
  id,
  content,
  title,
  backgroundColor = '#ffffff',
  textColor = '#000000'
}) => {
  return (
    <section 
      id={id}
      className={styles.container}
      style={{
        backgroundColor,
        color: textColor
      }}
    >
      <div className={styles.content}>
        {/* h2, not h1: the page's own title is the only h1 (2026-12-30).
            The inline style repeats what the h1 got from the browser and from
            globals.css (h1 font), so the look is unchanged. */}
        {title && (
          <h2 className={styles.title} style={{ marginTop: '0.67em', fontFamily: 'var(--font-roboto-mono)' }}>
            {processContent(title)}
          </h2>
        )}
        {processContent(content)}
      </div>
    </section>
  );
};

export default IntroSection;