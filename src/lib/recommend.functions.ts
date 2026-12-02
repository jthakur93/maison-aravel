import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  room: z.enum(["living", "bedroom", "dining", "study", "outdoor", "decor"]),
  style: z.enum(["milano", "kyoto", "mysore", "any"]),
  budget: z.number().int().min(10000).max(5000000),
  notes: z.string().trim().max(300).default(""),
});

export type Recommendation = { intro: string; picks: { slug: string; reason: string }[]; error?: string };

export const recommendPieces = createServerFn({ method: "POST" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }): Promise<Recommendation> => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const { PRODUCTS } = await import("./catalog");
    const catalog = PRODUCTS.map((p) => `${p.slug} | ${p.name} | ${p.type} | room:${p.room} | collection:${p.collection ?? "none"} | ${p.material} | INR ${p.price}`).join("\n");
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "You are a quiet, knowledgeable design adviser for Maison Aravel, a luxury furniture atelier in India. Recommend 2-4 pieces ONLY from the catalogue given, using exact slugs. Keep the combined price of the picks within the budget. Prefer the shopper's room and style but you may add a complementary piece from another room. Reasons are one elegant sentence each, under 25 words. The intro is one sentence. Never mention discounts, reviews or ratings.",
        input: [
          {
            role: "user",
            content: `Catalogue:\n${catalog}\n\nShopper: room=${data.room}; style=${data.style}; total budget INR ${data.budget}; notes: ${data.notes || "none"}`,
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "recommendation",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["intro", "picks"],
              properties: {
                intro: { type: "string" },
                picks: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["slug", "reason"],
                    properties: { slug: { type: "string" }, reason: { type: "string" } },
                  },
                },
              },
            },
          },
        },
      });
      let text = "";
      for await (const ev of stream) {
        if (ev.type === "response.output_text.delta") text += ev.delta;
      }
      const parsed = JSON.parse(text) as Recommendation;
      const valid = new Set(PRODUCTS.map((p) => p.slug));
      const picks = parsed.picks.filter((p) => valid.has(p.slug)).slice(0, 4);
      return { intro: parsed.intro, picks };
    } catch (e) {
      if (e instanceof GatewayError) console.error("recommend gateway error", e.code, e.ids);
      else console.error("recommend error", e);
      return { intro: "", picks: [], error: "Our adviser is unavailable just now. Please try again in a moment." };
    }
  });
