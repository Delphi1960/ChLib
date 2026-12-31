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

function pluralComponents(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} готовый компонент`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} готовых компонента`;
  }
  return `${count} готовых компонентов`;
}

const ALL_COMPONENTS = [
  { name: 'ActivityIndicator', desc: 'Круговой индикатор загрузки Material', to: '/docs/activity-indicator', icon: 'loading' },
  { name: 'Badge', desc: 'Счётчики, метки и точки статуса', to: '/docs/badge', icon: 'numeric-5-circle-outline' },
  { name: 'BottomBar', desc: 'Нижняя панель вкладок с индикатором', to: '/docs/bottom-bar', icon: 'dock-bottom' },
  { name: 'BottomMenu', desc: 'Выдвижной Bottom Sheet и Action Sheet', to: '/docs/bottom-menu', icon: 'menu-up-outline' },
  { name: 'BottomNavigation', desc: 'Навигация с экранами и нижней панелью', to: '/docs/bottom-navigation', icon: 'navigation-variant-outline' },
  { name: 'Button', desc: '5 режимов, иконки, картинки и loading', to: '/docs/button', icon: 'gesture-tap-button' },
  { name: 'ButtonGroup', desc: 'Одиночный и множественный выбор', to: '/docs/button-group', icon: 'view-sequential-outline' },
  { name: 'ButtonSwitch', desc: 'Кнопка-переключатель на базе иконки', to: '/docs/button-switch', icon: 'toggle-switch-outline' },
  { name: 'Card', desc: 'Карточка с обложкой, шапкой, контентом и действиями', to: '/docs/card', icon: 'card-outline' },
  { name: 'CheckBox', desc: 'Флажок с кастомными иконками', to: '/docs/checkbox', icon: 'checkbox-marked-outline' },
  { name: 'CheckBoxDialog', desc: 'Диалог множественного выбора с «Выбрать все»', to: '/docs/checkbox-dialog', icon: 'checkbox-multiple-marked-outline' },
  { name: 'Divider', desc: 'Горизонтальный и вертикальный разделитель', to: '/docs/divider', icon: 'minus' },
  { name: 'Icon', desc: 'Векторные иконки и реестр семейств', to: '/docs/icon', icon: 'emoticon-outline' },
  { name: 'ImageBackground', desc: 'Фоновое изображение с вуалью overlayColor', to: '/docs/image-background', icon: 'image-outline' },
  { name: 'ImageButton', desc: 'Кнопка-картинка с двумя состояниями и подписью', to: '/docs/image-button', icon: 'image-check-outline' },
  { name: 'ImageZoomViewer', desc: 'Галерея с pinch-to-zoom и двойным тапом', to: '/docs/image-zoom-viewer', icon: 'magnify-plus-outline' },
  { name: 'InfoModal', desc: 'Информационное окно от якоря или точки нажатия', to: '/docs/info-modal', icon: 'information-outline' },
  { name: 'Input', desc: 'Поле ввода с лейблом, ошибкой и очисткой', to: '/docs/input', icon: 'form-textbox' },
  { name: 'LinearGradient', desc: 'Нативный линейный градиент без зависимостей', to: '/docs/linear-gradient', icon: 'gradient-horizontal' },
  { name: 'List', desc: 'Списки, строки и аккордеоны', to: '/docs/list', icon: 'format-list-bulleted' },
  { name: 'Menu', desc: 'Выпадающее меню с группами и якорем', to: '/docs/menu', icon: 'menu' },
  { name: 'ModalDialog', desc: 'Модальные окна с адаптивными кнопками', to: '/docs/modal-dialog', icon: 'card-text-outline' },
  { name: 'ProgressBar', desc: 'Линейный, круговой и многослойные текстуры', to: '/docs/progress-bar', icon: 'progress-check' },
  { name: 'RadioButton', desc: 'Анимированные радиокнопки и группы', to: '/docs/radio-button', icon: 'radiobox-marked' },
  { name: 'RadioDialog', desc: 'Диалог одиночного выбора с confirmOnSelect', to: '/docs/radio-dialog', icon: 'radiobox-marked' },
  { name: 'Slider', desc: 'Слайдер со шкалой, шагом и текстурами', to: '/docs/slider', icon: 'tune-variant' },
  { name: 'StackNavigation', desc: 'Стековая навигация с экранами и шапкой', to: '/docs/stack-navigation', icon: 'layers-outline' },
  { name: 'Tabs', desc: 'Вкладки и свайпаемые страницы TabView', to: '/docs/tabs', icon: 'tab' },
  { name: 'TextStroke', desc: 'Текст с контурной обводкой и тенью', to: '/docs/text-stroke', icon: 'format-text-variant' },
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
          Все компоненты ({COMPONENT_COUNT})
        </Heading>
        <div className={styles.grid}>
          {ALL_COMPONENTS.map((item) => (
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
