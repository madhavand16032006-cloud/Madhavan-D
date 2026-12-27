import { Moon, Sun } from "lucide-react";
interface Props { night: boolean; onToggle: () => void }
const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Experience", "#experience"], ["Resume", "#resume"], ["Contact", "#contact"]] as const;
export default function Header({ night, onToggle }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-md flex items-center justify-between px-4 py-3 md:px-8">
      <div className="flex items-baseline gap-7">
        <a href="#websites" className="font-serif text-2xl">Madhavan D</a>
        <nav className="hidden gap-5 text-sm md:flex">{links.map(([l, h]) => <a key={l} href={h} className="opacity-75 hover:opacity-100">{l}</a>)}</nav>
      </div>
      <div className="flex gap-2 text-xs font-medium">
        <button onClick={onToggle} aria-pressed={night} className="flex items-center gap-1.5 rounded-full border border-current/20 bg-white/15 px-3 py-2">
          {night ? <Moon size={14} /> : <Sun size={14} />}{night ? "Night" : "Dusk"}
        </button>
      </div>
    </header>
  );
}
