import Link from "next/link";
import { Brand } from "@/components/brand";

const etiquette = [
  ["Two hands", "Give and receive anything from an elder—money, gifts, tea, a card—with both hands."],
  ["Lì xì", "Use crisp new notes in a red envelope. Say the new-year wish first, then hand it over with both hands; married adults give to elders and kids."],
  ["Mời cơm", "Before eating, invite the elders first: “Con mời Ba Má ăn cơm.” Let elders lift their chopsticks before you."],
  ["Shoes off", "Take your shoes off at the door unless someone tells you otherwise."],
  ["Toasting", "Hold your glass slightly lower than an elder’s when you clink—it shows respect. “Trăm phần trăm” means bottoms up."],
  ["Gift taboos", "Avoid clocks or watches, sharp things, and handkerchiefs: they signal endings. Safe gifts include fruit, good tea, sweets, nice alcohol, or something from your home country."],
  ["Names", "Address anyone older by their kinship word, never their first name."],
  ["Arrival and leaving", "Greet on arrival and ask permission when leaving: “Con xin phép về ạ.”"],
  ["Tết", "Wear something new—red is lucky—and compliment the home and the food."],
];

export default function CulturePage() { return <main className="page-shell min-h-screen"><header className="flex items-center justify-between py-2"><Brand /><Link href="/mission" className="text-sm font-bold text-[var(--muted)]">Today’s mission</Link></header><section className="mx-auto mt-10 max-w-5xl"><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">In-law moat · cultural etiquette</p><h1 className="serif mt-3 text-4xl font-bold sm:text-5xl">Small gestures the parents will notice.</h1><p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">You do not need to be perfect. These tiny signals show care, humility, and that you want to belong.</p><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{etiquette.map(([title, description]) => <article key={title} className="paper rounded-3xl p-6"><p className="serif text-2xl font-bold">{title}</p><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p></article>)}</div></section></main>; }
