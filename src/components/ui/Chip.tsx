export function Chip({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-ink-2">
      {children}
    </li>
  );
}
