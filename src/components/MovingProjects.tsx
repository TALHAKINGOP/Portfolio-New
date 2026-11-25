import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MOVING_PROJECTS, ProjectItem } from '../data/portfolioData';

interface MovingProjectsProps {
  projects?: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

export const MovingProjects: React.FC<MovingProjectsProps> = ({
  projects = MOVING_PROJECTS,
  onSelectProject,
  onViewAll
}) => {
  // Repeat projects 3 times for a continuous seamless infinite horizontal moving ticker
  const marqueeProjects = [...projects, ...projects, ...projects];

  return (
    <section id="projects" className="w-full py-12 sm:py-20 md:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      {/* 1. Header matching Screenshot 1 */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 flex items-baseline justify-between mb-6 sm:mb-10">
        <h2 className="font-big-shoulders text-5xl sm:text-7xl md:text-9xl font-black uppercase text-black tracking-tight leading-none">
          PROJECTS
        </h2>

        {/* Right black pill button matching Screenshot 1 */}
        <button
          onClick={onViewAll}
          className="bg-black text-white hover:bg-[#00bdf1] hover:text-black transition-all px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-host-grotesk text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg cursor-pointer transform hover:scale-105"
        >
          <span>View all projects</span>
          <span className="w-2 h-2 rounded-full bg-[#00bdf1] inline-block animate-pulse" />
        </button>
      </div>

      {/* 2. Moving Projects Carousel / Infinite Marquee */}
      <div className="relative w-full overflow-hidden py-3 group">
        <div className="flex gap-4 sm:gap-6 md:gap-8 w-max animate-marquee hover:[animation-play-state:paused] px-4 cursor-grab active:cursor-grabbing">
          {marqueeProjects.map((proj, idx) => (
            <motion.div
              key={`${proj.id}-${idx}`}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => onSelectProject(proj)}
              className="relative w-[260px] sm:w-[350px] md:w-[440px] aspect-[16/11] rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden bg-[#f0f0f0] border border-[#e0e0e0] shadow-lg hover:shadow-2xl flex-shrink-0 cursor-pointer"
            >
              {/* Mockup Image */}
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover object-center filter contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle bottom shadow vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

              {/* ONLY Headline and Arrow - all other text removed as requested */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between text-white">
                <h3 className="font-big-shoulders text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide leading-none text-white drop-shadow-lg">
                  {proj.title}
                </h3>

                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow-md transform group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
