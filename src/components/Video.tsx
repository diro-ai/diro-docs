import React, { useState, type ReactNode } from 'react';

type Props = { id: string; title: string; time?: string };

/** Thẻ video gọn trong bài. Bấm mới tải trình phát YouTube, nên trang mở nhanh và chữ không bị đẩy xuống. */
export default function Video({ id, title, time }: Props): ReactNode {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        className="video-player"
        src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="video-card" onClick={() => setPlaying(true)}>
      <span className="video-card__thumb">
        <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" />
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="22" fill="#fff" />
          <path d="M18 14.5v15l12-7.5z" fill="#071224" />
        </svg>
      </span>
      <span className="video-card__text">
        <b>{title}</b>
        <span>{time ? `Video ${time}, có phụ đề` : 'Xem video'}</span>
      </span>
    </button>
  );
}
