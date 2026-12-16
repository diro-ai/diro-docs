import { themes as prismThemes } from 'prism-react-renderer';
import { sidebarItemsGenerator } from './sidebarGroups';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Hướng dẫn Diro',
  tagline: 'Hướng dẫn sử dụng Diro cho chủ shop',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://docs.diro.ai',
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'diro-ai', // Usually your GitHub org/user name.
  projectName: 'diro-docs', // Usually your repo name.
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi'],
  },

  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,500;0,600;0,700;0,800;1,800&family=Inter:wght@400;500;600&display=swap',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          sidebarItemsGenerator,
        },
        // Chưa dùng blog — bật lại khi có bài thật để đăng.
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    './plugins/search-index.js',
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Đường dẫn của bộ tài liệu cũ (trước bản viết lại theo web 1.11.2 · backend 1.94.1)
        // đã được chia sẻ ra ngoài, giữ cho chúng không 404.
        redirects: [
          { from: '/docs/huong-dan', to: '/docs/bat-dau' },
          { from: '/docs/huong-dan/chat-thu', to: '/docs/ai-agent/chat-thu' },
          { from: '/docs/huong-dan/gop-trang', to: '/docs/tin-nhan/gop-chat' },
          { from: '/docs/huong-dan/keo-tuong-tac', to: '/docs/ai-agent/tin-nhan-tu-dong' },
          { from: '/docs/huong-dan/kich-hoat', to: '/docs/bat-dau/kich-hoat-ai' },
          { from: '/docs/huong-dan/quan-ly-don-hang', to: '/docs/don-hang/danh-sach-don' },
          { from: '/docs/huong-dan/quan-ly-tin-nhan', to: '/docs/tin-nhan/man-hinh-hoi-thoai' },
          { from: '/docs/huong-dan/tao-san-pham', to: '/docs/san-pham-kho/tao-san-pham' },
          { from: '/docs/huong-dan/them-page', to: '/docs/bat-dau/them-trang' },
          { from: '/docs/huong-dan/thiet-lap', to: '/docs/bat-dau/kich-hoat-ai' },
          { from: '/docs/huong-dan/tinh-nang', to: '/docs/ai-agent/thiet-lap-chung' },
          { from: '/docs/main-features', to: '/docs/intro' },
          { from: '/docs/diro-prompt-instructions', to: '/docs/ai-agent/cach-viet-lenh' },
        ],
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    image: 'img/logo.svg',
    // Nội dung thanh trên, chân trang nằm ở src/theme/Navbar và src/theme/Footer.
    navbar: { items: [] },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
