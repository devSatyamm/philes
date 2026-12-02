import React from 'react';
import { ToolDefinition } from '../../services/toolsCatalog';
import { ToolCardBadge } from '../common/ToolCardBadge';
import { ArrowUpRight } from 'lucide-react';

interface ToolCardProps {
  tool: ToolDefinition;
  onClick: (tool: ToolDefinition) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  return (
    <div
      onClick={() => onClick(tool)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(tool);
        }
      }}
      className="group relative bg-white/85 backdrop-blur-xl hover:bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-md cursor-pointer transition-all duration-200 flex flex-col justify-between min-h-[170px]"
    >
      <div>
        {/* Top: Icon Badge & subtle arrow */}
        <div className="flex items-start justify-between">
          <ToolCardBadge id={tool.id} />
          <div className="w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 text-slate-400 group-hover:text-blue-500 transition-all duration-150">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Title */}
        <h3 className="font-bold text-[17px] text-slate-800 mt-4 leading-snug group-hover:text-blue-600 transition-colors">
          {tool.name}
        </h3>

        {/* Description */}
        <p className="text-[13px] text-slate-500 mt-2 leading-relaxed line-clamp-3">
          {tool.description}
        </p>
      </div>

      {/* Subtle bottom meta */}
      <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span className="font-medium">{tool.categoryLabel}</span>
        {tool.targetFormat && (
          <span className="uppercase font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
            to {tool.targetFormat}
          </span>
        )}
      </div>
    </div>
  );
};

