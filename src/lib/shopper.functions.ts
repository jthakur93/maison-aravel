import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const token = z.string().uuid();
const line = z.object({ slug: z.string().max(60), finish: z.string().max(120), qty: z.number().int().min(1).max(10) });
const state = z.object({ bag: z.array(line).max(50), wishlist: z.array(z.string().max(60)).max(50) });

export const loadShopper = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin.from("shopper_states").select("bag, wishlist").eq("token", data.token).maybeSingle();
    if (error) { console.error("loadShopper", error.message); return { bag: [], wishlist: [] }; }
    const parsed = state.safeParse(row ?? { bag: [], wishlist: [] });
    return parsed.success ? parsed.data : { bag: [], wishlist: [] };
  });

export const saveShopper = createServerFn({ method: "POST" })
  .inputValidator((d) => state.extend({ token }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("shopper_states").upsert({ token: data.token, bag: data.bag, wishlist: data.wishlist, updated_at: new Date().toISOString() });
    if (error) console.error("saveShopper", error.message);
    return { ok: !error };
  });
