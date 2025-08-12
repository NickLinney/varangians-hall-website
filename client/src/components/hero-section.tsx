import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToHobbies = () => {
    const element = document.getElementById('hobbies');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-pattern min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-60"></div>
      
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="relative text-center z-10 max-w-4xl mx-auto px-4">
        <div className="mb-8 animate-float">
          <span className="text-8xl text-deep-blue text-glow">♜</span>
        </div>
        
        <h1 className="font-norse text-6xl md:text-8xl font-bold mb-6 text-glow rune-decoration">
          VARANGIAN'S HALL
        </h1>
        
        <p className="font-norse text-xl md:text-2xl mb-8 text-ice-blue">
          A Norse Sanctuary for Gaming, Code, and Epic Tales
        </p>
        
        <div className="text-lg md:text-xl mb-12 text-steel-blue font-light leading-relaxed">
          <p className="mb-4">Welcome, wanderer, to my digital hall where ancient wisdom meets modern passion.</p>
          <p>Here dwell tales of virtual adventures, melodies that stir the soul, and code forged in digital fires.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={scrollToHobbies}
            className="viking-glow bg-deep-blue hover:bg-royal-blue px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:viking-glow-intense"
          >
            <span className="mr-2">🚪</span>
            Enter the Hall
          </button>
          
          <button 
            onClick={scrollToHobbies}
            className="border-2 border-ice-blue hover:bg-ice-blue hover:text-black px-8 py-4 rounded-lg font-semibold transition-all duration-300"
          >
            <span className="mr-2">📜</span>
            Browse Chronicles
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown 
          className="text-deep-blue text-2xl cursor-pointer" 
          onClick={scrollToHobbies}
        />
      </div>
    </section>
  );
}
