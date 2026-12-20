// Stand-in until we have real Polyset product photos.
export function PlaceholderImage({
  label,
  className = "aspect-[4/5]",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`relative flex items-end overflow-hidden rounded-sm bg-stone ${className}`}
    >
      <span className="absolute right-0 top-0 h-10 w-10 bg-brand/90 [clip-path:polygon(0_0,100%_0,100%_100%)]" />
      <span className="m-4 text-sm text-muted">Photo placeholder</span>
    </div>
  );
}
