import React, { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Icon } from '@site/src/components/icons';
import { openSearch } from '@site/src/components/search';
import styles from './index.module.css';

const D = '/docs';
const STEPS = [
  ['Đăng nhập', `${D}/bat-dau/dang-nhap`, 'Dùng tài khoản Facebook đang quản lý Fanpage.'],
  ['Thêm trang', `${D}/bat-dau/them-trang`, 'Chọn Fanpage muốn để Diro trực.'],
  ['Tạo sản phẩm', `${D}/san-pham-kho/tao-san-pham`, 'Nhập giá, size, màu để AI tư vấn đúng.'],
  ['Kích hoạt AI', `${D}/bat-dau/kich-hoat-ai`, 'Chat thử vài câu, rồi bật cho khách thật.'],
];

type Topic = { name: string; to: string; links: [string, string][] };
const GROUPS: { name: string; note: string; topics: Topic[] }[] = [
  {
    name: 'AI Agent',
    note: 'Dạy AI trả lời và chốt đơn theo ý shop',
    topics: [
      { name: 'Chat Agent', to: `${D}/ai-agent`, links: [['Mệnh lệnh cho AI', 'menh-lenh'], ['Tin nhắn tự động', 'tin-nhan-tu-dong'], ['Chat thử', 'chat-thu']] },
      { name: 'Post Agent', to: `${D}/post-agent/gioi-thieu`, links: [['AI tự đăng bài', '']] },
    ],
  },
  {
    name: 'Bán hàng',
    note: 'Từ tin nhắn đầu tiên tới lúc giao hàng',
    topics: [
      { name: 'Tin nhắn & bình luận', to: `${D}/tin-nhan`, links: [['Trả lời nhanh', 'tra-loi-nhanh'], ['Gộp chat nhiều trang', 'gop-chat']] },
      { name: 'Đơn hàng', to: `${D}/don-hang`, links: [['Tạo đơn thủ công', 'tao-don'], ['AI duyệt đơn', 'duyet-don-ai']] },
      { name: 'Sản phẩm & kho', to: `${D}/san-pham-kho`, links: [['Tạo sản phẩm', 'tao-san-pham'], ['Thêm size, màu', 'bien-the'], ['Nhập từ Excel', 'nhap-excel']] },
      { name: 'Vận chuyển', to: `${D}/van-chuyen`, links: [['Kết nối hãng vận chuyển', 'ket-noi-don-vi-van-chuyen'], ['Gửi đơn sang hãng', 'gui-don-sang-dvvc']] },
      { name: 'In đơn & nhãn', to: `${D}/in-don`, links: [['In tem vận đơn', 'in-tem-van-don'], ['In nhãn sản phẩm', 'nhan-san-pham']] },
      { name: 'Hoá đơn điện tử', to: `${D}/hoa-don-dien-tu`, links: [['Xuất hoá đơn cho đơn hàng', 'xuat-hoa-don-cho-don']] },
    ],
  },
  {
    name: 'Quản lý & kết nối',
    note: 'Nhân viên, chi phí và các kênh khác',
    topics: [
      { name: 'Shop & nhân viên', to: `${D}/shop-nhan-vien`, links: [['Phân quyền nhân viên', 'phan-quyen-nhan-vien'], ['Tài khoản Master', 'tai-khoan-master']] },
      { name: 'Tài khoản & ví', to: `${D}/tai-khoan-vi`, links: [['Nạp tiền', 'nap-tien'], ['Bảng giá', 'bang-gia']] },
      { name: 'Tích hợp', to: `${D}/tich-hop`, links: [['KiotViet', 'kiotviet'], ['TikTok Shop', 'tiktok-shop']] },
      { name: 'Landing page', to: `${D}/landing-page/api`, links: [['Gửi đơn từ web của bạn', '']] },
      { name: 'Tiện ích', to: `${D}/tien-ich/diro-printer`, links: [['Diro Printer', '']] },
    ],
  },
];

