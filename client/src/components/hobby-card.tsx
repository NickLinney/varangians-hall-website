interface HobbyCardProps {
  icon: string;
  title: string;
  description: string;
  features: string[];
  category: string;
}

export default function HobbyCard({ icon, title, description, features, category }: HobbyCardProps) {
  const getIconForFeature = (feature: string) => {
    const iconMap: { [key: string]: string } = {
      "Game Reviews & Analysis": "⭐",
      "Community Discussions": "💬",
      "Achievement Hunting": "🏆",
      "Industry Trends": "📈",
      "Soundtrack Analysis": "🎧",
      "Curated Playlists": "📋",
      "Composer Spotlights": "🎤",
      "Personal Favorites": "❤️",
      "Coding Projects": "🔧",
      "Tutorials & Guides": "📚",
      "Development Tools": "🛠️",
      "Open Source": "🌐",
      "Game Reviews": "📜",
      "Character Builds": "👤",
      "Quest Guides": "🗺️",
      "Lore Deep Dives": "🔮",
      "Campaign Chronicles": "👥",
      "Rule Discussions": "📖",
      "Character Stories": "🎭",
      "DM Resources": "🏰",
      "Original Stories": "✍️",
      "Game-Inspired Tales": "📕",
      "Character Studies": "🎭",
      "World Building": "🧭"
    };
    return iconMap[feature] || "•";
  };

  return (
    <div className="hobby-card rounded-xl p-8 h-full">
      <div className="text-center mb-6">
        <div className="text-5xl mb-4 text-deep-blue">{icon}</div>
        <h3 className="font-norse text-2xl font-bold text-glow">{title}</h3>
      </div>
      <p className="text-steel-blue mb-6 leading-relaxed">
        {description}
      </p>
      <ul className="space-y-2 text-sm text-ice-blue">
        {features.map((feature, index) => (
          <li key={index}>
            <span className="mr-2 text-deep-blue">{getIconForFeature(feature)}</span>
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <button className="w-full bg-deep-blue hover:bg-royal-blue py-2 rounded-lg transition-all duration-300">
          Enter {title} Realm
        </button>
      </div>
    </div>
  );
}
