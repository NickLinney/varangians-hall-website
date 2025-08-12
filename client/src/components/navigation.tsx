import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Video Games", href: "#games" },
    { label: "Game Music", href: "#music" },
    { label: "Programming", href: "#programming" },
    { label: "RPGs", href: "#rpgs" },
    { label: "Tabletop", href: "#tabletop" },
    { label: "Stories", href: "#stories" },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 backdrop-blur-md viking-glow transition-all duration-300 ${
        scrolled ? 'bg-black bg-opacity-95' : 'bg-black bg-opacity-90'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="font-norse-decorative text-2xl font-bold text-glow cursor-pointer">
                <span className="mr-2 text-deep-blue">♜</span>
                Varangian's Hall
              </h1>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href.substring(1))}
                  className="nav-item px-3 py-2 rounded-md text-sm font-medium text-steel-blue hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="nav-item p-2 rounded-md"
            >
              {isOpen ? (
                <X className="text-deep-blue w-6 h-6" />
              ) : (
                <Menu className="text-deep-blue w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-black bg-opacity-95 border-t border-deep-blue border-opacity-30">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href.substring(1))}
                  className="nav-item block px-3 py-2 rounded-md text-base font-medium text-steel-blue hover:text-white w-full text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
