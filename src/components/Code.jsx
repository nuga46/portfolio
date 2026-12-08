// Potongan kecil untuk menulis kode berwarna tanpa library syntax highlighter.

export const Kw = ({ children }) => <span className="text-syn-key">{children}</span>
export const Prop = ({ children }) => <span className="text-syn-prop">{children}</span>
export const Str = ({ children, q = "'" }) => (
  <span className="text-syn-str">
    {q}
    {children}
    {q}
  </span>
)
export const Fn = ({ children }) => <span className="text-syn-fn">{children}</span>
export const Cm = ({ children }) => <span className="text-dim italic">{children}</span>
export const Pn = ({ children }) => <span className="text-muted">{children}</span>

// Menampilkan baris-baris kode dengan nomor baris di kiri.
export function CodeLines({ lines }) {
  return (
    <ol className="py-4 font-mono text-[13px] leading-6 md:text-sm md:leading-7">
      {lines.map((line, i) => (
        <li key={i} className="flex">
          <span aria-hidden className="w-10 shrink-0 pr-4 text-right text-dim/70 select-none">
            {i + 1}
          </span>
          <span className="pr-5 whitespace-pre-wrap">{line}</span>
        </li>
      ))}
    </ol>
  )
}
