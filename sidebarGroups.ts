import type { Options } from '@docusaurus/plugin-content-docs';

type Generator = NonNullable<Options['sidebarItemsGenerator']>;
type Items = Awaited<ReturnType<Generator>>;

// Nhóm -> các thư mục trong docs/. Thêm thư mục mới thì khai báo ở đây, không thì build báo lỗi.
const GROUPS: [label: string, dirs: string[]][] = [
  ['Bắt đầu', ['intro', 'bat-dau']],
  ['AI Agent', ['ai-agent', 'post-agent']],
  ['Bán hàng', ['tin-nhan', 'don-hang', 'san-pham-kho', 'van-chuyen', 'in-don', 'hoa-don-dien-tu']],
  ['Quản lý & kết nối', ['shop-nhan-vien', 'tai-khoan-vi', 'tich-hop', 'landing-page', 'tien-ich']],
];
// Có link ở chân trang, không cần nằm trong menu.
const HIDDEN = ['phien-ban-tai-lieu'];

function dirOf(item: Items[number]): string {
  if (item.type === 'doc') return item.id.split('/')[0];
  if (item.type === 'category') {
    if (item.link?.type === 'doc') return item.link.id.split('/')[0];
    return dirOf(item.items[0] as Items[number]);
  }
  return '';
}

export const sidebarItemsGenerator: Generator = async ({ defaultSidebarItemsGenerator, ...args }) => {
  const byDir = new Map((await defaultSidebarItemsGenerator(args)).map((item) => [dirOf(item), item]));
  const known = [...GROUPS.flatMap(([, dirs]) => dirs), ...HIDDEN];
  const missing = [...byDir.keys()].filter((d) => !known.includes(d));
  if (missing.length) throw new Error(`Chưa xếp nhóm menu cho: ${missing.join(', ')} (sửa sidebarGroups.ts)`);
  return GROUPS.map(([label, dirs]) => ({
    type: 'category' as const,
    label,
    collapsible: false,
    collapsed: false,
    className: 'menu-group',
    items: dirs.flatMap((d) => byDir.get(d) ?? []),
  }));
};
