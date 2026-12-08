import { createClient } from "@supabase/supabase-js";

export async function getAuthorizedClinicUser(request: Request): Promise<string | null> {
  try {
    const token = /^Bearer ([^\s]+)$/i.exec(request.headers.get("authorization") || "")?.[1];
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!token || !url || !key) return null;
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: "Bearer " + token } } });
    const { data: { user }, error } = await client.auth.getUser(token);
    if (error || !user) return null;
    const { data, error: allowedError } = await client.rpc("is_allowed_user");
    return !allowedError && data === true ? user.id : null;
  } catch {
    return null;
  }
}

export async function authorizeClinicRequest(request: Request): Promise<boolean> {
  return Boolean(await getAuthorizedClinicUser(request));
}
