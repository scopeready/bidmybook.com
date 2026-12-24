// The statement reader's engine is a paid product. It is not in this repo or in
// the site's files: the database returns it only for an active access code.
import { rpc } from './supabase'

const KEY = 'bmb_tool_code'
export const savedCode = () => { try { return localStorage.getItem(KEY) || '' } catch { return '' } }
export const forgetCode = () => { try { localStorage.removeItem(KEY) } catch { /* private mode */ } }

/* resolves to the engine module, or null when the code is not valid */
export async function openStatementReader(code) {
  const source = await rpc('bmb_open_tool', { p_code: code, p_name: 'statement-reader' })
  if (!source) return null
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
  try {
    const engine = await import(/* @vite-ignore */ url)
    try { localStorage.setItem(KEY, code) } catch { /* private mode */ }
    return engine
  } finally { URL.revokeObjectURL(url) }
}
