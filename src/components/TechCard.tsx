import React from 'react';
import type  { Technology } from '../types';
import { Star, Check } from 'lucide-react';

interface TechCardProps {
  tech: Technology;
  isAdded: boolean;
  onAddToStack: (tech: Technology) => void;
}

const getBadgeStyle = (badge: string) => {
  const styles: Record<string, string> = {
    Popular: 'bg-sky-50 text-sky-600 border-sky-100',
    Versatile: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Fast: 'bg-orange-50 text-orange-600 border-orange-100',
    'SSR / Edge': 'bg-purple-50 text-purple-600 border-purple-100',
    Standard: 'bg-green-50 text-green-600 border-green-100',
    'Top SQL': 'bg-blue-50 text-blue-600 border-blue-100',
    Cache: 'bg-rose-50 text-rose-600 border-rose-100',
    Ubiquitous: 'bg-amber-50 text-amber-600 border-amber-100',
    Essential: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    Robust: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    Modern: 'bg-teal-50 text-teal-600 border-teal-100',
    Containers: 'bg-sky-50 text-sky-600 border-sky-100',
  };
  return styles[badge] || 'bg-gray-50 text-gray-600 border-gray-200';
};

const TechCard: React.FC<TechCardProps> = ({ tech, isAdded, onAddToStack }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow duration-200">
      <div>
        {/* Top Row: Icon + Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2">
            <img
              src={tech.icon}
              alt={tech.name}
              className="w-7 h-7 object-contain"
            />
          </div>
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${getBadgeStyle(
              tech.badge
            )}`}
          >
            {tech.badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-gray-900 mb-1.5">{tech.name}</h3>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-5">
          {tech.description}
        </p>
      </div>

      <div>
        {/* Metadata Row: Category Chip, Difficulty, Star Rating */}
        <div className="flex items-center justify-between text-[11px] text-gray-500 mb-4 pt-2 border-t border-gray-100">
          <span className="bg-gray-100 text-gray-700 font-medium px-2.5 py-0.5 rounded-md">
            {tech.category}
          </span>
          <span>{tech.difficulty}</span>
          <span className="flex items-center gap-1 font-semibold text-gray-800">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            {tech.rating}
          </span>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onAddToStack(tech)}
          disabled={isAdded}
          className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            isAdded
              ? 'bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200'
              : 'bg-[#0f172a] hover:bg-gray-800 text-white cursor-pointer shadow-xs'
          }`}
        >
          {isAdded ? (
            <>
              <Check size={14} className="text-emerald-600" />
              Added to Stack
            </>
          ) : (
            'Add to Stack'
          )}
        </button>
      </div>
    </div>
  );
};

export default TechCard;