const projectUrl = 'https://bwrixlbeuneyawmzcrvz.supabase.co';
const publishableKey = 'sb_publishable_sZjENtkmZaSv6CHNNrmzqQ_Q-bELL-j';

export const SUPABASE_URL = (import.meta.env?.VITE_SUPABASE_URL ?? projectUrl).trim().replace(/\/+$/, '');
export const SUPABASE_PUBLISHABLE_KEY = (import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ?? publishableKey).trim();
