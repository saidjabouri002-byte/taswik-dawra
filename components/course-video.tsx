'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Film, VolumeX } from 'lucide-react';
import { courseVideo } from '@/lib/course-video';

const label = 'الفيديو التعريفي بدورة التسويق من الفهم إلى التطبيق';

export function CourseVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [silent, setSilent] = useState(true);

  // Autoplay muted. If the browser refuses (e.g. low-power mode), the cover stays as a play button.
  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  const playWithSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = false;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  return (
    <figure className="vsl" aria-label={label}>
      <div className="vsl-frame">
        <video
          ref={video}
          src={courseVideo.src}
          muted
          playsInline
          preload="auto"
          controls={started}
          aria-label={label}
          onPlaying={() => setStarted(true)}
          onVolumeChange={e => setSilent(e.currentTarget.muted)}
        >
          {courseVideo.captions && <track kind="captions" src={courseVideo.captions} srcLang="ar" label="العربية" default />}
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
        {started ? (
          silent && <button type="button" className="vsl-sound" onClick={playWithSound}><VolumeX size={20} aria-hidden="true" />شغّل الصوت</button>
        ) : (
          <div className="vsl-placeholder">
            <div className="vsl-topline"><span><Film size={14} />التسويق من الفهم إلى التطبيق</span></div>
            <div className="vsl-orbit" aria-hidden="true" />
            <div className="vsl-portrait" aria-hidden="true"><Image src="/omar-cutout.png" alt="" fill sizes="(max-width: 600px) 45vw, 340px" priority /></div>
            <span className="vsl-play" aria-hidden="true"><Play size={30} fill="currentColor" strokeWidth={1} /></span>
            <div className="vsl-cover-copy">
              <h2>قرارات أوضح.<br />تسويق أبسط.</h2>
              <p>مع عمر العسبلي</p>
            </div>
            <div className="vsl-bottomline"><span>شاهد الفيديو التعريفي</span><span className="vsl-line" aria-hidden="true" /></div>
            <button type="button" className="vsl-start" aria-label={`تشغيل ${label}`} onClick={playWithSound} />
          </div>
        )}
      </div>
    </figure>
  );
}
