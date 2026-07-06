export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-dashed border-[#cfc0ae] bg-white/50 p-8 text-center">
      <h2 className="font-semibold text-teal-dark">{title}</h2>
      <p className="mt-2 text-sm text-ink/65">{description}</p>
    </div>
  );
}
