import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, MessageSquare, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { MOVING_PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (proj: ProjectItem) => void;
  onOpenOrder: (subject?: string) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onBack,
  onSelectProject,
  onOpenOrder
}) => {
  const otherProjects = MOVING_PROJECTS.filter(p => p.id !== project.id);

  return (
    <div className="w-full bg-white text-black min-h-screen pt-28 pb-20 select-none">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-16">
        {/* 1. Back button matching aboutdean/projects/shipit */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 font-host-grotesk text-sm font-bold text-black hover:text-[#00bdf1] transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full border border-[#ddd] bg-[#f9f9f9] flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span>Back to all projects</span>
          </button>

          <span className="font-mono text-xs uppercase text-[#777] bg-[#f2f2f2] px-3 py-1 rounded-full">
            Case Study &bull; {project.year}
          </span>
        </div>

        {/* 2. Project Title & Overview matching shipit layout */}
        <div className="space-y-4">
          <div className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-black bg-[#00bdf1]/20 px-3.5 py-1 rounded-full border border-[#00bdf1]/40">
            {project.category}
          </div>

          <h1 className="font-big-shoulders text-6xl sm:text-8xl md:text-9xl font-black uppercase text-black tracking-tight leading-none">
            {project.title}
          </h1>

          <p className="font-inter text-base sm:text-xl text-[#555] max-w-3xl leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* 3. Main Hero Mockup Image */}
        <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#f0f0f0] border border-[#e5e5e5] shadow-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center filter contrast-[1.03]"
          />
          <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1 rounded-md text-xs font-mono text-white">
            {project.fileType} Master File &bull; {project.fileSize}
          </div>
        </div>

        {/* 4. Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-[#fafafa] border border-[#e5e5e5]">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#888] block mb-1">CLIENT</span>
            <span className="font-host-grotesk text-sm sm:text-base font-bold text-black">{project.client}</span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase text-[#888] block mb-1">YEAR</span>
            <span className="font-host-grotesk text-sm sm:text-base font-bold text-black">{project.year}</span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase text-[#888] block mb-1">OUTCOME</span>
            <span className="font-host-grotesk text-sm sm:text-base font-bold text-emerald-600">{project.metric || 'Approved'}</span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase text-[#888] block mb-1">TOOLS USED</span>
            <span className="font-host-grotesk text-xs sm:text-sm font-semibold text-black">{project.tools.join(', ')}</span>
          </div>
        </div>

        {/* 5. Challenge & Solution Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="p-8 rounded-3xl bg-[#fafafa] border border-[#e5e5e5]">
            <span className="font-mono text-xs uppercase text-[#888] tracking-widest block mb-2 font-bold">
              [ 01 &bull; THE CHALLENGE ]
            </span>
            <h3 className="font-big-shoulders text-3xl font-black uppercase text-black mb-3">
              Identified Problem
            </h3>
            <p className="font-inter text-sm text-[#555] leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#fafafa] border border-[#e5e5e5]">
            <span className="font-mono text-xs uppercase text-[#888] tracking-widest block mb-2 font-bold">
              [ 02 &bull; THE STRATEGY ]
            </span>
            <h3 className="font-big-shoulders text-3xl font-black uppercase text-black mb-3">
              Design Solution
            </h3>
            <p className="font-inter text-sm text-[#555] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* 6. High-Res Visual Gallery */}
        <div className="space-y-8">
          <div className="flex items-baseline justify-between border-b border-[#eee] pb-4">
            <h2 className="font-big-shoulders text-4xl sm:text-5xl font-black uppercase text-black">
              PROJECT ARTIFACTS
            </h2>
            <span className="font-mono text-xs text-[#777]">
              Multi-Device High Resolution Mockups
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.slice(1).map((imgUrl, idx) => (
              <div key={idx} className="aspect-[16/11] rounded-2xl overflow-hidden bg-[#f5f5f5] border border-[#e5e5e5] shadow-md">
                <img
                  src={imgUrl}
                  alt={`${project.title} detail ${idx + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 7. Action CTA banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-black text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#00bdf1] font-bold block mb-1">
              LIKE THIS EXECUTION?
            </span>
            <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-white">
              ORDER SIMILAR PROJECT
            </h3>
            <p className="font-inter text-xs sm:text-sm text-[#aaa] mt-1">
              Custom sprint with full source files (AI, PSD, SVG, 4K MP4) &amp; fast turnaround.
            </p>
          </div>

          <button
            onClick={() => onOpenOrder(`Order similar to ${project.title}`)}
            className="px-8 py-3.5 rounded-full bg-[#00bdf1] text-black font-host-grotesk font-black text-sm uppercase hover:bg-white transition-all transform hover:scale-105 cursor-pointer flex items-center gap-2 shadow-lg"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 8. MORE PROJECTS section matching shipit */}
        <div className="pt-12 border-t border-[#e5e5e5]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-big-shoulders text-4xl sm:text-6xl font-black uppercase text-black">
              MORE PROJECTS
            </h2>
            <button
              onClick={onBack}
              className="text-xs font-mono uppercase tracking-wider text-black font-bold hover:underline"
            >
              View all &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherProjects.slice(0, 2).map((other) => (
              <div
                key={other.id}
                onClick={() => {
                  onSelectProject(other);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group cursor-pointer rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-4 hover:border-black transition-all"
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-black mb-3">
                  <img
                    src={other.image}
                    alt={other.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#777] uppercase block">{other.category}</span>
                    <h4 className="font-big-shoulders text-2xl font-black uppercase text-black group-hover:text-[#00bdf1] transition-colors">
                      {other.title}
                    </h4>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-white border border-[#ddd] flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
