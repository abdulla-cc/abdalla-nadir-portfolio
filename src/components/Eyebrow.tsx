export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="mb-3.5 inline-flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent">
      <span aria-hidden="true" className="h-px w-6 bg-sand" />
      {children}
    </span>
  )
}
