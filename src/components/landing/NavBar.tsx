import { Button } from "@/components/ui/button";
import { KKMark } from "./KKMark";

export function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/40 bg-bg/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2.5">
          <KKMark className="h-7 w-auto" />
          <span className="font-display text-lg tracking-tight text-fg">KlimaKarma</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          <a href="#how" className="transition-colors duration-150 hover:text-fg">
            So funktioniert's
          </a>
          <a href="#join" className="transition-colors duration-150 hover:text-fg">
            Für Partner
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="sm">
            <a href="#join">Beitreten</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
