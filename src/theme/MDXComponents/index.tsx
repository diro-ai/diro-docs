import React, { type ComponentProps } from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Video from '@site/src/components/Video';
import ZoomImage from '@site/src/components/ZoomImage';

export default {
  ...MDXComponents,
  img: ZoomImage,
  table: (props: ComponentProps<'table'>) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
  Video,
};
