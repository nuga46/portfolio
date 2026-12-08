// Bingkai jendela editor/terminal dengan tiga titik dan nama file.
export default function Window({ title, className = '', bodyClassName = '', children }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-panel shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-bg-2 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <span className="font-mono text-xs text-muted">{title}</span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
