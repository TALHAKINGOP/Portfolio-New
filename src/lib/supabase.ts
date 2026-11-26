import { createClient } from '@supabase/supabase-js';
import { ProjectItem, PackageItem, MOVING_PROJECTS, PACKAGES_DATA, TALHA_INFO, DESIGN_STACK } from '../data/portfolioData';

// Vite environment variables
const metaEnv = (import.meta as any).env || {};
const supabaseUrl = metaEnv.VITE_SUPABASE_URL || 'https://tlmllrgmjxpwhahdhcfh.supabase.co';
const supabaseAnonKey = metaEnv.VITE_SUPABASE_ANON_KEY || 'sb_publishable_Ldrtqa1a-AIRS_78EF500Q_2dcYpgLc';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-project.supabase.co'
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface MessageItem {
  id: string;
  name: string;
  contact: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

export interface SiteSettings {
  name: string;
  role: string;
  location: string;
  tagline: string;
  bio: string;
  whatsappNumber: string;
  email: string;
  stats: Array<{ label: string; value: string }>;
  tools: string[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: TALHA_INFO.name,
  role: TALHA_INFO.role,
  location: TALHA_INFO.location,
  tagline: TALHA_INFO.tagline,
  bio: TALHA_INFO.bio,
  whatsappNumber: TALHA_INFO.whatsappNumber,
  email: TALHA_INFO.email,
  stats: TALHA_INFO.stats,
  tools: DESIGN_STACK
};

/**
 * Fetch all projects from Supabase DB, falling back to localStorage or default projects
 */
export async function getLiveProjects(): Promise<ProjectItem[]> {
  if (!supabase) {
    const local = localStorage.getItem('talha_custom_projects');
    return local ? JSON.parse(local) : MOVING_PROJECTS;
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error, falling back to local:', error.message);
      const local = localStorage.getItem('talha_custom_projects');
      return local ? JSON.parse(local) : MOVING_PROJECTS;
    }

    if (data && data.length > 0) {
      return data.map((item: any) => ({
        id: item.id || `proj-${Date.now()}`,
        slug: item.slug || item.title?.toLowerCase().replace(/\s+/g, '-') || 'project',
        title: item.title,
        category: item.category || 'Graphic Design',
        pill: item.pill || 'Showcase',
        image: item.image,
        gallery: item.gallery || [item.image],
        tags: item.tags || ['Design'],
        tools: item.tools || ['Adobe Illustrator', 'Photoshop'],
        fileType: item.file_type || item.fileType || 'AI',
        fileSize: item.file_size || item.fileSize || '10 MB',
        client: item.client || 'Client',
        year: item.year || '2026',
        overview: item.overview || '',
        challenge: item.challenge || '',
        solution: item.solution || '',
        metric: item.metric || 'Delivered',
        liveUrl: item.live_url || item.liveUrl || ''
      }));
    }

    const local = localStorage.getItem('talha_custom_projects');
    return local ? JSON.parse(local) : MOVING_PROJECTS;
  } catch (err) {
    console.error('Error fetching from Supabase:', err);
    return MOVING_PROJECTS;
  }
}

/**
 * Insert or update a project in Supabase DB
 */
export async function insertProject(project: ProjectItem): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    const fullPayload: any = {
      id: project.id,
      slug: project.slug,
      title: project.title,
      category: project.category,
      pill: project.pill,
      image: project.image,
      gallery: project.gallery,
      tags: project.tags,
      tools: project.tools,
      file_type: project.fileType,
      file_size: project.fileSize,
      client: project.client,
      year: project.year,
      overview: project.overview,
      challenge: project.challenge,
      solution: project.solution,
      metric: project.metric,
      live_url: project.liveUrl
    };

    let { error } = await supabase.from('projects').upsert([fullPayload]);

    if (error) {
      console.warn('Full schema upsert failed, retrying with core columns:', error.message);
      const corePayload = {
        id: project.id,
        title: project.title,
        category: project.category,
        image: project.image,
        tools: project.tools,
        overview: project.overview
      };
      const retryResult = await supabase.from('projects').upsert([corePayload]);
      if (retryResult.error) {
        console.error('Failed to insert project into Supabase:', retryResult.error);
        return false;
      }
    }

    return true;
  } catch (err) {
    console.error('Error inserting project into Supabase:', err);
    return false;
  }
}

