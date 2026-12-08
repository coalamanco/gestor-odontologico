import { createClient } from "@supabase/supabase-js";

export async function authorizeClinicRequest(request: Request): Promise<boolean> {
  try {
    const token = /^Bearer ([^\s]+)$/i.exec(request.headers.get("authorization") || "")?.[1];
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!token || !url || !key) return false;
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: "Bearer " + token } } });
    const { data: { user }, error } = await client.auth.getUser(token);
    if (error || !user) return false;
    const { data, error: allowedError } = await client.rpc("is_allowed_user");
    return !allowedError && data === true;
  } catch {
    return false;
  }
}
