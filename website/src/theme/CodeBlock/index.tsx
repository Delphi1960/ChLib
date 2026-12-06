import React, { useState, type ReactNode } from 'react';
import CodeBlock from '@theme-original/CodeBlock';
import type CodeBlockType from '@theme/CodeBlock';
import type { WrapperProps } from '@docusaurus/types';
import styles from './styles.module.css';

type Props = WrapperProps<typeof CodeBlockType>;

const COLLAPSIBLE_LANGS = new Set(['tsx', 'jsx', 'ts', 'typescript', 'js', 'javascript']);

function getLineCount(children: ReactNode): number {
  if (typeof children !== 'string') return 0;
  return children.trimEnd().split('\n').length;
}

function getLang(className?: string): string {
  if (!className) return '';
  const match = className.match(/language-([\w-]+)/);
  return match ? match[1].toLowerCase() : '';
}

function pluralLines(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} строка`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} строки`;
  return `${count} строк`;
}

export default function CodeBlockWrapper(props: Props): ReactNode {
  const lineCount = getLineCount(props.children);
  const lang = getLang(props.className);
  const metastring = props.metastring ?? '';

  const forceExpanded = /\bexpanded\b/.test(metastring);
  const forceCollapsible = /\bcollapsible\b/.test(metastring);

  const shouldCollapse =
    forceCollapsible || (!forceExpanded && COLLAPSIBLE_LANGS.has(lang) && lineCount >= 4);

  const [isOpen, setIsOpen] = useState(false);

  if (!shouldCollapse) {
    return <CodeBlock {...props} />;
  }

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.toggleButton}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className={styles.toggleLeft}>
          <i className="mdi mdi-code-tags" aria-hidden="true" />
          <span>{isOpen ? 'Скрыть код' : 'Показать код'}</span>
          {lineCount > 0 && <span className={styles.meta}>{pluralLines(lineCount)}</span>}
        </span>
        <i
          className={`mdi ${isOpen ? 'mdi-chevron-up' : 'mdi-chevron-down'}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className={styles.codeContainer}>
          <CodeBlock {...props} />
        </div>
      )}
    </div>
  );
}
