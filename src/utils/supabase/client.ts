// ─── MOCK VERSION — ganti sementara untuk tampilan tanpa Supabase ─── 
import { createMockSupabaseClient } from "./mock-client";

export function createClient() {
    return createMockSupabaseClient();
}