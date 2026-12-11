import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#Home", label: "Home" },
  { href: "#About", label: "About" },
  { href: "#Experience", label: "Experience" },
  { href: "#Portofolio", label: "Portfolio" },
  { href: "#Contact", label: "Contact" },
  { href: "#services", label: "Services ↗" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_ITEMS.map((item) => {
        const section = document.querySelector(item.href);
        if (section) {
          return {
            id: item.href.replace("#", ""),
            offset: section.offsetTop - 220,
            height: section.offsetHeight,
          };
        }
        return null;
      }).filter(Boolean);

      const currentPosition = window.scrollY;
      const active = sections.find(
        (section) =>
          currentPosition >= section.offset &&
          currentPosition < section.offset + section.height
      );

      if (active) {
        setActiveSection(active.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      const top = section.offsetTop - 72;
      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-colors duration-200 border-b ${
        isOpen || scrolled
          ? "bg-[#F4F0E8]/95 backdrop-blur-md border-[#D8CFC2]"
          : "bg-[#F4F0E8]/80 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#Home"
            onClick={(e) => scrollToSection(e, "#Home")}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1B18] whitespace-nowrap shrink-0"
          >
            Ferdinanta Ginting
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="group relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <span
                    className={`transition-colors duration-150 ${
                      isActive
                        ? "text-[#1F1B18] font-semibold"
                        : "text-[#685E54] group-hover:text-[#1F1B18]"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-[#7D5A3C] transform origin-left transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/assets/aistudio/FerdinantaGinting_CV_0396493e.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-lg bg-[#231F1C] hover:bg-[#3A332D] text-[#FBF9F5] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
            >
              View CV
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#1F1B18] hover:bg-[#EAE3D7] transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-16 bg-[#F4F0E8] border-b border-[#D8CFC2] transition-all duration-200 ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`block px-4 py-3 min-h-[44px] rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#EAE3D7] text-[#1F1B18] font-semibold"
                    : "text-[#685E54] hover:text-[#1F1B18] hover:bg-[#EAE3D7]/60"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#D8CFC2]">
            <a
              href="/assets/aistudio/FerdinantaGinting_CV_0396493e.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 min-h-[44px] rounded-xl bg-[#231F1C] text-[#FBF9F5] text-sm font-medium"
            >
              View CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;