import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SHEET_URL = ""; // Google Apps Script web app URL, filled in later

const opt = (max: number) => z.string().trim().max(max).optional();
export const leadSchema = z.object({
  kind: z.enum(["consultation", "quote", "brochure", "callback", "newsletter", "order", "chat"]),
  name: opt(100),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{6,17}$/).optional().or(z.literal("")),
  city: opt(80),
  collection: opt(40),
  message: opt(2000),
  details: z.record(z.string(), z.unknown()).optional(),
}).refine((d) => d.kind === "newsletter" ? !!d.email : !!(d.phone || d.email), { message: "Phone or email required" });

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({
      kind: data.kind, name: data.name || null, email: data.email || null, phone: data.phone || null,
      city: data.city || null, collection: data.collection || null, message: data.message || null,
      details: (data.details ?? {}) as never,
    });
    if (error) { console.error("submitLead", error.message); throw new Error("Could not save your request. Please try again."); }
    if (SHEET_URL) {
      try {
        const SHEET_SECRET = process.env['SHEET_SECRET'];
        await fetch(SHEET_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ ...data, secret: SHEET_SECRET }),
          signal: AbortSignal.timeout(5000),
        });
      } catch (e) {
        console.error("sheet sync failed", e);
      }
    }
    return { ok: true };
  });
