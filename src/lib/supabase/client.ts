"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./config";

export function createSupabaseBrowserClient() {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error("Thiếu cấu hình biến môi trường Supabase.");
  }
  return createBrowserClient(env.url, env.anonKey);
}
