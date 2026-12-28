/** Small drawings of each marketing problem. Conceptual only: no real figures. */
const labels = [
  'طريق يتفرع إلى ثلاثة خيارات تسويقية دون أولوية واضحة',
  'استراتيجية مقترحة وسؤال: هل تناسب مشروعي؟',
  'ميزانية تتوزع على أنشطة نتائجها غير معروفة',
  'أشخاص حول علامة استفهام، والعميل المناسب غير محدد',
  'فريق من ثلاثة أشخاص بمهام غير محددة',
];

export function ProblemVisual({ kind }: { kind: number }) {
  return (
    <svg className="problem-visual" viewBox="0 0 300 140" role="img" aria-label={labels[kind]}>
      {kind === 0 && <>
        <path d="M232 70H196Q180 70 180 54V44Q180 32 168 32H128M196 70H128M196 70Q180 70 180 86V96Q180 108 168 108H128" className="pv-dash" />
        <circle cx="246" cy="70" r="19" className="pv-gold" />
        <circle cx="246" cy="64" r="5" fill="#fff" /><path d="M236 80q10-14 20 0" className="pv-white-line" />
        {['إعلانات', 'محتوى', 'تطوير العرض'].map((t, i) => <g key={t}><rect x="32" y={17 + i * 38} width="96" height="30" rx="9" className="pv-card" /><text x="80" y={36 + i * 38}>{t}</text></g>)}
      </>}
      {kind === 1 && <>
        <rect x="150" y="18" width="104" height="104" rx="11" className="pv-card" />
        <text x="202" y="42" className="pv-strong">خطة مقترحة</text>
        <path d="M168 58h68M168 72h68M190 86h46" className="pv-soft-line" />
        <rect x="204" y="98" width="32" height="10" rx="5" className="pv-pale" />
        <path d="M58 48H142a10 10 0 0 1 10 10V82a10 10 0 0 1-10 10H78L66 102V92H58A10 10 0 0 1 48 82V58A10 10 0 0 1 58 48Z" className="pv-gold" />
        <text x="100" y="75" className="pv-on-gold">هل تناسبني؟</text>
      </>}
      {kind === 2 && <>
        {[0, 1, 2].map(i => <g key={i}><ellipse cx="236" cy={98 - i * 13} rx="27" ry="9" className="pv-coin-edge" /><ellipse cx="236" cy={94 - i * 13} rx="27" ry="9" className="pv-gold" /></g>)}
        <text x="236" y="126">الميزانية</text>
        <path d="M200 78H172" className="pv-dash" />
        {[44, 66, 34, 54].map((h, i) => <g key={i}><rect x={42 + i * 32} y={106 - h} width="22" height={h} rx="5" className="pv-ghost" /><text x={53 + i * 32} y={98 - h} className="pv-question">؟</text></g>)}
        <path d="M34 107H168" className="pv-soft-line" />
        <text x="101" y="126">النتائج</text>
      </>}
      {kind === 3 && <>
        <circle cx="150" cy="70" r="55" className="pv-pale" /><circle cx="150" cy="70" r="38" className="pv-card" /><circle cx="150" cy="70" r="20" className="pv-gold" />
        <text x="150" y="77" className="pv-on-gold pv-big">؟</text>
        {[[56, 34], [70, 104], [240, 30], [250, 96]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 5} r="5.5" className="pv-person" /><path d={`M${x - 10} ${y + 13}q10-19 20 0Z`} className="pv-person" /></g>)}
        <path d="M84 44 106 54M222 40 200 50M88 98 104 92M230 92 206 88" className="pv-dash" />
      </>}
      {kind === 4 && <>
        {[0, 1, 2].map(i => <g key={i}>
          <rect x={27 + i * 86} y="42" width="74" height="80" rx="11" className="pv-card" />
          <circle cx={64 + i * 86} cy="42" r="18" className={i === 1 ? 'pv-gold' : 'pv-person-bg'} />
          <circle cx={64 + i * 86} cy="37" r="5" fill="#fff" /><path d={`M${54 + i * 86} 52q10-14 20 0`} className="pv-white-line" />
          <text x={64 + i * 86} y="83">{['الأولوية', 'الهدف', 'المهمة'][i]}</text>
          <rect x={41 + i * 86} y="93" width="46" height="16" rx="5" className="pv-empty" />
        </g>)}
      </>}
    </svg>
  );
}
