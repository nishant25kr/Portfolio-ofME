const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-zinc-200/80 bg-[#fafafa]/90 backdrop-blur-sm">
      <div className="page-wrap flex h-14 items-center justify-between gap-4">
        <a href="#home" className="shrink-0 text-sm font-semibold text-zinc-900">
          NK
        </a>
        <nav className="flex items-center gap-4 overflow-x-auto sm:gap-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link whitespace-nowrap">
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
