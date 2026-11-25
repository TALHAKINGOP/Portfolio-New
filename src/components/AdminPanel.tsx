import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, Edit3, Save, Database, Shield, Check, Copy, Code, Layers, Cloud, CloudOff } from 'lucide-react';
import { ProjectItem, PackageItem, MOVING_PROJECTS, PACKAGES_DATA } from '../data/portfolioData';
import { insertProject, deleteProjectDB, isSupabaseConfigured } from '../lib/supabase';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  packages: PackageItem[];
  onUpdateProjects: (updated: ProjectItem[]) => void;
  onUpdatePackages: (updated: PackageItem[]) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  projects,
  packages,
  onUpdateProjects,
  onUpdatePackages
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'packages' | 'database'>('projects');
  const [copiedCode, setCopiedCode] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  // New Project Form State
  const [newProject, setNewProject] = useState<Partial<ProjectItem>>({
    title: '',
    category: 'Logo & Branding',
    pill: 'New Project',
    image: 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
    client: 'Client Name',
    year: '2026',
    overview: '',
    challenge: '',
    solution: '',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    fileType: 'AI',
    fileSize: '15.0 MB'
  });

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;

    const created: ProjectItem = {
      id: `proj-${Date.now()}`,
      slug: newProject.title.toLowerCase().replace(/\s+/g, '-'),
      title: newProject.title,
      category: newProject.category || 'Logo & Branding',
      pill: newProject.pill || 'New Showcase',
      image: newProject.image || 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
      gallery: [
        newProject.image || 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
        'https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg'
      ],
      tags: ['Design', 'Graphic', 'Branding'],
      tools: newProject.tools || ['Adobe Illustrator'],
      fileType: newProject.fileType || 'AI',
      fileSize: newProject.fileSize || '10 MB',
      client: newProject.client || 'Client',
      year: '2026',
      overview: newProject.overview || 'Detailed project overview and creative execution.',
      challenge: newProject.challenge || 'Client design challenge description.',
      solution: newProject.solution || 'Strategy and design solution implemented.',
      metric: 'Delivered'
    };

    const updated = [created, ...projects];
    onUpdateProjects(updated);
    localStorage.setItem('talha_custom_projects', JSON.stringify(updated));

    if (isSupabaseConfigured) {
      await insertProject(created);
    }

    setNewProject({
      title: '',
      category: 'Logo & Branding',
      pill: 'New Project',
      image: 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
      client: 'Client Name',
      overview: '',
      challenge: '',
      solution: ''
    });

    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const updated = projects.filter(p => p.id !== id);
      onUpdateProjects(updated);
      localStorage.setItem('talha_custom_projects', JSON.stringify(updated));

      if (isSupabaseConfigured) {
        await deleteProjectDB(id);
      }
    }
  };

  const handlePriceChange = (pkgId: string, newPrice: string) => {
    const updated = packages.map(p => p.id === pkgId ? { ...p, pricePkr: newPrice } : p);
    onUpdatePackages(updated);
    localStorage.setItem('talha_custom_packages', JSON.stringify(updated));
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const copySupabaseCode = () => {
    const code = `// 1. Install Supabase: npm install @supabase/supabase-js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co';
const supabaseKey = 'YOUR_ANON_PUBLIC_KEY';
export const supabase = createClient(supabaseUrl, supabaseKey);

// 2. Fetch projects dynamically from PostgreSQL database:
export async function getProjectsFromDatabase() {
  const { data, error } = await supabase.from('projects').select('*');
  if (error) console.error(error);
  return data;
}

// 3. SQL Table Schema to run in Supabase SQL editor:
/*
create table projects (
  id text primary key,
  title text not null,
  category text,
  image text,
  overview text,
  challenge text,
  solution text,
  tools text[]
);
*/`;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md select-none text-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-white border border-[#ddd] rounded-3xl p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto flex flex-col justify-between"
      >
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#eee]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-host-grotesk font-black text-xs">
                TZ
              </div>
              <div>
                <h3 className="font-host-grotesk font-bold text-base leading-tight">
                  Portfolio Admin Dashboard &bull; CMS
                </h3>
                {isSupabaseConfigured ? (
                  <span className="text-[11px] font-mono text-emerald-600 flex items-center gap-1 font-semibold">
                    <Cloud className="w-3.5 h-3.5 text-emerald-500" />
                    Supabase Cloud Connected
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-[#666] flex items-center gap-1">
                    <CloudOff className="w-3.5 h-3.5 text-amber-500" />
                    Local Mode &bull; Ready for Supabase Keys
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#f0f0f0] flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Toast Notification */}
          {saveToast && (
            <div className="my-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Changes saved successfully! Your website is updated.</span>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex flex-wrap items-center gap-2 my-5 border-b border-[#eee] pb-3">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 rounded-full font-host-grotesk text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'projects'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#f0f0f0] text-[#555] hover:text-black'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Manage Projects ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('packages')}
              className={`px-4 py-2 rounded-full font-host-grotesk text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'packages'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#f0f0f0] text-[#555] hover:text-black'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Pricing Packages</span>
            </button>

            <button
              onClick={() => setActiveTab('database')}
              className={`px-4 py-2 rounded-full font-host-grotesk text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'database'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#f0f0f0] text-[#555] hover:text-black'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-[#00bdf1]" />
              <span>Connect Cloud Database</span>
            </button>
          </div>

          {/* TAB 1: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Add New Project Form */}
              <form onSubmit={handleAddProject} className="p-4 sm:p-5 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-black block mb-1">
                  + Add New Project Card:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block">Headline / Title</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. 3D BRAND IDENTITY"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block">Category</label>
                    <select
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black focus:outline-none focus:border-black"
                    >
                      <option value="Logo & Branding">Logo & Branding</option>
                      <option value="Thumbnails">Thumbnails</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Advertisement & Hypermotion">Advertisement & Hypermotion</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block">Mockup Image URL</label>
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={newProject.image}
                      onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                      className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block">Project Overview / Description</label>
                    <input
                      type="text"
                      placeholder="Brief overview of the work done..."
                      value={newProject.overview}
                      onChange={(e) => setNewProject({ ...newProject, overview: e.target.value })}
                      className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#777] block">Tools Used</label>
                    <input
                      type="text"
                      placeholder="Adobe Illustrator, Photoshop"
                      value={newProject.tools?.join(', ')}
                      onChange={(e) => setNewProject({ ...newProject, tools: e.target.value.split(',').map(s => s.trim()) })}
                      className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-black text-white font-host-grotesk text-xs uppercase font-bold hover:bg-[#00bdf1] hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Publish to Showcase</span>
                </button>
              </form>

              {/* Existing Projects List */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#666] block">
                  Current Projects ({projects.length}):
                </span>
                <div className="divide-y divide-[#eee] border border-[#e5e5e5] rounded-2xl bg-[#fafafa] overflow-hidden">
                  {projects.map((p) => (
                    <div key={p.id} className="p-3 sm:p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.title} className="w-12 h-10 object-cover rounded-lg bg-black" />
                        <div>
                          <h4 className="font-big-shoulders text-xl font-bold uppercase text-black leading-none">{p.title}</h4>
                          <span className="text-[10px] font-mono text-[#777]">{p.category} &bull; {p.tools.join(', ')}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PACKAGES */}
          {activeTab === 'packages' && (
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#666] block">
                Edit Package Prices &amp; Deliverables:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {packages.map((pkg) => (
                  <div key={pkg.id} className="p-4 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] space-y-3">
                    <span className="text-[10px] font-mono uppercase bg-black text-white px-2 py-0.5 rounded-full font-bold">
                      {pkg.badge || 'Package'}
                    </span>
                    <h4 className="font-big-shoulders text-2xl font-bold uppercase text-black leading-none">{pkg.name}</h4>

                    <div>
                      <label className="text-[10px] font-mono uppercase text-[#777] block mb-1">Price (PKR):</label>
                      <input
                        type="text"
                        defaultValue={pkg.pricePkr}
                        onBlur={(e) => handlePriceChange(pkg.id, e.target.value)}
                        className="w-full bg-white border border-[#ddd] rounded-lg px-3 py-1.5 text-xs text-black font-bold focus:outline-none focus:border-black"
                      />
                    </div>

                    <div className="text-[11px] font-inter text-[#666] space-y-1">
                      {pkg.features.slice(0, 4).map((f, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CONNECT DATABASE */}
          {activeTab === 'database' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#f0fdf4] border border-emerald-300">
                <div className="flex items-center gap-2 text-emerald-800 font-bold font-host-grotesk text-sm mb-1">
                  <Database className="w-4 h-4 text-emerald-600" />
                  <span>How to connect a Real Cloud Database to this Website:</span>
                </div>
                <p className="text-xs font-inter text-emerald-950 leading-relaxed">
                  Right now, any changes you make in this Admin Panel are saved in <strong>LocalStorage</strong> (so they stay saved in your browser). To connect a live cloud database (like <strong>Supabase (PostgreSQL)</strong> or <strong>Firebase</strong>) so clients and admins anywhere see the same data:
                </p>
              </div>

              {/* Step by Step instructions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-inter">
                <div className="p-4 rounded-xl bg-[#fafafa] border border-[#e5e5e5]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-black text-white px-2 py-0.5 rounded-full mb-2 inline-block">Step 1</span>
                  <h5 className="font-bold text-black mb-1">Create Free Supabase</h5>
                  <p className="text-[#666] leading-relaxed">
                    Go to <strong>supabase.com</strong>, create a free project. It gives you a real PostgreSQL database with an API URL and Anon Key.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#fafafa] border border-[#e5e5e5]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-black text-white px-2 py-0.5 rounded-full mb-2 inline-block">Step 2</span>
                  <h5 className="font-bold text-black mb-1">Run Table SQL</h5>
                  <p className="text-[#666] leading-relaxed">
                    Paste the SQL script below into Supabase SQL Editor to create the `projects` and `packages` tables in 1 second.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#fafafa] border border-[#e5e5e5]">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-black text-white px-2 py-0.5 rounded-full mb-2 inline-block">Step 3</span>
                  <h5 className="font-bold text-black mb-1">Plug In API Keys</h5>
                  <p className="text-[#666] leading-relaxed">
                    Add your `supabaseUrl` and `supabaseAnonKey`. Your website will fetch live projects directly from the database!
                  </p>
                </div>
              </div>

              {/* Code Box */}
              <div className="relative rounded-2xl bg-[#0f0f0f] text-[#ddd] p-4 font-mono text-[11px] overflow-x-auto">
                <button
                  onClick={copySupabaseCode}
                  className="absolute top-3 right-3 px-3 py-1 rounded-md bg-white/10 hover:bg-white text-black font-sans text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer text-white hover:text-black"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                </button>
                <pre>{`// Supabase Client Connection (src/lib/supabase.ts)
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co';
const supabaseKey = 'YOUR_ANON_PUBLIC_KEY';
export const supabase = createClient(supabaseUrl, supabaseKey);

// Fetch live projects from Database:
export async function fetchLiveProjects() {
  const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
  return data || [];
}`}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="pt-4 mt-6 border-t border-[#eee] flex items-center justify-between text-xs font-mono text-[#888]">
          <span>Talha Zain Portfolio CMS v1.0</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-black text-white font-host-grotesk text-xs uppercase font-bold hover:bg-[#00bdf1] hover:text-black transition-colors cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};
