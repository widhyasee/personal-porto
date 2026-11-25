import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "../data/profile";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    // A thin band 40% down the viewport: whichever section crosses it is
    // active, however tall that section is.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="fixed z-50 inset-x-0 top-0">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled || menuOpen
            ? "bg-white border-line"
            : "bg-transparent border-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="shell h-16 flex items-center justify-between"
        >
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-xl font-extrabold tracking-tight"
          >
            Farid<span className="text-brand-bright">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    className={`block px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? "bg-mist text-brand"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="md:hidden -mr-2.5 p-2.5"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-x-0 top-16 bottom-0 bg-white overflow-y-auto transition-[opacity,visibility] duration-200 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="shell py-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 text-3xl font-extrabold tracking-tight ${
                  activeSection === item.href.slice(1)
                    ? "text-brand"
                    : "text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Nav;
