// 공통: Supabase 클라이언트
const C = window.WF_CONFIG;
const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
const $ = id => document.getElementById(id);
const say = (el, text, cls) => { el.className = 'msg ' + (cls || ''); el.textContent = text; };
const store = { get(k){ try { return localStorage.getItem(k); } catch(_) { return null; } },
                set(k,v){ try { localStorage.setItem(k,v); } catch(_) {} } };
