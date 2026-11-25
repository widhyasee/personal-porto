import { navItems, profile } from "../data/profile";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-deep text-on-deep">
      <div className="shell">
        <div className="py-8 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
