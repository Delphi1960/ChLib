import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Диалоги',
      collapsed: true,
      items: ['modal-dialog', 'info-modal', 'radio-dialog', 'checkbox-dialog'],
    },
    {
      type: 'category',
      label: 'Кнопки',
      collapsed: true,
      items: ['button', 'button-group', 'button-switch', 'image-button'],
    },
    {
      type: 'category',
      label: 'Меню',
      collapsed: true,
      items: ['menu', 'bottom-menu'],
    },
    {
      type: 'category',
      label: 'Навигация',
      collapsed: true,
      items: ['stack-navigation', 'bottom-navigation', 'bottom-bar', 'tabs'],
    },
    'activity-indicator',
    'badge',
    'card',
    'checkbox',
    'divider',
    'icon',
    'image-background',
    'image-zoom-viewer',
    'input',
    'linear-gradient',
    'list',
    'progress-bar',
    'radio-button',
    'slider',
    'text-stroke',
  ],
};

export default sidebars;
