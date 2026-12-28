'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { comments } from '@/lib/content';

type Comment = (typeof comments)[number];
const src = (c: Comment) => `/comments/${c.image}.png`;
const alt = (c: Comment) => `تعليق ${c.name}: ${c.text}`;

/** Screenshots of the comments, moving right to left. A click opens one full size. */
export function CommentsMarquee() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Comment | null>(null);
  const [paused, setPaused] = useState(false);
  const show = (c: Comment) => { setSelected(c); dialog.current?.showModal(); };

  return <>
    <div className={`comments-marquee ${paused || selected ? 'is-paused' : ''}`}>
      <div className="comments-track">
        {/* The second copy makes the loop seamless and is hidden from assistive tech. */}
        {[false, true].map(copy => <ul key={String(copy)} aria-hidden={copy || undefined} className={copy ? 'is-copy' : undefined}>
          {comments.map(c => <li key={c.image}>
            <button type="button" tabIndex={copy ? -1 : undefined} aria-haspopup="dialog" onClick={() => show(c)}>
              <Image src={src(c)} alt={copy ? '' : alt(c)} width={c.width} height={c.height} sizes="360px" loading="eager" />
            </button>
          </li>)}
        </ul>)}
      </div>
    </div>
    <div className="comments-controls">
      <span>اضغط على أي تعليق لتكبيره</span>
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{paused ? 'تشغيل الحركة' : 'إيقاف الحركة'}</button>
    </div>
    <dialog ref={dialog} className="comment-dialog" aria-label={selected ? `تعليق ${selected.name}` : 'تعليق'} onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      {selected && <div className="comment-dialog-body">
        <button type="button" className="comment-close" aria-label="إغلاق" onClick={() => dialog.current?.close()}><X size={22} /></button>
        <Image src={src(selected)} alt={alt(selected)} width={selected.width} height={selected.height} unoptimized />
      </div>}
    </dialog>
  </>;
}
