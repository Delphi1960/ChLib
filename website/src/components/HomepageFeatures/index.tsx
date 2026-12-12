import type { ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import sidebars from '@site/sidebars';
import styles from './styles.module.css';

function countSidebarDocs(items: unknown[]): number {
  let total = 0;
  for (const item of items) {
    if (typeof item === 'string') {
      if (item !== 'intro') total += 1;
    } else if (
      typeof item === 'object' &&
      item !== null &&
      'items' in item &&
      Array.isArray((item as { items: unknown[] }).items)
    ) {
      total += countSidebarDocs((item as { items: unknown[] }).items);
    }
  }
  return total;
}

const COMPONENT_COUNT = Array.isArray(sidebars.tutorialSidebar)
  ? countSidebarDocs(sidebars.tutorialSidebar)
  : 0;

type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Без лишних зависимостей',
    icon: 'feather',
    description: (
      <>
        <code>ProgressBar</code>, <code>ActivityIndicator</code>, <code>LinearGradient</code>,{' '}
        <code>StackNavigation</code>, <code>BottomNavigation</code> и <code>BottomMenu</code>{' '}
        работают на чистых примитивах React Native без <code>react-native-svg</code> и лишних пакетов.
      </>
    ),
  },
  {
    title: 'Светлая и тёмная темы',
    icon: 'theme-light-dark',
    description: (
      <>
        Встроенный <code>ThemeProvider</code> и хук <code>useTheme()</code> автоматически адаптируют
        цвета всех {COMPONENT_COUNT} компонентов под системную или выбранную тему.
      </>
    ),
  },
  {
    title: 'Гибкая кастомизация',
    icon: 'palette-outline',
    description: (
      <>
        Поддержка текстур и PNG-рамок (<code>trackImage</code>, <code>fillImage</code>,{' '}
        <code>overlayColor</code>), реестра иконок и переопределения любых стилей.
      </>
    ),
  },
];

function Feature({ title, icon, description }: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{ marginBottom: 16 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            color: 'var(--ifm-color-primary)',
            background: 'rgba(201, 42, 84, 0.1)',
          }}
        >
          <i className={`mdi mdi-${icon}`} aria-hidden="true" />
        </div>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
