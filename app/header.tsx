import { ThemeToggle } from './theme-toggle';
import { LangToggle } from './lang-toggle';
import { Logo } from './logo';

export function Header() {
  return (
    <header className="flex items-center justify-between mb-5 md:mb-10 py-4">
      <Logo />
      <div className="flex -mr-2">
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