/**
 * Delete a project from Supabase DB
 */
export async function deleteProjectDB(id: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  try {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      console.error('Failed to delete project in Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error deleting project in Supabase:', err);
    return false;
  }
}

/**
 * Fetch packages from Supabase DB
 */
export async function getLivePackages(): Promise<PackageItem[]> {
  if (!supabase) {
    const local = localStorage.getItem('talha_custom_packages');
    return local ? JSON.parse(local) : PACKAGES_DATA;
  }

  try {
    const { data, error } = await supabase.from('packages').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) {
      const local = localStorage.getItem('talha_custom_packages');
      return local ? JSON.parse(local) : PACKAGES_DATA;
    }

    return data.map((item: any) => ({
      id: item.id,
      name: item.name,
      badge: item.badge,
      popular: item.popular,
      pricePkr: item.price_pkr || item.pricePkr,
      usdEquivalent: item.usd_equivalent || item.usdEquivalent || '$45 USD',
      description: item.description,
      features: item.features || [],
      deliveryTime: item.delivery_time || item.deliveryTime || '3-5 Days',
      revisions: item.revisions || 'Unlimited',
      whatsappMessage: item.whatsapp_message || item.whatsappMessage || ''
    }));
  } catch (err) {
    console.error('Error fetching packages from Supabase:', err);
    return PACKAGES_DATA;
  }
}

/**
 * Save incoming message from website contact / chat modal
 */
export async function saveMessage(msg: Omit<MessageItem, 'id' | 'createdAt' | 'status'>): Promise<MessageItem> {
  const newMsg: MessageItem = {
    id: `msg-${Date.now()}`,
    ...msg,
    createdAt: new Date().toISOString(),
    status: 'unread'
  };

  // 1. Save to LocalStorage immediately
  const saved = localStorage.getItem('talha_client_messages');
  const list: MessageItem[] = saved ? JSON.parse(saved) : [];
  const updated = [newMsg, ...list];
  localStorage.setItem('talha_client_messages', JSON.stringify(updated));

  // 2. Save to Supabase if configured
  if (supabase) {
    try {
      await supabase.from('messages').insert([{
        id: newMsg.id,
        name: newMsg.name,
        contact: newMsg.contact,
        subject: newMsg.subject,
        message: newMsg.message,
        status: newMsg.status,
        created_at: newMsg.createdAt
      }]);
    } catch (err) {
      console.warn('Could not insert message into Supabase:', err);
    }
  }

  return newMsg;
}

/**
 * Fetch all client inquiries / messages
 */
export async function getLiveMessages(): Promise<MessageItem[]> {
  const localSaved = localStorage.getItem('talha_client_messages');
  const localList: MessageItem[] = localSaved ? JSON.parse(localSaved) : [];

  if (!supabase) return localList;

  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return localList;
    }

    return data.map((d: any) => ({
      id: d.id,
      name: d.name,
      contact: d.contact,
      subject: d.subject,
      message: d.message,
      createdAt: d.created_at || d.createdAt,
      status: d.status || 'unread'
    }));
  } catch (err) {
    return localList;
  }
}

/**
 * Delete a message
 */
export async function deleteMessageDB(id: string): Promise<void> {
  const localSaved = localStorage.getItem('talha_client_messages');
  if (localSaved) {
    const list: MessageItem[] = JSON.parse(localSaved);
    localStorage.setItem('talha_client_messages', JSON.stringify(list.filter(m => m.id !== id)));
  }

  if (supabase) {
    try {
      await supabase.from('messages').delete().eq('id', id);
    } catch (err) {
      console.error(err);
    }
  }
}

/**
 * Track an analytics event (page view, whatsapp click, project view)
 */
