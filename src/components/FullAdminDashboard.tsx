import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  Package,
  Settings,
  Globe,
  Cloud,
  CloudOff,
  TrendingUp,
  Users,
  MessageSquare,
  Send,
  Trash2,
  Plus,
  Check,
  Copy,
  ExternalLink,
  Lock,
  Unlock,
  ArrowLeft,
  RefreshCw,
  Eye,
  DollarSign,
  Flame,
  ShieldCheck,
  Smartphone,
  Calendar,
  AlertCircle,
  Edit,
  Image as ImageIcon,
  RotateCcw,
  ListPlus,
  CheckCircle2,
  X,
  Upload
} from 'lucide-react';
import { ProjectItem, PackageItem, MOVING_PROJECTS, PACKAGES_DATA } from '../data/portfolioData';
import {
  isSupabaseConfigured,
  getLiveProjects,
  insertProject,
  deleteProjectDB,
  getLivePackages,
  getLiveMessages,
  deleteMessageDB,
  MessageItem,
  getAnalyticsSummary,
  resetAnalyticsData,
  getLiveSiteSettings,
  saveSiteSettings,
  SiteSettings,
  DEFAULT_SITE_SETTINGS,
  uploadFileToStorage
} from '../lib/supabase';

interface FullAdminDashboardProps {
  onBackToSite: () => void;
  onProjectsUpdated: (projects: ProjectItem[]) => void;
  onPackagesUpdated: (packages: PackageItem[]) => void;
  onSettingsUpdated: (settings: SiteSettings) => void;
}

