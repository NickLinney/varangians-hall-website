import { ArrowRight } from "lucide-react";

interface FeaturedPostProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  imageUrl: string;
  createdAt: Date;
}

export default function FeaturedPost({ id, title, excerpt, category, imageUrl, createdAt }: FeaturedPostProps) {
  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: string } = {
      "Video Games": "🎮",
      "Game Music": "🎵",
      "Programming": "💻",
      "Computer RPGs": "🐉",
      "Tabletop RPGs": "🎲",
      "Adventure Stories": "✒️"
    };
    return iconMap[category] || "📄";
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return "1 week ago";
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <article className="hobby-card rounded-xl overflow-hidden">
      <img 
        src={imageUrl} 
        alt={title}
        className="w-full h-48 object-cover" 
      />
      <div className="p-6">
        <div className="flex items-center mb-3">
          <span className="text-deep-blue mr-2">{getCategoryIcon(category)}</span>
          <span className="text-ice-blue text-sm">{category}</span>
        </div>
        <h3 className="font-norse text-xl font-bold mb-3 text-glow">{title}</h3>
        <p className="text-steel-blue text-sm mb-4">{excerpt}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs text-ice-blue">{formatDate(createdAt)}</span>
          <button className="text-deep-blue hover:text-glow-blue transition-colors">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
