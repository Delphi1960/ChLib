import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Кнопки и переключатели',
      collapsed: false,
      items: ['button', 'button-group', 'button-switch', 'checkbox', 'radio-button'],
    },
    {
      type: 'category',
      label: 'Ввод и прогресс',
      collapsed: false,
      items: ['input', 'slider', 'progress-bar', 'activity-indicator'],
    },
    {
      type: 'category',
      label: 'Отображение и графика',
      collapsed: false,
      items: ['badge', 'divider', 'icon', 'text-stroke', 'linear-gradient', 'image-background'],
    },
    {
      type: 'category',
      label: 'Навигация, списки и окна',
      collapsed: false,
      items: ['tabs', 'list', 'menu', 'modal-dialog'],
    },
  ],
};

export default sidebars;
