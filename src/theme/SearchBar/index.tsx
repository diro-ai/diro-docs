import React, { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useHistory } from '@docusaurus/router';
import Link from '@docusaurus/Link';
import { Icon } from '@site/src/components/icons';
import { mark, onOpenSearch, openSearch, search, type Entry } from '@site/src/components/search';

const Marked = ({ text, query }: { text: string; query: string }) => (
  <>{mark(text, query).map((p, i) => (p.hit ? <mark key={i}>{p.s}</mark> : p.s))}</>
);

export default function SearchBar(): ReactNode {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const history = useHistory();
  const [index, setIndex] = useState<Entry[]>();
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const hits = useMemo(() => (index ? search(index, query) : []), [index, query]);

  useEffect(() => {
    const off = onOpenSearch((q) => {
      setQuery(q);
      setActive(0);
      setFailed(false);
      if (!dialog.current?.open) dialog.current?.showModal();
      input.current?.focus();
      // Chỉ mục chỉ tải khi người dùng mở ô tìm kiếm lần đầu.
      import('@generated/diro-search-index/default/search.json').then(
        (m) => setIndex(m.default as Entry[]),
        () => setFailed(true),
      );
    });
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      off();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const close = () => dialog.current?.close();

  const onKeyDown = (e: KeyboardEvent) => {
    // Bỏ qua Enter khi bộ gõ tiếng Việt đang ghép chữ.
    if (e.nativeEvent.isComposing || !hits.length) return;
    if (e.key === 'ArrowDown') setActive((active + 1) % hits.length);
    else if (e.key === 'ArrowUp') setActive((active - 1 + hits.length) % hits.length);
    else if (e.key === 'Enter') {
      history.push(hits[active].url);
      close();
    } else return;
    e.preventDefault();
  };

  return (
    <>
      <button type="button" className="search-btn" aria-label="Tìm trong hướng dẫn" onClick={() => openSearch()}>
        <Icon name="search" />
        <span>Tìm trong hướng dẫn</span>
      </button>
      <dialog ref={dialog} className="search" aria-label="Tìm trong hướng dẫn" onClick={(e) => e.target === dialog.current && close()}>
        <div className="search__box">
          <div className="search__field">
            <Icon name="search" size={22} />
            <input
              ref={input}
              type="search"
              aria-label="Từ khoá"
              placeholder="Ví dụ: in tem, nạp tiền"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
            />
            <button type="button" aria-label="Đóng tìm kiếm" onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <div className="search__hits" aria-live="polite">
            {hits.map((h, i) => (
              <Link key={h.url} to={h.url} className={i === active ? 'search__hit search__hit--on' : 'search__hit'} onMouseMove={() => setActive(i)} onClick={close}>
                <span className="search__title">
                  <span>
                    <Marked text={h.title} query={query} />
                  </span>
                  {h.heading && (
                    <small>
                      <Marked text={h.heading} query={query} />
                    </small>
                  )}
                </span>
                <span className="search__text">
                  <Marked text={h.snippet} query={query} />
                </span>
              </Link>
            ))}
            {failed && <p>Chưa tải được dữ liệu tìm kiếm. Bạn tải lại trang rồi thử lại.</p>}
            {!failed && !query.trim() && <p>Gõ việc bạn muốn làm. Không cần gõ dấu.</p>}
            {index && query.trim() && !hits.length && <p>Không có bài nào khớp với "{query.trim()}". Bạn thử từ ngắn hơn.</p>}
          </div>
          <p className="search__foot">
            Không thấy bài cần tìm? <a href="https://zalo.me/0333263400">Nhắn Zalo cho đội Diro</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
