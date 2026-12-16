import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { DiroMark } from '@site/src/components/icons';

export default function NavbarLogo(): ReactNode {
  return (
    <Link to="/" className="brand" aria-label="Diro, trang chủ hướng dẫn">
      <DiroMark />
      <span className="brand__name">Diro</span>
      <span className="brand__section">Hướng dẫn</span>
    </Link>
  );
}
