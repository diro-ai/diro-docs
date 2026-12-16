import React, { type ReactNode } from 'react';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import TOC from '@theme/TOC';

export default function DocItemTOCDesktop(): ReactNode {
  const { toc, frontMatter } = useDoc();
  return (
    <div className="toc-col">
      <p className="toc-col__title">Trên trang này</p>
      <TOC
        toc={toc}
        minHeadingLevel={frontMatter.toc_min_heading_level}
        maxHeadingLevel={frontMatter.toc_max_heading_level}
        className={ThemeClassNames.docs.docTocDesktop}
      />
      <p className="toc-col__title">Cần hỗ trợ?</p>
      <a className="toc-col__help" href="https://zalo.me/0333263400">
        Zalo 0333 263 400
      </a>
    </div>
  );
}
