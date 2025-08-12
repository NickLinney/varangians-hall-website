import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import HobbyCard from "@/components/hobby-card";
import FeaturedPost from "@/components/featured-post";
import Footer from "@/components/footer";
import { ChevronDown } from "lucide-react";

const hobbyData = [
  {
    icon: "🎮",
    title: "Video Games",
    description: "Deep dives into digital realms, comprehensive reviews, and passionate discussions about the games that shape our virtual adventures.",
    features: [
      "Game Reviews & Analysis",
      "Community Discussions", 
      "Achievement Hunting",
      "Industry Trends"
    ],
    category: "games"
  },
  {
    icon: "🎵",
    title: "Game Music",
    description: "Exploring the symphonic landscapes of gaming, from epic orchestral scores to chiptune masterpieces that define our digital journeys.",
    features: [
      "Soundtrack Analysis",
      "Curated Playlists",
      "Composer Spotlights",
      "Personal Favorites"
    ],
    category: "music"
  },
  {
    icon: "💻",
    title: "Programming",
    description: "Forging digital solutions with code, sharing knowledge through tutorials, and building tools that enhance the gaming experience.",
    features: [
      "Coding Projects",
      "Tutorials & Guides",
      "Development Tools",
      "Open Source"
    ],
    category: "programming"
  },
  {
    icon: "🐉",
    title: "Computer RPGs",
    description: "Epic journeys through digital realms, character build guides, and deep exploration of role-playing game mechanics and storytelling.",
    features: [
      "Game Reviews",
      "Character Builds",
      "Quest Guides",
      "Lore Deep Dives"
    ],
    category: "rpgs"
  },
  {
    icon: "🎲",
    title: "Tabletop RPGs",
    description: "Chronicles of tabletop adventures, campaign design, rule discussions, and the art of collaborative storytelling around the gaming table.",
    features: [
      "Campaign Chronicles",
      "Rule Discussions",
      "Character Stories",
      "DM Resources"
    ],
    category: "tabletop"
  },
  {
    icon: "✒️",
    title: "Adventure Stories",
    description: "Original tales of heroism and adventure, creative writing inspired by gaming experiences, and epic narratives from digital realms.",
    features: [
      "Original Stories",
      "Game-Inspired Tales",
      "Character Studies",
      "World Building"
    ],
    category: "stories"
  }
];

const featuredPosts = [
  {
    id: "1",
    title: "Epic RPG Discovery: Hidden Gems of 2024",
    excerpt: "Uncovering the most captivating role-playing experiences that flew under the radar this year...",
    category: "Video Games",
    imageUrl: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: "2", 
    title: "Orchestral Masterpieces in Modern Gaming",
    excerpt: "Analyzing the symphonic compositions that elevate contemporary video game experiences...",
    category: "Game Music",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: "3",
    title: "Building a Game Stats Tracker", 
    excerpt: "Creating a web application to track and analyze gaming achievements across multiple platforms...",
    category: "Programming",
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
  }
];

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-viking-black">
      <Navigation />
      
      <HeroSection />
      
      {/* Hobby Sections */}
      <section id="hobbies" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-norse text-4xl md:text-5xl font-bold mb-6 text-glow">
            Realms of Interest
          </h2>
          <p className="text-xl text-steel-blue max-w-3xl mx-auto">
            Explore the diverse kingdoms of my digital domain, each crafted with passion and dedication to the arts of gaming, creation, and storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hobbyData.map((hobby, index) => (
            <HobbyCard key={index} {...hobby} />
          ))}
        </div>
      </section>

      {/* Featured Content */}
      <section id="featured" className="py-20 px-4 bg-gradient-to-r from-transparent via-viking-black to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-norse text-4xl md:text-5xl font-bold mb-6 text-glow">
              Latest Chronicles
            </h2>
            <p className="text-xl text-steel-blue">
              Recent adventures and discoveries from across the digital realms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <FeaturedPost key={post.id} {...post} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="viking-glow bg-deep-blue hover:bg-royal-blue px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:viking-glow-intense">
              <span className="mr-2">📚</span>
              View All Chronicles
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