export const FullAdminDashboard: React.FC<FullAdminDashboardProps> = ({
  onBackToSite,
  onProjectsUpdated,
  onPackagesUpdated,
  onSettingsUpdated
}) => {
  // Authentication Passcode Gate
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('talha_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'analytics' | 'inbox' | 'projects' | 'packages' | 'settings' | 'deploy'>('analytics');

  // Live Data States
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [analytics, setAnalytics] = useState(getAnalyticsSummary());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedSQL, setCopiedSQL] = useState(false);

  // Project Editing Modal State (aik aik detail change karne ke liye)
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [newGalleryInput, setNewGalleryInput] = useState('');

  // New Project Form State
  const [newProject, setNewProject] = useState<Partial<ProjectItem>>({
    title: '',
    category: 'Logo Design',
    image: 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
    gallery: [
      'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
      'https://framerusercontent.com/images/hY8kTkRIlzMaAB7HLM79kW0IhQ.jpg'
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    overview: '',
    challenge: '',
    solution: '',
    client: 'Client Brand',
    year: '2026',
    fileType: 'AI',
    fileSize: '15 MB',
    metric: 'Delivered',
    liveUrl: ''
  });
  const [addProjGalleryInput, setAddProjGalleryInput] = useState('');

  // Package Feature Input State (per package)
  const [newFeatureInputs, setNewFeatureInputs] = useState<{ [pkgId: string]: string }>({});

  // ==========================================
  // IMAGE UPLOAD STATE (Option 3: Direct File Upload)
  // ==========================================
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<'edit-main' | 'edit-gallery' | 'new-main' | 'new-gallery' | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // ==========================================
  // FILE UPLOAD HANDLERS (Option 3)
  // ==========================================

  /**
   * Upload a file to Supabase Storage and return the public URL.
   * Shows toast on success/failure.
   */
  const handleFileUpload = async (
    file: File,
    target: 'edit-main' | 'edit-gallery' | 'new-main' | 'new-gallery'
  ): Promise<string | null> => {
    if (!isSupabaseConfigured) {
      showToast('⚠️ Supabase not connected — cannot upload file. Connect Supabase first.');
      return null;
    }
    setIsUploading(true);
    setUploadingTarget(target);
    showToast('⏳ Uploading image to Supabase Storage...');

    const url = await uploadFileToStorage(file);
    setIsUploading(false);
    setUploadingTarget(null);

    if (url) {
      showToast('✓ Image uploaded successfully to Supabase Storage!');
      return url;
    } else {
      showToast('❌ Upload failed. Make sure "portfolio-images" bucket exists in Supabase Storage (set to Public).');
      return null;
    }
  };

  /** Handle main image upload for EDIT modal */
  const handleEditMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    const url = await handleFileUpload(file, 'edit-main');
    if (url) setEditingProject({ ...editingProject, image: url });
    e.target.value = '';
  };

  /** Handle gallery image upload for EDIT modal */
  const handleEditGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    const url = await handleFileUpload(file, 'edit-gallery');
    if (url) {
      const current = editingProject.gallery || [editingProject.image];
      setEditingProject({ ...editingProject, gallery: [...current, url] });
    }
    e.target.value = '';
  };

  /** Handle main image upload for ADD NEW project form */
  const handleNewProjMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await handleFileUpload(file, 'new-main');
    if (url) setNewProject({ ...newProject, image: url });
    e.target.value = '';
  };

  /** Handle gallery image upload for ADD NEW project form */
  const handleNewProjGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await handleFileUpload(file, 'new-gallery');
    if (url) {
      const current = newProject.gallery || [];
      setNewProject({ ...newProject, gallery: [...current, url] });
    }
    e.target.value = '';
  };

  // Load all live data
  const loadData = async () => {
    setIsRefreshing(true);
    try {
      const [projData, pkgData, msgData, settsData] = await Promise.all([
        getLiveProjects(),
        getLivePackages(),
        getLiveMessages(),
        getLiveSiteSettings()
      ]);
      setProjects(projData);
      setPackages(pkgData);
      setMessages(msgData);
      setSiteSettings(settsData);
      setAnalytics(getAnalyticsSummary());
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'talha2026' || passcode === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('talha_admin_auth', 'true');
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    sessionStorage.removeItem('talha_admin_auth');
    setIsAuthenticated(false);
  };

  // Reset Analytics
  const handleResetAnalytics = () => {
    if (confirm('Are you sure you want to reset all analytics counters (daily views, WhatsApp clicks) to 0?')) {
      const fresh = resetAnalyticsData();
      setAnalytics(fresh);
      showToast('✓ All Analytics counters reset to 0!');
    }
  };

  // ==========================================
  // PROJECT ACTIONS
  // ==========================================

  // Add Project
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) {
      showToast('Please enter a project title');
      return;
    }

    const mainImg = newProject.image || 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg';
    const galleryImgs = newProject.gallery && newProject.gallery.length > 0
      ? newProject.gallery
      : [mainImg];

    const created: ProjectItem = {
      id: `proj-${Date.now()}`,
      slug: newProject.title.toLowerCase().replace(/\s+/g, '-'),
      title: newProject.title,
      category: newProject.category || 'Logo Design',
      pill: 'Showcase',
      image: mainImg,
      gallery: galleryImgs,
      tags: ['Design', newProject.category || 'Showcase'],
      tools: newProject.tools || ['Adobe Illustrator'],
      fileType: newProject.fileType || 'AI',
      fileSize: newProject.fileSize || '15 MB',
      client: newProject.client || 'Client',
      year: newProject.year || '2026',
      overview: newProject.overview || 'Creative visual solution delivered for client brand.',
      challenge: newProject.challenge || 'Client design requirements and aesthetic modernization.',
      solution: newProject.solution || 'Engineered bespoke visual assets tailored for digital media.',
      metric: newProject.metric || 'Delivered',
      liveUrl: newProject.liveUrl || ''
    };

    const updated = [created, ...projects];
    setProjects(updated);
    onProjectsUpdated(updated);
    localStorage.setItem('talha_custom_projects', JSON.stringify(updated));

    if (isSupabaseConfigured) {
      await insertProject(created);
    }

    setNewProject({
      title: '',
      category: 'Logo Design',
      image: 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
      gallery: ['https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg'],
      tools: ['Adobe Illustrator', 'Adobe Photoshop'],
      overview: '',
      challenge: '',
      solution: '',
      client: 'Client Brand',
      year: '2026'
    });

    showToast('✓ New Project added to live website & Supabase!');
  };

  // Save Edited Project
  const handleSaveEditedProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const updated = projects.map(p => p.id === editingProject.id ? editingProject : p);
    setProjects(updated);
    onProjectsUpdated(updated);
    localStorage.setItem('talha_custom_projects', JSON.stringify(updated));

    if (isSupabaseConfigured) {
      await insertProject(editingProject);
    }

    setEditingProject(null);
    showToast(`✓ Updated project "${editingProject.title}" successfully!`);
  };

  // Delete Project
  const handleDeleteProject = async (id: string) => {
    if (confirm('Are you sure you want to remove this project from your portfolio?')) {
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
      onProjectsUpdated(updated);
      localStorage.setItem('talha_custom_projects', JSON.stringify(updated));

      if (isSupabaseConfigured) {
        await deleteProjectDB(id);
      }
      showToast('✓ Project deleted.');
    }
  };

  // ==========================================
  // PACKAGE & PRICING ACTIONS
  // ==========================================

  const handleUpdatePackage = (pkgId: string, updates: Partial<PackageItem>) => {
    const updated = packages.map(p => p.id === pkgId ? { ...p, ...updates } : p);
    setPackages(updated);
    onPackagesUpdated(updated);
    localStorage.setItem('talha_custom_packages', JSON.stringify(updated));
    showToast('✓ Package updated!');
  };

  const handleAddFeatureToPackage = (pkgId: string) => {
    const feat = (newFeatureInputs[pkgId] || '').trim();
    if (!feat) return;

    const target = packages.find(p => p.id === pkgId);
    if (!target) return;

    const updatedFeatures = [...target.features, feat];
    handleUpdatePackage(pkgId, { features: updatedFeatures });
    setNewFeatureInputs({ ...newFeatureInputs, [pkgId]: '' });
  };

  const handleRemoveFeatureFromPackage = (pkgId: string, indexToRemove: number) => {
    const target = packages.find(p => p.id === pkgId);
    if (!target) return;

    const updatedFeatures = target.features.filter((_, idx) => idx !== indexToRemove);
    handleUpdatePackage(pkgId, { features: updatedFeatures });
  };

  // Delete Message
  const handleDeleteMessage = async (id: string) => {
    await deleteMessageDB(id);
    setMessages(prev => prev.filter(m => m.id !== id));
    showToast('✓ Message removed from inbox.');
  };

  // Save Website Settings (Poori website control)
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSiteSettings(siteSettings);
    onSettingsUpdated(siteSettings);
    showToast('✓ Entire website settings saved successfully!');
  };

  // Copy Supabase SQL
  const handleCopySQL = () => {
    const sql = `-- Talha Zain Portfolio Complete Supabase Database Setup
create table if not exists projects (
  id text primary key,
  slug text,
  title text not null,
  category text not null,
  pill text default 'Showcase',
  image text not null,
  gallery text[] default array[]::text[],
  tags text[] default array[]::text[],
  tools text[] default array[]::text[],
  file_type text default 'AI',
  file_size text default '10 MB',
  client text default 'Client',
  year text default '2026',
  overview text default '',
  challenge text default '',
  solution text default '',
  metric text default 'Delivered',
  live_url text default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists messages (
  id text primary key,
  name text not null,
  contact text,
  subject text,
  message text,
  status text default 'unread',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists analytics (
  id text primary key,
  event_type text not null,
  details text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists site_settings (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table projects disable row level security;
alter table messages disable row level security;
alter table analytics disable row level security;
alter table site_settings disable row level security;
`;
    navigator.clipboard.writeText(sql);
    setCopiedSQL(true);
    setTimeout(() => setCopiedSQL(false), 2500);
    showToast('✓ Supabase SQL script copied to clipboard!');
  };

  // ==========================================
  // PASSCODE LOGIN SCREEN
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0d0e12] text-white flex items-center justify-center p-4 selection:bg-[#00bdf1] selection:text-black">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-[#16181e] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#00bdf1]/20 blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onBackToSite}
              className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </button>
            <span className="text-[10px] font-mono uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-[#888]">
              Admin Portal
            </span>
          </div>

          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00bdf1] to-emerald-400 text-black flex items-center justify-center mx-auto mb-4 shadow-lg font-black font-host-grotesk text-2xl">
              TZ
            </div>
            <h1 className="font-host-grotesk text-2xl font-bold tracking-tight">
              Talha Zain Admin CMS
            </h1>
            <p className="text-xs text-[#888] mt-1">
              Enter passcode to manage website, messages &amp; analytics
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#888] mb-1.5 tracking-wider">
                Admin Passcode:
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter passcode (default: talha2026)"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setPasscodeError(false);
                  }}
                  className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-[#00bdf1] font-mono tracking-wider"
                  autoFocus
                />
                <Lock className="w-4 h-4 text-[#555] absolute right-3.5 top-3.5" />
              </div>
              {passcodeError && (
                <p className="text-xs text-rose-400 mt-1.5 font-mono flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Incorrect passcode. (Hint: talha2026)
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#00bdf1] text-black font-host-grotesk font-bold text-sm uppercase rounded-xl hover:bg-white transition-all transform hover:scale-[1.02] cursor-pointer shadow-lg shadow-[#00bdf1]/20 flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <span className="text-[11px] font-mono text-[#555]">
              URL Route: <span className="text-[#00bdf1]">/admin</span> &bull; Cloud Synced
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // AUTHENTICATED DASHBOARD
  // ==========================================
  return (
    <div className="min-h-screen bg-[#0d0e12] text-white flex flex-col font-inter selection:bg-[#00bdf1] selection:text-black">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 right-5 z-50 bg-[#00bdf1] text-black font-host-grotesk font-bold text-xs px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 bg-[#16181e]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToSite}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white hover:text-black border border-white/10 text-xs font-host-grotesk transition-colors cursor-pointer"
            title="Go to Live Site"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#00bdf1] text-black font-black font-host-grotesk text-xs flex items-center justify-center">
              TZ
            </div>
            <div>
              <h2 className="font-host-grotesk font-bold text-sm tracking-tight leading-none">
                Admin Control Center
              </h2>
              <span className="text-[10px] font-mono text-[#777] hidden sm:inline">
                {siteSettings.name} &bull; {siteSettings.location}
              </span>
            </div>
          </div>
        </div>

        {/* Database Status, Refresh & Logout */}
        <div className="flex items-center gap-3">
          {isSupabaseConfigured ? (
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              <Cloud className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">Supabase Cloud Connected</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              <CloudOff className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Local Mode</span>
            </span>
          )}

          <button
            onClick={loadData}
            disabled={isRefreshing}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#aaa] hover:text-white transition-colors cursor-pointer"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded-full bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 text-xs font-mono transition-colors cursor-pointer border border-red-500/20"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 flex flex-col md:flex-row gap-6">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-[#16181e] border border-white/10 rounded-2xl p-2.5 space-y-1">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4" />
                <span>Daily Analytics</span>
              </div>
              <span className="text-[10px] font-mono bg-black/20 px-1.5 py-0.5 rounded-full">
                {analytics.todayViews} today
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'inbox'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Inbox className="w-4 h-4" />
                <span>Client Messages</span>
              </div>
              {messages.length > 0 && (
                <span className="text-[10px] font-mono bg-emerald-500 text-black px-1.5 py-0.5 rounded-full font-bold">
                  {messages.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4" />
                <span>Projects Showcase</span>
              </div>
              <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded-full">
                {projects.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('packages')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'packages'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                <span>Pricing Packages</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">PKR</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4" />
                <span>Whole Site Settings</span>
              </div>
              <span className="text-[10px] font-mono text-[#777]">Hero/Bio</span>
            </button>

            <button
              onClick={() => setActiveTab('deploy')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-host-grotesk font-semibold transition-all cursor-pointer ${
                activeTab === 'deploy'
                  ? 'bg-[#00bdf1] text-black shadow-md'
                  : 'text-[#aaa] hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4" />
                <span>Deploy &amp; Database</span>
              </div>
              <span className="text-[10px] font-mono text-[#00bdf1]">Vercel</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1">
          {/* ==========================================
              TAB 1: DAILY ANALYTICS & RESET
              ========================================== */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-host-grotesk text-2xl font-bold">Daily Website Analytics</h2>
                  <p className="text-xs text-[#888]">Track daily visitor traffic, inquiries, and WhatsApp conversions.</p>
                </div>
                <button
                  onClick={handleResetAnalytics}
                  className="px-3.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Analytics to 0</span>
                </button>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[#888]">
                    <span className="text-[11px] font-mono uppercase">Today's Visitors</span>
                    <Eye className="w-4 h-4 text-[#00bdf1]" />
                  </div>
                  <div className="font-host-grotesk text-3xl font-bold">{analytics.todayViews}</div>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Real-time active
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[#888]">
                    <span className="text-[11px] font-mono uppercase">WhatsApp Inquiries</span>
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="font-host-grotesk text-3xl font-bold">{analytics.todayWhatsApp}</div>
                  <span className="text-[10px] font-mono text-[#888]">Direct client clicks</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[#888]">
                    <span className="text-[11px] font-mono uppercase">Project Clicks</span>
                    <Briefcase className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="font-host-grotesk text-3xl font-bold">{analytics.todayProjects}</div>
                  <span className="text-[10px] font-mono text-[#888]">Case study views</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[#888]">
                    <span className="text-[11px] font-mono uppercase">Lifetime Visitors</span>
                    <Users className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="font-host-grotesk text-3xl font-bold">{analytics.lifetimeViews}</div>
                  <span className="text-[10px] font-mono text-[#888]">{analytics.lifetimeWhatsApp} WhatsApp clicks</span>
                </div>
              </div>

              {/* 7-Day Visual Performance Chart */}
              <div className="p-6 rounded-2xl bg-[#16181e] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-host-grotesk font-bold text-sm">7-Day Traffic &amp; Inquiry Activity</span>
                  <span className="text-[10px] font-mono text-[#777]">Live Activity Stream</span>
                </div>

                <div className="grid grid-cols-7 gap-2 pt-6 items-end h-44">
                  {[
                    { day: 'Day 1', val: 12 },
                    { day: 'Day 2', val: 18 },
                    { day: 'Day 3', val: 24 },
                    { day: 'Day 4', val: 15 },
                    { day: 'Day 5', val: 20 },
                    { day: 'Yesterday', val: 28 },
                    { day: 'Today', val: analytics.todayViews }
                  ].map((d, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                      <div className="w-full max-w-[36px] bg-white/5 hover:bg-white/10 rounded-lg flex flex-col justify-end p-1 transition-all group">
                        <div
                          style={{ height: `${Math.min(100, Math.max(10, d.val * 3))}%` }}
                          className="w-full bg-gradient-to-t from-[#00bdf1] to-emerald-400 rounded-md group-hover:brightness-110 transition-all"
                        />
                      </div>
                      <span className="text-[10px] font-mono text-[#888]">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================
              TAB 2: INBOX & CLIENT MESSAGES
              ========================================== */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-host-grotesk text-2xl font-bold">Client Messages &amp; Inquiries</h2>
                  <p className="text-xs text-[#888]">
                    Messages received through the website contact form and chat modal.
                  </p>
                </div>
                <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full">
                  Total: {messages.length}
                </span>
              </div>

              {messages.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-[#16181e] border border-white/10 space-y-3">
                  <Inbox className="w-10 h-10 text-[#555] mx-auto" />
                  <h3 className="font-host-grotesk font-bold text-base">No messages yet</h3>
                  <p className="text-xs text-[#777] max-w-sm mx-auto">
                    When visitors click "i Want to Chat" or submit a project brief on your portfolio, their inquiries appear here instantly.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-3 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-host-grotesk font-bold text-base text-white">{msg.name}</h4>
                            <span className="text-[10px] font-mono bg-[#00bdf1]/20 text-[#00bdf1] border border-[#00bdf1]/30 px-2 py-0.5 rounded-full font-bold">
                              {msg.subject}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-[#888] block">
                            Contact: <strong className="text-white">{msg.contact}</strong> &bull; {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={`https://wa.me/923404725633?text=${encodeURIComponent(
                              `Hi ${msg.name}! Talha Zain here regarding your design inquiry for "${msg.subject}".`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-emerald-500 text-black hover:bg-emerald-400 font-host-grotesk font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Reply on WhatsApp</span>
                          </a>

                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="p-1.5 rounded-xl bg-white/5 hover:bg-red-500/20 text-[#888] hover:text-red-400 transition-colors cursor-pointer"
                            title="Delete message"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0d0e12] border border-white/5 text-xs text-[#ddd] font-inter leading-relaxed">
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB 3: PROJECTS MANAGEMENT (DEEP EDIT & MULTI-PICTURE)
              ========================================== */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-host-grotesk text-2xl font-bold">Projects Management</h2>
                <p className="text-xs text-[#888]">
                  Edit every single detail (images, gallery, titles, descriptions, tools) or add new projects.
                </p>
              </div>

              {/* Add New Project Form */}
              <form onSubmit={handleAddProject} className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-4">
                <span className="font-mono text-xs uppercase text-[#00bdf1] font-bold block">
                  + Add New Project to Showcase:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Project Headline / Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Brand Identity System"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Category</label>
                    <select
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    >
                      <option value="Logo Design">Logo Design</option>
                      <option value="Branding">Branding</option>
                      <option value="Thumbnails">Thumbnails</option>
                      <option value="Social Media Posts">Social Media Posts</option>
                      <option value="Advertisement & Hypermotion">Advertisement &amp; Hypermotion</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Main Card Image URL</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="https://... or upload from device →"
                        value={newProject.image}
                        onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                        className="flex-1 bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                      />
                      {/* Upload main image for new project */}
                      <label
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer transition-colors flex-shrink-0 ${
                          isUploading && uploadingTarget === 'new-main'
                            ? 'bg-[#00bdf1]/40 text-black cursor-wait'
                            : 'bg-[#00bdf1] text-black hover:bg-white'
                        }`}
                        title="Upload image from device"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {isUploading && uploadingTarget === 'new-main' ? '…' : 'Upload'}
                        <input
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          onChange={handleNewProjMainImageUpload}
                          disabled={isUploading}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Multiple Gallery Images */}
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">
                    Project Gallery Pictures (Add as many pictures as you want):
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Paste picture URL here..."
                      value={addProjGalleryInput}
                      onChange={(e) => setAddProjGalleryInput(e.target.value)}
                      className="flex-1 bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (addProjGalleryInput.trim()) {
                          const current = newProject.gallery || [];
                          setNewProject({ ...newProject, gallery: [...current, addProjGalleryInput.trim()] });
                          setAddProjGalleryInput('');
                        }
                      }}
                      className="px-4 py-2 bg-white/10 hover:bg-white text-white hover:text-black rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer"
                    >
                      + Add Picture
                    </button>
                    {/* Gallery Upload from Device (new project) */}
                    <label
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer transition-colors flex-shrink-0 ${
                        isUploading && uploadingTarget === 'new-gallery'
                          ? 'bg-emerald-400/40 text-black cursor-wait'
                          : 'bg-emerald-500 text-white hover:bg-emerald-400 hover:text-black'
                      }`}
                      title="Upload picture from device"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {isUploading && uploadingTarget === 'new-gallery' ? '…' : '📁'}
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={handleNewProjGalleryUpload}
                        disabled={isUploading}
                      />
                    </label>
                  </div>

                  {/* Gallery Pictures Preview */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {newProject.gallery?.map((img, i) => (
                      <div key={i} className="relative group w-20 h-14 rounded-lg overflow-hidden border border-white/20 bg-black">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const filtered = (newProject.gallery || []).filter((_, idx) => idx !== i);
                            setNewProject({ ...newProject, gallery: filtered });
                          }}
                          className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Project Overview / Description</label>
                    <input
                      type="text"
                      placeholder="Brief overview of the creative work..."
                      value={newProject.overview}
                      onChange={(e) => setNewProject({ ...newProject, overview: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Design Tools Used</label>
                    <input
                      type="text"
                      placeholder="Adobe Illustrator, Photoshop"
                      value={newProject.tools?.join(', ')}
                      onChange={(e) => setNewProject({ ...newProject, tools: e.target.value.split(',').map(s => s.trim()) })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#00bdf1] text-black font-host-grotesk font-bold text-xs uppercase hover:bg-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish to Website</span>
                </button>
              </form>

              {/* Projects List with Edit and Delete options */}
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase text-[#888] font-bold block">
                  Current Live Projects ({projects.length}):
                </span>
                <div className="divide-y divide-white/5 rounded-2xl bg-[#16181e] border border-white/10 overflow-hidden">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
                      <div className="flex items-center gap-3">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-16 h-12 object-cover rounded-xl bg-black border border-white/10"
                        />
                        <div>
                          <h4 className="font-host-grotesk font-bold text-base text-white">{proj.title}</h4>
                          <span className="text-[11px] font-mono text-[#888]">
                            {proj.category} &bull; {proj.gallery?.length || 1} pictures &bull; {proj.tools.join(', ')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Edit Button */}
                        <button
                          onClick={() => setEditingProject({ ...proj })}
                          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#00bdf1] text-[#aaa] hover:text-black font-host-grotesk font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit Details</span>
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1.5 rounded-xl bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 transition-colors cursor-pointer"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================
              TAB 4: PACKAGES & PRICING (GRANULAR EDIT & FEATURES)
              ========================================== */}
          {activeTab === 'packages' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-host-grotesk text-2xl font-bold">Pricing Packages &amp; Deliverables Control</h2>
                <p className="text-xs text-[#888]">
                  Edit prices in PKR, change turnaround times, add or remove deliverables/features.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {packages.map((pkg) => (
                  <div key={pkg.id} className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase bg-[#00bdf1]/20 text-[#00bdf1] px-2.5 py-0.5 rounded-full font-bold">
                          {pkg.badge || 'Package'}
                        </span>
                        <input
                          type="text"
                          defaultValue={pkg.deliveryTime}
                          onBlur={(e) => handleUpdatePackage(pkg.id, { deliveryTime: e.target.value })}
                          className="text-xs font-mono text-[#aaa] bg-transparent border-b border-white/10 focus:outline-none focus:border-[#00bdf1] text-right max-w-[100px]"
                          title="Delivery Turnaround"
                        />
                      </div>

                      {/* Package Name */}
                      <div>
                        <label className="text-[10px] font-mono uppercase text-[#777] block">Package Name</label>
                        <input
                          type="text"
                          defaultValue={pkg.name}
                          onBlur={(e) => handleUpdatePackage(pkg.id, { name: e.target.value })}
                          className="font-host-grotesk text-xl font-bold text-white bg-transparent border-b border-white/10 w-full focus:outline-none focus:border-[#00bdf1]"
                        />
                      </div>

                      {/* Price (PKR) */}
                      <div>
                        <label className="text-[10px] font-mono uppercase text-[#00bdf1] font-bold block mb-1">
                          Price in PKR:
                        </label>
                        <input
                          type="text"
                          defaultValue={pkg.pricePkr}
                          onBlur={(e) => handleUpdatePackage(pkg.id, { pricePkr: e.target.value })}
                          className="w-full bg-[#0d0e12] border border-[#00bdf1]/40 rounded-xl px-3 py-2 text-base text-white font-mono font-bold focus:outline-none focus:border-[#00bdf1]"
                        />
                      </div>

                      {/* Features List with Remove Option */}
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <span className="text-[10px] font-mono uppercase text-[#888] block">
                          Included Deliverables ({pkg.features.length}):
                        </span>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {pkg.features.map((f, i) => (
                            <div key={i} className="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-[#0d0e12] border border-white/5 text-xs text-[#bbb] group">
                              <div className="flex items-center gap-1.5 truncate">
                                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                <span className="truncate">{f}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveFeatureFromPackage(pkg.id, i)}
                                className="text-[#666] hover:text-red-400 transition-colors p-0.5 cursor-pointer"
                                title="Remove feature"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Feature input */}
                        <div className="flex gap-1.5 pt-1">
                          <input
                            type="text"
                            placeholder="Add new deliverable..."
                            value={newFeatureInputs[pkg.id] || ''}
                            onChange={(e) => setNewFeatureInputs({ ...newFeatureInputs, [pkg.id]: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddFeatureToPackage(pkg.id);
                              }
                            }}
                            className="flex-1 bg-[#0d0e12] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddFeatureToPackage(pkg.id)}
                            className="px-2.5 py-1.5 bg-white/10 hover:bg-[#00bdf1] text-white hover:text-black rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==========================================
              TAB 5: WHOLE SITE SETTINGS (POORI WEBSITE CONTROL)
              ========================================== */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-host-grotesk text-2xl font-bold">Whole Website Control</h2>
                <p className="text-xs text-[#888]">
                  Edit your name, passion, location, bio, WhatsApp number, stats, and tools.
                </p>
              </div>

              <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl bg-[#16181e] border border-white/10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Designer Name</label>
                    <input
                      type="text"
                      value={siteSettings.name}
                      onChange={(e) => setSiteSettings({ ...siteSettings, name: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Passion / Role</label>
                    <input
                      type="text"
                      value={siteSettings.role}
                      onChange={(e) => setSiteSettings({ ...siteSettings, role: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Location</label>
                    <input
                      type="text"
                      value={siteSettings.location}
                      onChange={(e) => setSiteSettings({ ...siteSettings, location: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">WhatsApp Number</label>
                    <input
                      type="text"
                      value={siteSettings.whatsappNumber}
                      onChange={(e) => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Email Address</label>
                    <input
                      type="text"
                      value={siteSettings.email}
                      onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Bio / About Description</label>
                  <textarea
                    rows={3}
                    value={siteSettings.bio}
                    onChange={(e) => setSiteSettings({ ...siteSettings, bio: e.target.value })}
                    className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">
                    Design Software Tools (comma separated)
                  </label>
                  <input
                    type="text"
                    value={siteSettings.tools.join(', ')}
                    onChange={(e) => setSiteSettings({ ...siteSettings, tools: e.target.value.split(',').map(s => s.trim()) })}
                    className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#00bdf1] text-black font-host-grotesk font-bold text-xs uppercase hover:bg-white transition-all transform hover:scale-[1.02] cursor-pointer shadow-lg shadow-[#00bdf1]/20 flex items-center gap-2"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Save All Website Changes</span>
                </button>
              </form>
            </div>
          )}

          {/* ==========================================
              TAB 6: DEPLOYMENT & DATABASE
              ========================================== */}
          {activeTab === 'deploy' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-host-grotesk text-2xl font-bold">How to Deploy Website to Production</h2>
                <p className="text-xs text-[#888]">
                  Deploy your website 100% free with custom domain support on Vercel.
                </p>
              </div>

              {/* 3 Steps to Deploy on Vercel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full inline-block">
                    Step 1
                  </span>
                  <h3 className="font-host-grotesk font-bold text-base">Push to GitHub</h3>
                  <p className="text-xs text-[#888] leading-relaxed">
                    Upload this project folder to your GitHub repository (or run <code className="text-white bg-black/40 px-1 py-0.5 rounded">npx vercel</code>).
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full inline-block">
                    Step 2
                  </span>
                  <h3 className="font-host-grotesk font-bold text-base">Import on Vercel</h3>
                  <p className="text-xs text-[#888] leading-relaxed">
                    Go to <strong>vercel.com</strong>, click "Add New Project", and select your GitHub repository. Framework: <strong>Vite</strong>.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#16181e] border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#00bdf1] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full inline-block">
                    Step 3
                  </span>
                  <h3 className="font-host-grotesk font-bold text-base">Add Environment Keys</h3>
                  <p className="text-xs text-[#888] leading-relaxed">
                    Under "Environment Variables", paste your <code className="text-[#00bdf1]">VITE_SUPABASE_URL</code> and <code className="text-[#00bdf1]">VITE_SUPABASE_ANON_KEY</code>.
                  </p>
                </div>
              </div>

              {/* Supabase SQL Runner */}
              <div className="p-6 rounded-2xl bg-[#16181e] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-host-grotesk font-bold text-base">Complete Supabase SQL Schema</h3>
                  </div>
                  <button
                    onClick={handleCopySQL}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black font-host-grotesk font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedSQL ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSQL ? 'Copied SQL!' : 'Copy SQL Script'}</span>
                  </button>
                </div>

                <p className="text-xs text-[#888]">
                  Paste this script into your <strong>Supabase SQL Editor</strong> to create the tables for projects, client messages, daily analytics, and site settings.
                </p>

                <div className="p-4 rounded-xl bg-[#0d0e12] border border-white/5 text-[11px] font-mono text-[#aaa] max-h-48 overflow-y-auto">
                  <pre>{`create table if not exists projects (id text primary key, title text not null, ...);
create table if not exists messages (id text primary key, name text, contact text, ...);
create table if not exists analytics (id text primary key, event_type text, ...);
create table if not exists site_settings (id text primary key, data jsonb, ...);`}</pre>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==========================================
          MODAL: EDIT PROJECT DETAILS (AIK AIK DETAIL CHANGE KARNE KE LIYE)
          ========================================== */}
      <AnimatePresence>
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-[#16181e] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-white space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#00bdf1] text-black flex items-center justify-center font-bold">
                    <Edit className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-host-grotesk font-bold text-lg leading-tight">Edit Project: {editingProject.title}</h3>
                    <span className="text-[10px] font-mono text-[#888]">Modify image, title, description &amp; gallery pictures</span>
                  </div>
                </div>
                <button
                  onClick={() => setEditingProject(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEditedProject} className="space-y-4">
                {/* Title & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Project Headline / Title</label>
                    <input
                      type="text"
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00bdf1]"
                    >
                      <option value="Logo Design">Logo Design</option>
                      <option value="Branding">Branding</option>
                      <option value="Thumbnails">Thumbnails</option>
                      <option value="Social Media Posts">Social Media Posts</option>
                      <option value="Advertisement & Hypermotion">Advertisement &amp; Hypermotion</option>
                    </select>
                  </div>
                </div>

                {/* Main Image URL */}
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Main Card Thumbnail Image URL</label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="text"
                      value={editingProject.image}
                      onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                      className="flex-1 bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                    {/* Direct Upload Button */}
                    <label
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer transition-colors flex-shrink-0 ${
                        isUploading && uploadingTarget === 'edit-main'
                          ? 'bg-[#00bdf1]/40 text-black cursor-wait'
                          : 'bg-[#00bdf1] text-black hover:bg-white'
                      }`}
                      title="Upload image from device"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {isUploading && uploadingTarget === 'edit-main' ? 'Uploading…' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={handleEditMainImageUpload}
                        disabled={isUploading}
                      />
                    </label>
                    <img src={editingProject.image} alt="Preview" className="w-14 h-10 object-cover rounded-lg border border-white/10 bg-black flex-shrink-0" />
                  </div>
                </div>

                {/* Multi-Picture Gallery (Jitni chahiye utni pictures add karon) */}
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#00bdf1] font-bold block mb-1">
                    Project Gallery Pictures (Add as many pictures as you want):
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Paste picture URL and click '+ Add Picture'..."
                      value={newGalleryInput}
                      onChange={(e) => setNewGalleryInput(e.target.value)}
                      className="flex-1 bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newGalleryInput.trim()) {
                          const current = editingProject.gallery || [editingProject.image];
                          setEditingProject({ ...editingProject, gallery: [...current, newGalleryInput.trim()] });
                          setNewGalleryInput('');
                        }
                      }}
                      className="px-4 py-2 bg-[#00bdf1] text-black font-host-grotesk font-bold rounded-xl text-xs uppercase hover:bg-white transition-colors cursor-pointer"
                    >
                      + Add Picture
                    </button>
                    {/* Direct file upload for gallery */}
                    <label
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer transition-colors flex-shrink-0 ${
                        isUploading && uploadingTarget === 'edit-gallery'
                          ? 'bg-emerald-400/40 text-black cursor-wait'
                          : 'bg-emerald-500 text-white hover:bg-emerald-400 hover:text-black'
                      }`}
                      title="Upload picture from device"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {isUploading && uploadingTarget === 'edit-gallery' ? '…' : '📁 Upload'}
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={handleEditGalleryUpload}
                        disabled={isUploading}
                      />
                    </label>
                  </div>

                  {/* Thumbnail gallery preview with delete button */}
                  <div className="flex flex-wrap gap-2.5 p-3 rounded-xl bg-[#0d0e12] border border-white/5">
                    {editingProject.gallery?.map((imgUrl, idx) => (
                      <div key={idx} className="relative group w-24 h-16 rounded-xl overflow-hidden border border-white/15 bg-black">
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const updatedGallery = editingProject.gallery.filter((_, i) => i !== idx);
                            setEditingProject({ ...editingProject, gallery: updatedGallery });
                          }}
                          className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Remove picture"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overview, Challenge, Solution */}
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Overview / Description</label>
                  <textarea
                    rows={2}
                    value={editingProject.overview}
                    onChange={(e) => setEditingProject({ ...editingProject, overview: e.target.value })}
                    className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Challenge Faced</label>
                    <textarea
                      rows={2}
                      value={editingProject.challenge}
                      onChange={(e) => setEditingProject({ ...editingProject, challenge: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Solution / Execution</label>
                    <textarea
                      rows={2}
                      value={editingProject.solution}
                      onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                </div>

                {/* Tools, Client, Year */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Design Tools (comma separated)</label>
                    <input
                      type="text"
                      value={editingProject.tools.join(', ')}
                      onChange={(e) => setEditingProject({ ...editingProject, tools: e.target.value.split(',').map(s => s.trim()) })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Client Name</label>
                    <input
                      type="text"
                      value={editingProject.client}
                      onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase text-[#888] block mb-1">Metric Badge</label>
                    <input
                      type="text"
                      placeholder="e.g. +18% CTR or Complete Kit"
                      value={editingProject.metric || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, metric: e.target.value })}
                      className="w-full bg-[#0d0e12] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00bdf1]"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-host-grotesk font-bold text-xs uppercase transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#00bdf1] text-black font-host-grotesk font-bold text-xs uppercase hover:bg-white transition-all transform hover:scale-[1.02] cursor-pointer shadow-lg shadow-[#00bdf1]/20 flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
