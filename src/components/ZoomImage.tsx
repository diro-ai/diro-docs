import React, { useState, type ComponentProps, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** Ảnh trong bài: bấm để phóng to, bấm lần nữa hoặc Esc để đóng. */
export default function ZoomImage(props: ComponentProps<'img'>): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="zoom" aria-label={`Phóng to ảnh: ${props.alt ?? ''}`} onClick={() => setOpen(true)}>
        <img decoding="async" loading="lazy" {...props} />
      </button>
      {/* Đưa ra body vì Markdown đặt ảnh trong <p>, mà <dialog> không được nằm trong <p>. */}
      {open &&
        createPortal(
          <dialog ref={(el) => el && !el.open && el.showModal()} className="zoom-dialog" aria-label={props.alt} onClick={() => setOpen(false)} onClose={() => setOpen(false)}>
            <span className="zoom-dialog__scroll">
              <img src={props.src} alt={props.alt} />
            </span>
            <button type="button" className="zoom-dialog__close">
              Đóng
            </button>
          </dialog>,
          document.body,
        )}
    </>
  );
}