export async function trackAnalyticsEvent(eventType: 'page_view' | 'whatsapp_click' | 'project_click', details?: string) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const key = `talha_analytics_${today}`;
    const raw = localStorage.getItem(key);
    const data = raw ? JSON.parse(raw) : { views: 0, whatsapp: 0, projects: 0 };

    if (eventType === 'page_view') data.views += 1;
    if (eventType === 'whatsapp_click') data.whatsapp += 1;
    if (eventType === 'project_click') data.projects += 1;

    localStorage.setItem(key, JSON.stringify(data));

    // Also track in lifetime stats
    const lifetimeRaw = localStorage.getItem('talha_lifetime_analytics');
    const lifetime = lifetimeRaw ? JSON.parse(lifetimeRaw) : { views: 342, whatsapp: 48, projects: 189 };
    if (eventType === 'page_view') lifetime.views += 1;
    if (eventType === 'whatsapp_click') lifetime.whatsapp += 1;
    if (eventType === 'project_click') lifetime.projects += 1;
    localStorage.setItem('talha_lifetime_analytics', JSON.stringify(lifetime));

    if (supabase) {
      try {
        await supabase.from('analytics').insert([{
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          event_type: eventType,
          details: details || '',
          created_at: new Date().toISOString()
        }]);
      } catch (e) {
        // Silently catch analytics insert errors
      }
    }
  } catch (err) {
    // Analytics shouldn't break the app
  }
}

/**
 * Get Analytics Summary for Dashboard
 */
export function getAnalyticsSummary() {
  const today = new Date().toISOString().slice(0, 10);
  const key = `talha_analytics_${today}`;
  const raw = localStorage.getItem(key);
  const todayData = raw ? JSON.parse(raw) : { views: 0, whatsapp: 0, projects: 0 };

  const lifetimeRaw = localStorage.getItem('talha_lifetime_analytics');
  const lifetime = lifetimeRaw ? JSON.parse(lifetimeRaw) : { views: 0, whatsapp: 0, projects: 0 };

  return {
    todayViews: todayData.views ?? 0,
    todayWhatsApp: todayData.whatsapp ?? 0,
    todayProjects: todayData.projects ?? 0,
    lifetimeViews: lifetime.views ?? 0,
    lifetimeWhatsApp: lifetime.whatsapp ?? 0,
    lifetimeProjects: lifetime.projects ?? 0,
  };
}

/**
 * Reset all Analytics data
 */
export function resetAnalyticsData() {
  const today = new Date().toISOString().slice(0, 10);
  localStorage.setItem(`talha_analytics_${today}`, JSON.stringify({ views: 0, whatsapp: 0, projects: 0 }));
  localStorage.setItem('talha_lifetime_analytics', JSON.stringify({ views: 0, whatsapp: 0, projects: 0 }));
  return {
    todayViews: 0,
    todayWhatsApp: 0,
    todayProjects: 0,
    lifetimeViews: 0,
    lifetimeWhatsApp: 0,
    lifetimeProjects: 0,
  };
}

/**
 * Site Settings (Full Website Control)
 */
export async function getLiveSiteSettings(): Promise<SiteSettings> {
  const local = localStorage.getItem('talha_site_settings');
  if (local) {
    try {
      return JSON.parse(local);
    } catch (e) {}
  }

  if (supabase) {
    try {
      const { data, error } = await supabase.from('site_settings').select('data').eq('id', 'main').single();
      if (!error && data?.data) {
        localStorage.setItem('talha_site_settings', JSON.stringify(data.data));
        return data.data;
      }
    } catch (e) {}
  }

  return DEFAULT_SITE_SETTINGS;
}

/**
 * Upload a file (image/video) directly to Supabase Storage → portfolio-images bucket
 * Returns the public URL of the uploaded file, or null on error.
 * PREREQUISITE: Create a 'portfolio-images' bucket in Supabase Dashboard → Storage → New bucket (set to Public)
 */
export async function uploadFileToStorage(file: File): Promise<string | null> {
  if (!supabase) {
    console.warn('Supabase not configured — cannot upload file.');
    return null;
  }

  try {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('portfolio-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type
      });

    if (uploadError) {
      console.error('Upload error:', uploadError.message);
      return null;
    }

    const { data: urlData } = supabase.storage
      .from('portfolio-images')
      .getPublicUrl(fileName);

    return urlData?.publicUrl ?? null;
  } catch (err) {
    console.error('Error uploading file to Supabase Storage:', err);
    return null;
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<boolean> {
  localStorage.setItem('talha_site_settings', JSON.stringify(settings));

  if (supabase) {
    try {
      await supabase.from('site_settings').upsert([{
        id: 'main',
        data: settings,
        updated_at: new Date().toISOString()
      }]);
    } catch (e) {
      console.warn('Could not save settings to Supabase:', e);
    }
  }

  return true;
}
