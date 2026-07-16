import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 no-underline text-[var(--ink)]">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--leaf)] text-xl font-bold text-white">R</span>
      <span className="serif text-2xl font-bold tracking-tight">Rể</span>
    </Link>
  );
}

