// ─── MOCK VERSION — ganti sementara untuk tampilan tanpa Supabase ───
import { createMockSupabaseClient } from "./mock-client";

export async function createClient(_admin?: boolean) {
    return createMockSupabaseClient();
}