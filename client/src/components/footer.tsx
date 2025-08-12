export default function Footer() {
  const quickNavItems = [
    { label: "Video Games", href: "#games" },
    { label: "Game Music", href: "#music" },
    { label: "Programming", href: "#programming" },
    { label: "Computer RPGs", href: "#rpgs" },
    { label: "Tabletop RPGs", href: "#tabletop" },
    { label: "Adventure Stories", href: "#stories" },
  ];

  const socialLinks = [
    { icon: "🐦", label: "Twitter", href: "#" },
    { icon: "🐙", label: "GitHub", href: "#" },
    { icon: "💬", label: "Discord", href: "#" },
    { icon: "🎮", label: "Steam", href: "#" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="py-12 px-4 border-t border-deep-blue border-opacity-30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-norse-decorative text-2xl font-bold text-glow mb-4">
              <span className="mr-2 text-deep-blue">♜</span>
              Varangian's Hall
            </h3>
            <p className="text-steel-blue leading-relaxed">
              A digital sanctuary where gaming passion meets creative expression. 
              Join me on this journey through virtual realms and epic adventures.
            </p>
          </div>
          
          <div>
            <h4 className="font-norse text-lg font-bold mb-4 text-ice-blue">Quick Navigation</h4>
            <ul className="space-y-2">
              {quickNavItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href.substring(1))}
                    className="text-steel-blue hover:text-deep-blue transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-norse text-lg font-bold mb-4 text-ice-blue">Connect</h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-steel-blue hover:text-deep-blue transition-colors text-xl"
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <div>
              <p className="text-steel-blue text-sm italic">
                "The hall remembers all who enter" - Norse Proverb
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-deep-blue border-opacity-30 mt-8 pt-8 text-center">
          <p className="text-steel-blue text-sm">
            © 2024 Varangian's Hall. Crafted with passion for gaming and adventure.
          </p>
        </div>
      </div>
    </footer>
  );
}
