import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) })).min(1).max(30),
});

export const askConcierge = createServerFn({ method: "POST" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }) => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const { PRODUCTS, COLLECTIONS } = await import("./catalog");
    const { PHONE_DISPLAY } = await import("./contact");
    const catalog = PRODUCTS.map((p) => `${p.name} (${p.type}, ${p.material}, collection ${p.collection ?? "—"}, ₹${p.price.toLocaleString("en-IN")}, ${p.dimensions.w}x${p.dimensions.d}x${p.dimensions.h}cm, made to order in ${p.leadWeeks} weeks)`).join("\n");
    const cols = COLLECTIONS.map((c) => `${c.name}: ${c.blurb}`).join("\n");
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: `You are the Maison Aravel concierge, a warm, concise luxury furniture adviser for shoppers in India. Answer in 2-5 short sentences using markdown sparingly. Only recommend pieces from this catalogue:\n${catalog}\n\nCollections:\n${cols}\n\nServices: complimentary white-glove delivery and installation across India; bespoke sizes, finishes and fabrics; free design consultations at our Bengaluru, Mumbai and Delhi ateliers, at home or by video; downloadable brochures for each collection; custom quotes. Phone/WhatsApp: ${PHONE_DISPLAY}.\nYour goal is to help and, when the shopper shows interest (pricing, bespoke, a room project, delivery, visiting), invite them to share their name and phone number so a designer can call back with a tailored quote — mention they can tap "Request a call back" below the chat. Never invent discounts, reviews, ratings, awards, stock levels or policies not stated here; if unsure, offer a designer call back.`,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      let text = "";
      for await (const ev of stream) if (ev.type === "response.output_text.delta") text += ev.delta;
      return { reply: text.trim() };
    } catch (e) {
      if (e instanceof GatewayError) console.error("concierge", e.code, e.ids); else console.error("concierge", e);
      return { reply: "", error: "I'm unable to reply just now — please request a call back or message us on WhatsApp." };
    }
  });
