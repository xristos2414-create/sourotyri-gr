/** Κείμενο σελίδας: τίτλος με κεφαλαία της ταμπέλας και μία-δύο παράγραφοι. */
export function CopySection({
  title,
  paragraphs,
  className = '',
}: {
  title: string
  paragraphs: string[]
  className?: string
}) {
  return (
    <section className={`mx-auto w-full max-w-2xl ${className}`}>
      <h2 className="souro-display text-center text-[13px] uppercase tracking-[0.2em] text-[var(--yellow)] sm:text-sm">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-center text-[15px] leading-[1.75] text-[var(--cream)]/80 sm:text-[16px]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
