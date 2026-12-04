export default function SectionTitle({
  id,
  as: Tag = 'h2',
  children,
}: {
  id: string
  as?: 'h1' | 'h2'
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-line" />
      <Tag
        id={id}
        className="font-display text-sm font-bold uppercase tracking-[0.2em] text-subtle"
      >
        {children}
      </Tag>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
