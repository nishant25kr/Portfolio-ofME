import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="page-wrap flex h-16 items-center justify-between gap-5">
        <a href="#home" className="mark" aria-label="Go to home">
          <span>N</span>
        </a>
        <nav className="flex items-center gap-5 overflow-x-auto sm:gap-7" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link whitespace-nowrap">
              {item.name}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme-button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
