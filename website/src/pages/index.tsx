import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import chlibPkg from 'cherrylib-react-native/package.json';
import sidebars from '@site/sidebars';

import styles from './index.module.css';

const COMPONENT_COUNT = Array.isArray(sidebars.tutorialSidebar)
  ? sidebars.tutorialSidebar.filter((item) => item !== 'intro').length
  : 0;

function pluralComponents(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} готовый компонент`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} готовых компонента`;
  }
  return `${count} готовых компонентов`;
}

const QUICK_LINKS = [
  { name: 'Button', desc: '5 режимов, иконки и loading', to: '/docs/button', icon: 'gesture-tap-button' },
  { name: 'ProgressBar', desc: 'Линейный, круговой и слои', to: '/docs/progress-bar', icon: 'progress-check' },
  { name: 'Slider', desc: 'Шкала, шаг и текстуры', to: '/docs/slider', icon: 'tune-variant' },
  { name: 'Input', desc: 'Лейбл, ошибки и иконки', to: '/docs/input', icon: 'form-textbox' },
  { name: 'Tabs', desc: 'Вкладки и свайп-страницы', to: '/docs/tabs', icon: 'tab' },
  { name: 'ModalDialog', desc: 'Диалоги с 1–3 кнопками', to: '/docs/modal-dialog', icon: 'card-text-outline' },
];

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const logoUrl = useBaseUrl('/img/CherryLib.png');
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img src={logoUrl} alt="CherryLib Logo" className={styles.heroLogo} />
        <div className={styles.badge}>
          <i className="mdi mdi-fruit-cherries" aria-hidden="true" />
          <span>v{chlibPkg.version} · {pluralComponents(COMPONENT_COUNT)} · React Native</span>
        </div>
        <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>{siteConfig.tagline}</p>

        <div className={styles.installBox}>
          <code>npm install cherrylib-react-native</code>
        </div>

        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Начать работу
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/progress-bar">
            Смотреть компоненты
          </Link>
        </div>
      </div>
    </header>
  );
}

function ComponentsShowcase() {
  return (
    <section className={styles.showcase}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Популярные компоненты
        </Heading>
        <div className={styles.grid}>
          {QUICK_LINKS.map((item) => (
            <Link key={item.name} to={item.to} className={styles.card}>
              <div className={styles.cardIcon}>
                <i className={`mdi mdi-${item.icon}`} aria-hidden="true" />
              </div>
              <div>
                <div className={styles.cardTitle}>{item.name}</div>
                <div className={styles.cardDesc}>{item.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Библиотека UI-компонентов для React Native со светлой и тёмной темой и минимумом зависимостей."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <ComponentsShowcase />
      </main>
    </Layout>
  );
}
