const icons = [
  {
    tilt: '-rotate-[8deg]',
    paths: (
      <>
        <path d="M6 3v13a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4V3M10 3v14M18 3v13a4 4 0 0 1-4 4" transform="translate(-2 0)" />
        <path d="M10 20v25" />
      </>
    ),
  },
  {
    tilt: 'rotate-[8deg]',
    paths: (
      <>
        <ellipse cx="12" cy="11" rx="5.5" ry="8" />
        <path d="M12 19v26" />
      </>
    ),
  },
  {
    tilt: '-rotate-[8deg]',
    paths: (
      <>
        <path d="M10 3h4v8l3 6v26a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V17l3-6Z" />
        <path d="M7 26h10M7 36h10" />
      </>
    ),
  },
  {
    tilt: 'rotate-[8deg]',
    paths: (
      <>
        <path d="M9 3c6 3 7 12 4 22H9Z" />
        <path d="M11 25v20" />
      </>
    ),
  },
]

function BandGroup() {
  return (
    <div className="flex">
      {Array.from({ length: 8 }).flatMap((_, groupIndex) =>
        icons.map((icon, iconIndex) => (
          <span
            key={`${groupIndex}-${iconIndex}`}
            className={`flex h-[64px] w-[44px] items-center justify-center md:h-[76px] md:w-[56px] ${icon.tilt}`}
          >
            <svg
              viewBox="0 0 24 48"
              className="h-[78%]"
              fill="none"
              stroke="var(--band-ink)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icon.paths}
            </svg>
          </span>
        )),
      )}
    </div>
  )
}

export function TileBand() {
  return (
    <div className="overflow-hidden">
      <div aria-hidden="true" className="souro-marquee flex w-max bg-[var(--band)]">
        <BandGroup />
        <BandGroup />
      </div>
    </div>
  )
}
