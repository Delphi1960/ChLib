import path from 'path';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'CherryLib',
  tagline: 'UI-компоненты для React Native без лишних зависимостей',
  favicon: 'img/CherryLib.png',

  future: {
    v4: true,
  },

  url: 'https://delphi1960.github.io',
  baseUrl: '/ChLib/',

  organizationName: 'Delphi1960',
  projectName: 'ChLib',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,

        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    function reactNativeWebPlugin() {
      return {
        name: 'react-native-web-plugin',
        configureWebpack() {
          return {
            resolve: {
              alias: {
                'react-native$': path.resolve(__dirname, 'node_modules/react-native-web'),
                'react': path.resolve(__dirname, 'node_modules/react'),
                'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
                '@react-native-vector-icons/material-design-icons': path.resolve(
                  __dirname,
                  'src/shims/MaterialDesignIcons.tsx'
                ),
                'cherrylib-react-native$': path.resolve(__dirname, '../dist/index.js'),
                'cherrylib-react-native/package.json$': path.resolve(__dirname, '../package.json'),
                [path.resolve(
                  __dirname,
                  '../dist/components/LinearGradient.js'
                )]: path.resolve(__dirname, 'src/shims/LinearGradient.tsx'),
                [path.resolve(
                  __dirname,
                  'node_modules/cherrylib-react-native/dist/components/LinearGradient.js'
                )]: path.resolve(__dirname, 'src/shims/LinearGradient.tsx'),
              },
              extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
            },
          };
        },
      };
    },
  ],
  themeConfig: {
    image: 'img/CherryLib.png',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'CherryLib',
      logo: {
        alt: 'CherryLib Logo',
        src: 'img/CherryLib.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Компоненты',
        },
        {
          href: 'https://github.com/Delphi1960/ChLib',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Документация',
          items: [
            {
              label: 'Введение',
              to: '/docs/intro',
            },
            {
              label: 'ProgressBar',
              to: '/docs/progress-bar',
            },
          ],
        },
        {
          title: 'Ссылки',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Delphi1960/ChLib',
            },
            {
              label: 'npm',
              href: 'https://www.npmjs.com/package/cherrylib-react-native',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} CherryLib. Сделано на Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