const VIDEOS = [
  ['p--EtSumjg4', 'Kích hoạt AI trả lời khách', '0:52', `${D}/bat-dau/kich-hoat-ai`],
  ['8F2wV-n6oBE', 'Tạo sản phẩm', '1:02', `${D}/san-pham-kho/tao-san-pham`],
  ['cCtjo_K2KfE', 'Tạo đơn thủ công', '0:54', `${D}/don-hang/tao-don`],
  ['0s04GM4cEJU', 'Gửi đơn sang hãng vận chuyển', '0:52', `${D}/van-chuyen/gui-don-sang-dvvc`],
];

function Chat(): ReactNode {
  return (
    <div className={styles.chat} role="img" aria-label="Ví dụ: khách hỏi áo lúc 2 giờ sáng, Diro tư vấn rồi tạo đơn">
      <div className={styles.chatHead}>
        <b>Ngọc Lan</b>
        <span>02:14</span>
      </div>
      <p>Áo thun size M còn không shop?</p>
      <p className={styles.me}>Dạ còn ạ. Áo thun cotton 159.000đ, chị lấy màu trắng hay be ạ?</p>
      <p>Trắng nha, ship về Cần Thơ</p>
      <p className={styles.me}>Dạ em lên đơn cho chị rồi ạ.</p>
      <div className={styles.order}>
        <Icon name="check" />
        <span>
          <b>Đã tạo đơn</b>, 1 áo thun trắng size M
        </span>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="Hướng dẫn sử dụng" description="Hướng dẫn dùng Diro cho chủ shop: bật AI trực page, quản lý tin nhắn, đơn hàng, sản phẩm và vận chuyển.">
      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.heroText}>
              <h1>Bạn cần làm gì trên Diro?</h1>
              <p>Gõ việc bạn muốn làm, hoặc chọn một mục bên dưới. Bài viết có ảnh chụp từng bước và video ngắn.</p>
              <button type="button" className={styles.search} onClick={() => openSearch()}>
                <Icon name="search" size={22} />
                Ví dụ: in tem, nạp tiền
              </button>
              <div className={styles.popular}>
                <span>Hay tìm:</span>
                {['AI không trả lời', 'Gửi đơn SPX', 'Phân quyền'].map((q) => (
                  <button type="button" key={q} onClick={() => openSearch(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <Chat />
          </div>
        </section>

        <section className={styles.start}>
          <div className={styles.wrap}>
            <h2>Mới dùng Diro? Làm theo 4 bước này</h2>
            <ol>
              {STEPS.map(([name, to, note]) => (
                <li key={to}>
                  <Link to={to}>{name}</Link>
                  <p>{note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.topics}>
          <div className={styles.wrap}>
            <h2>Tìm theo việc cần làm</h2>
            {GROUPS.map((g) => (
              <div key={g.name} className={styles.group}>
                <div>
                  <h3>{g.name}</h3>
                  <p>{g.note}</p>
                </div>
                <div className={styles.grid}>
                  {g.topics.map((t) => (
                    <div key={t.name}>
                      <Link to={t.to} className={styles.topic}>
                        {t.name}
                        <Icon name="right" size={18} />
                      </Link>
                      {t.links.map(([label, slug]) => (
                        <Link key={label} to={slug ? `${t.to}/${slug}` : t.to} className={styles.sub}>
                          {label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.videos}>
          <div className={styles.wrap}>
            <div className={styles.videosHead}>
              <h2>Xem video 1 phút</h2>
              <a href="https://www.youtube.com/channel/UClOmP0mPz4LD-XSrIxkwUUA">Xem tất cả trên YouTube</a>
            </div>
            <div className={styles.videoGrid}>
              {VIDEOS.map(([id, name, time, to]) => (
                <Link key={id} to={to}>
                  <span className={styles.thumb}>
                    <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" />
                    <span>{time}</span>
                  </span>
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.help}>
          <div className={styles.wrap}>
            <div>
              <h2>Chưa tìm thấy câu trả lời?</h2>
              <p>Nhắn Zalo 0333 263 400, đội Diro hướng dẫn bạn từng bước.</p>
            </div>
            <a href="https://zalo.me/0333263400">
              <Icon name="chat" />
              Nhắn Zalo
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
