import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';

export default function Footer(): ReactNode {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} Công ty TNHH Diro</span>
      <nav aria-label="Cuối trang">
        <Link href="https://www.facebook.com/diro.ai.chatbot">Facebook</Link>
        <Link href="mailto:cskh@diro.ai">cskh@diro.ai</Link>
        <Link href="https://diro.ai/terms-of-use">Điều khoản sử dụng</Link>
        <Link href="https://diro.ai/privacy-policy">Chính sách bảo mật</Link>
        <Link to="/docs/phien-ban-tai-lieu">Phiên bản tài liệu</Link>
      </nav>
    </footer>
  );
}
