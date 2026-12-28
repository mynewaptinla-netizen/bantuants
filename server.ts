import "dotenv/config";
import crypto from "crypto";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import {
  FREE_SHIPPING_THRESHOLD_USD,
  MEMBERSHIP_DISCOUNT_BY_TIER,
  SHOP_CATALOG_ITEMS,
  STANDARD_SHIPPING_FEE_USD,
} from "./src/data/shopCatalogData";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_NAME = "gemini-4-hydrogen";
const SQUARE_API_VERSION = "2026-12-16";

type SquareEnv = "production" | "sandbox";

interface SquareConfig {
  configured: boolean;
  environment: SquareEnv;
  baseUrl: string;
  accessToken: string;
  applicationId: string;
  locationId: string;
}

function getSquareConfig(): SquareConfig {
  const accessToken = (process.env.SQUARE_ACCESS_TOKEN || "").trim();
  const locationId = (process.env.SQUARE_LOCATION_ID || "").trim();
  const applicationId = (process.env.SQUARE_APPLICATION_ID || "").trim();
  const rawEnv = (process.env.SQUARE_ENVIRONMENT || "production")
    .trim()
    .toLowerCase();
  const environment: SquareEnv = rawEnv === "sandbox" ? "sandbox" : "production";
  const baseUrl =
    environment === "sandbox"
      ? "https://connect.squareupsandbox.com"
      : "https://connect.squareup.com";

  return {
    configured: accessToken.length > 0,
    environment,
    baseUrl,
    accessToken,
    applicationId,
    locationId,
  };
}

async function squareFetch<T>(
  cfg: SquareConfig,
  endpointPath: string,
  options: { method?: "GET" | "POST"; body?: unknown } = {}
): Promise<T> {
  const resp = await fetch(`${cfg.baseUrl}${endpointPath}`, {
    method: options.method || "GET",
    headers: {
      "Square-Version": SQUARE_API_VERSION,
      Authorization: `Bearer ${cfg.accessToken}`,
      "Content-Type": "application/json",
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const data = (await resp.json().catch(() => ({}))) as T & {
    errors?: Array<{ detail?: string; code?: string }>;
  };

  if (!resp.ok) {
    const detail =
      data?.errors?.[0]?.detail ||
      data?.errors?.[0]?.code ||
      `Square API request failed (${resp.status})`;
    const err = new Error(detail) as Error & { status?: number };
    err.status = resp.status >= 400 && resp.status < 600 ? resp.status : 502;
    throw err;
  }

  return data;
}

async function resolveSquareLocation(
  cfg: SquareConfig
): Promise<{ locationId: string; locationName?: string }> {
  if (cfg.locationId) {
    return { locationId: cfg.locationId };
  }
  const locationsData = await squareFetch<{
    locations?: Array<{ id?: string; name?: string; status?: string }>;
  }>(cfg, "/v2/locations");

  const active =
    locationsData.locations?.find((l) => l.status === "ACTIVE" && l.id) ||
    locationsData.locations?.find((l) => Boolean(l.id));

  if (!active?.id) {
    const err = new Error(
      "No active Square location found. Add SQUARE_LOCATION_ID in Settings > Secrets."
    ) as Error & { status?: number };
    err.status = 400;
    throw err;
  }

  return { locationId: active.id, locationName: active.name };
}

function isAllowedSquareCheckoutUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === "square.link" ||
      host.endsWith(".square.link") ||
      host === "squareup.com" ||
      host.endsWith(".squareup.com") ||
      host === "squareupsandbox.com" ||
      host.endsWith(".squareupsandbox.com") ||
      host === "square.site" ||
      host.endsWith(".square.site")
    );
  } catch {
    return false;
  }
}

function resolveAppOrigin(req: express.Request): string | null {
  const envUrl = (process.env.APP_URL || "").trim();
  if (envUrl && envUrl !== "MY_APP_URL") {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // Fall back to request headers below
    }
  }
  const host = (req.get("x-forwarded-host") || req.get("host") || "").trim();
  if (!host || /[^a-zA-Z0-9.:-]/.test(host)) return null;
  const proto =
    req.get("x-forwarded-proto") === "https" || req.secure ? "https" : "http";
  return `${proto}://${host}`;
}

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Add it in the Settings > Secrets panel to enable AI draft enhancement."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/square/status", async (req, res) => {
    const cfg = getSquareConfig();
    // Visitors only learn whether checkout is ready. Setup details go to the owner view.
    if (req.query.studio !== "1") {
      res.json({ configured: cfg.configured });
      return;
    }
    if (!cfg.configured) {
      res.json({
        configured: false,
        environment: cfg.environment,
        hasApplicationId: cfg.applicationId.length > 0,
        hasLocationId: cfg.locationId.length > 0,
      });
      return;
    }

    try {
      const resolved = await resolveSquareLocation(cfg);
      res.json({
        configured: true,
        environment: cfg.environment,
        hasApplicationId: cfg.applicationId.length > 0,
        hasLocationId: resolved.locationId.length > 0,
        locationName: resolved.locationName || null,
      });
    } catch (error) {
      res.json({
        configured: false,
        environment: cfg.environment,
        hasApplicationId: cfg.applicationId.length > 0,
        hasLocationId: cfg.locationId.length > 0,
        error:
          error instanceof Error
            ? error.message
            : "Square credentials could not be verified.",
      });
    }
  });

  app.get("/api/square/catalog", async (_req, res) => {
    const cfg = getSquareConfig();
    if (!cfg.configured) {
      res.json({ synced: false, items: [] });
      return;
    }

    try {
      const catalog = await squareFetch<{
        objects?: Array<{
          id?: string;
          type?: string;
          item_data?: {
            name?: string;
            description?: string;
            variations?: Array<{
              id?: string;
              item_variation_data?: {
                name?: string;
                sku?: string;
                price_money?: { amount?: number; currency?: string };
              };
            }>;
          };
        }>;
      }>(cfg, "/v2/catalog/search", {
        method: "POST",
        body: {
          object_types: ["ITEM"],
          limit: 50,
        },
      });

      const syncedItems = (catalog.objects || [])
        .filter((obj) => obj.type === "ITEM" && obj.item_data)
        .map((obj) => {
          const variations = (obj.item_data?.variations || []).map((v) => ({
            variationId: v.id || "",
            name: v.item_variation_data?.name || "",
            sku: v.item_variation_data?.sku || "",
            priceUsd:
              typeof v.item_variation_data?.price_money?.amount === "number"
                ? Math.round(v.item_variation_data.price_money.amount) / 100
                : null,
          }));
          return {
            catalogId: obj.id || "",
            name: obj.item_data?.name || "",
            variations,
          };
        });

      res.json({ synced: true, items: syncedItems });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not read Square catalog.";
      const status =
        typeof (error as { status?: number })?.status === "number"
          ? (error as { status: number }).status
          : 502;
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/square/checkout", async (req, res) => {
    try {
      const cfg = getSquareConfig();
      if (!cfg.configured) {
        res.status(503).json({
          error:
            "Square checkout is not connected yet. Add SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID in Settings > Secrets.",
        });
        return;
      }

      const {
        items,
        customerName,
        customerEmail,
        shippingAddress,
        membershipTierId,
      } = req.body ?? {};

      if (!Array.isArray(items) || items.length === 0 || items.length > 25) {
        res
          .status(400)
          .json({ error: "Provide between 1 and 25 cart items for checkout." });
        return;
      }

      const cleanName =
        typeof customerName === "string" ? customerName.trim() : "";
      const cleanEmail =
        typeof customerEmail === "string" ? customerEmail.trim() : "";
      const cleanAddress =
        typeof shippingAddress === "string" ? shippingAddress.trim() : "";

      if (cleanName.length < 2 || cleanName.length > 120) {
        res.status(400).json({ error: "Enter your full name for delivery." });
        return;
      }
      if (
        cleanEmail.length > 200 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
      ) {
        res
          .status(400)
          .json({ error: "Enter a valid email address for your receipt." });
        return;
      }
      if (cleanAddress.length < 5 || cleanAddress.length > 400) {
        res.status(400).json({
          error: "Enter a complete shipping address, city, and postal code.",
        });
        return;
      }

      const catalogMap = new Map(SHOP_CATALOG_ITEMS.map((p) => [p.id, p]));
      const lineItems: Array<{
        name: string;
        variation_name: string;
        quantity: string;
        base_price_money: { amount: number; currency: "USD" };
        note: string;
      }> = [];
      const summaryItems: Array<{
        name: string;
        size: string;
        quantity: number;
        unitPrice: number;
      }> = [];

      let subtotalCents = 0;

      for (const rawItem of items) {
        const productId =
          typeof rawItem?.productId === "string" ? rawItem.productId : "";
        const size = typeof rawItem?.size === "string" ? rawItem.size.trim() : "";
        const quantity = Number(rawItem?.quantity);

        const product = catalogMap.get(productId);
        if (!product || !product.inStock) {
          res.status(400).json({
            error: `Invalid or unavailable catalog item: ${productId}`,
          });
          return;
        }
        if (!size || !product.sizes.includes(size)) {
          res.status(400).json({
            error: `Invalid size selected for ${product.name}.`,
          });
          return;
        }
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
          res.status(400).json({
            error: `Invalid quantity for ${product.name}.`,
          });
          return;
        }

        const unitPriceCents = Math.round(product.price * 100);
        subtotalCents += unitPriceCents * quantity;

        lineItems.push({
          name: product.name,
          variation_name: size,
          quantity: String(quantity),
          base_price_money: {
            amount: unitPriceCents,
            currency: "USD",
          },
          note: `SKU ${product.sku} · Size ${size}`,
        });

        summaryItems.push({
          name: product.name,
          size,
          quantity,
          unitPrice: product.price,
        });
      }

      const tierKey =
        typeof membershipTierId === "string" &&
        membershipTierId in MEMBERSHIP_DISCOUNT_BY_TIER
          ? (membershipTierId as keyof typeof MEMBERSHIP_DISCOUNT_BY_TIER)
          : null;
      const tierInfo = tierKey ? MEMBERSHIP_DISCOUNT_BY_TIER[tierKey] : null;
      const discountPct = tierInfo ? tierInfo.shopDiscountPct : 0;
      const memberDiscountCents = Math.round(
        subtotalCents * (discountPct / 100)
      );
      const afterDiscountCents = Math.max(
        0,
        subtotalCents - memberDiscountCents
      );
      const shippingCents =
        afterDiscountCents === 0 ||
        afterDiscountCents >= FREE_SHIPPING_THRESHOLD_USD * 100
          ? 0
          : STANDARD_SHIPPING_FEE_USD * 100;
      const totalCents = afterDiscountCents + shippingCents;

      const { locationId } = await resolveSquareLocation(cfg);
      const orderNumber = `BATC-${crypto.randomInt(1000, 9999)}`;
      const origin = resolveAppOrigin(req);

      const squareBody: Record<string, unknown> = {
        idempotency_key: crypto.randomUUID(),
        order: {
          location_id: locationId,
          reference_id: orderNumber,
          line_items: lineItems,
          ...(discountPct > 0 && tierInfo
            ? {
                discounts: [
                  {
                    uid: "batc-member-tier",
                    name: `${tierInfo.name} (${discountPct}% Off)`,
                    type: "FIXED_PERCENTAGE",
                    percentage: String(discountPct),
                    scope: "ORDER",
                  },
                ],
              }
            : {}),
        },
        checkout_options: {
          ask_for_shipping_address: true,
          ...(origin
            ? {
                redirect_url: `${origin}/?square_order_ref=${encodeURIComponent(
                  orderNumber
                )}`,
              }
            : {}),
          ...(shippingCents > 0
            ? {
                shipping_fee: {
                  name: "Worldwide Courier Shipping",
                  charge: {
                    amount: shippingCents,
                    currency: "USD",
                  },
                },
              }
            : {}),
        },
        pre_populated_data: {
          buyer_email: cleanEmail,
        },
      };

      const sqResult = await squareFetch<{
        payment_link?: {
          id?: string;
          url?: string;
          long_url?: string;
          order_id?: string;
        };
      }>(cfg, "/v2/online-checkout/payment-links", {
        method: "POST",
        body: squareBody,
      });

      const checkoutUrl =
        sqResult.payment_link?.url || sqResult.payment_link?.long_url || "";
      const squareOrderId = sqResult.payment_link?.order_id || "";
      const squarePaymentLinkId = sqResult.payment_link?.id || "";

      if (!checkoutUrl || !isAllowedSquareCheckoutUrl(checkoutUrl)) {
        res.status(502).json({
          error: "Square returned an unexpected checkout URL.",
        });
        return;
      }

      res.json({
        order: {
          orderNumber,
          createdAt: new Date().toISOString(),
          customerName: cleanName,
          customerEmail: cleanEmail,
          shippingAddress: cleanAddress,
          items: summaryItems,
          subtotal: Math.round(subtotalCents / 100),
          memberDiscount: Math.round(memberDiscountCents / 100),
          shipping: Math.round(shippingCents / 100),
          total: Math.round(totalCents / 100),
          paymentProvider: "square",
          squareOrderId,
          squarePaymentLinkId,
          checkoutUrl,
          status: "pending_payment",
        },
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to initialize Square checkout.";
      const status =
        typeof (error as { status?: number })?.status === "number"
          ? (error as { status: number }).status
          : 500;
      console.error("Square checkout error:", message);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  app.post("/api/square/verify-order", async (req, res) => {
    try {
      const cfg = getSquareConfig();
      if (!cfg.configured) {
        res.status(503).json({
          error: "Square is not configured on the server.",
        });
        return;
      }

      const rawId =
        typeof req.body?.squareOrderId === "string"
          ? req.body.squareOrderId.trim()
          : "";
      if (!/^[A-Za-z0-9_-]{6,80}$/.test(rawId)) {
        res.status(400).json({ error: "Invalid Square order ID." });
        return;
      }

      const orderResp = await squareFetch<{
        order?: {
          id?: string;
          state?: string;
          tenders?: Array<{ id?: string; card_details?: { status?: string } }>;
          total_money?: { amount?: number; currency?: string };
        };
      }>(cfg, `/v2/orders/${encodeURIComponent(rawId)}`);

      const order = orderResp.order;
      const tenders = order?.tenders || [];
      const paid =
        tenders.length > 0 &&
        (order?.state === "COMPLETED" ||
          order?.state === "OPEN" ||
          tenders.some((t) => t.card_details?.status === "CAPTURED"));

      res.json({
        verified: Boolean(paid),
        state: order?.state || "UNKNOWN",
        tenderCount: tenders.length,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not verify Square order.";
      const status =
        typeof (error as { status?: number })?.status === "number"
          ? (error as { status: number }).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  app.post("/api/characters/enhance", async (req, res) => {
    try {
      const {
        character,
        rawDraftNotes,
        focusMode = "full",
        directorNotes = "",
        draftImageBase64,
        draftImageMimeType,
      } = req.body ?? {};

      if (!character || typeof character !== "object") {
        res.status(400).json({ error: "Character data is required." });
        return;
      }

      const ai = getGeminiClient();

      const focusDescriptions: Record<string, string> = {
        full: "Perform a complete editorial recreation and enhancement across concept, visual silhouette, color palette, psychology, backstory, arc, and voice.",
        visuals:
          "Prioritize visual design clarity: distinctive silhouette anchor, tactile costume details, posture/movement, distinguishing marks, signature props, and an intentional 5-color palette.",
        psychology:
          "Prioritize dramatic depth: sharpen core desire, introduce a nuanced self-sabotaging flaw, deepen the hidden wound/secret, and refine temperament axes.",
        voice:
          "Prioritize vocal distinctiveness: establish an unmistakable speech cadence, sharp rhythm, and 3 vivid in-character dialogue lines.",
        backstory:
          "Prioritize narrative structure: tighten the origin summary, sharpen the turning point, and articulate a compelling character arc trajectory.",
      };

      const focusInstruction =
        focusDescriptions[focusMode] || focusDescriptions.full;

      const systemInstruction = `You are a veteran animation & graphic-novel character development director.
Your job is to recreate and elevate rough character drafts into crisp, specific, memorable production character sheets.
Rules:
- Avoid clichés, vague adjectives ("mysterious", "strong", "badass"), and generic fantasy/sci-fi filler.
- Ground every visual and psychological detail in concrete, drawable, actable specifics (fabrics, posture habits, worn objects, specific contradictions).
- Respect the creator's core intent from their rough draft notes and any attached rough sketch image, while elevating clarity, contrast, and cohesion.
- Provide hex color codes that form a disciplined, harmonious character palette (60% main tone, 30% secondary, 10% accent).
- Keep every field concise, vivid, and ready to drop directly into a production character sheet.`;

      const promptText = `Enhance and recreate the following character draft.

ENHANCEMENT FOCUS:
${focusInstruction}

${directorNotes ? `CREATOR DIRECTION NOTES:\n${directorNotes}\n` : ""}
CURRENT CHARACTER SHEET:
- Name: ${character.name || "Untitled Character"}
- Epithet / Role Title: ${character.epithet || "Unassigned"}
- Archetype / Role: ${character.role || "Unassigned"}
- Age: ${character.vitals?.age || ""} | Height (cm): ${character.vitals?.heightCm || ""} | Build: ${character.vitals?.build || ""} | Pronouns: ${character.vitals?.pronouns || ""} | Origin: ${character.vitals?.origin || ""}
- Current Logline: ${character.logline || ""}
- Visual Silhouette: ${character.visuals?.silhouetteAnchor || ""}
- Posture & Movement: ${character.visuals?.postureAndMovement || ""}
- Distinguishing Marks: ${character.visuals?.distinguishingMarks || ""}
- Signature Props: ${(character.visuals?.signatureProps || []).join(", ")}
- Core Desire: ${character.psychology?.coreDesire || ""}
- Deep Flaw: ${character.psychology?.deepFlaw || ""}
- Secret / Wound: ${character.psychology?.secretOrWound || ""}
- Backstory: ${character.narrative?.backstorySummary || ""}
- Turning Point: ${character.narrative?.turningPoint || ""}
- Arc Trajectory: ${character.narrative?.arcTrajectory || ""}
- Voice Cadence: ${character.voice?.cadence || ""}
- Sample Dialogue: ${(character.voice?.dialogueLines || []).join(" | ")}

ORIGINAL ROUGH DRAFT NOTES FROM CREATOR:
${rawDraftNotes || character.rawDraftNotes || "(No additional rough notes provided — elevate from existing fields.)"}

${draftImageBase64 ? "NOTE: The creator attached their rough draft sketch image. Study its silhouette, costume, proportions, and energy carefully and reflect those visual anchors in your enhanced sheet." : ""}

Return the enhanced character revision as valid JSON matching the schema.`;

      const parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (
        typeof draftImageBase64 === "string" &&
        draftImageBase64.length > 0 &&
        typeof draftImageMimeType === "string"
      ) {
        parts.push({
          inlineData: {
            mimeType: draftImageMimeType,
            data: draftImageBase64,
          },
        });
      }

      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              enhancementSummary: {
                type: Type.STRING,
                description:
                  "2-3 sentence summary explaining what was elevated and sharpened in this pass.",
              },
              suggestedName: {
                type: Type.STRING,
                description:
                  "Keep the existing character name unless it is a placeholder like Draft Slot 07; if placeholder, propose a grounded name.",
              },
              epithet: {
                type: Type.STRING,
                description: "Concise 2-4 word editorial epithet or title.",
              },
              role: {
                type: Type.STRING,
                description: "Clear dramatic role in the ensemble.",
              },
              logline: {
                type: Type.STRING,
                description: "Crisp 1-2 sentence character premise.",
              },
              silhouetteAnchor: {
                type: Type.STRING,
                description:
                  "Concrete visual silhouette, garment structure, and readable shape language.",
              },
              postureAndMovement: {
                type: Type.STRING,
                description:
                  "How they stand, walk, hold tension, and gesture.",
              },
              distinguishingMarks: {
                type: Type.STRING,
                description:
                  "Specific memorable visual tells (scars, habits, wear marks, hair detail).",
              },
              signatureProps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 to 4 tactile objects they carry or handle.",
              },
              palette: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    hex: {
                      type: Type.STRING,
                      description: "Valid 6-digit hex code like #3D5368",
                    },
                  },
                  required: ["label", "hex"],
                },
                description: "5 curated character palette swatches.",
              },
              coreDesire: { type: Type.STRING },
              deepFlaw: { type: Type.STRING },
              secretOrWound: { type: Type.STRING },
              backstorySummary: { type: Type.STRING },
              turningPoint: { type: Type.STRING },
              arcTrajectory: { type: Type.STRING },
              voiceCadence: { type: Type.STRING },
              dialogueLines: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 punchy, distinct in-character lines of dialogue.",
              },
              revisionNotes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "3 concrete art or writing direction notes for the creator's next pass.",
              },
            },
            required: [
              "enhancementSummary",
              "suggestedName",
              "epithet",
              "role",
              "logline",
              "silhouetteAnchor",
              "postureAndMovement",
              "distinguishingMarks",
              "signatureProps",
              "palette",
              "coreDesire",
              "deepFlaw",
              "secretOrWound",
              "backstorySummary",
              "turningPoint",
              "arcTrajectory",
              "voiceCadence",
              "dialogueLines",
              "revisionNotes",
            ],
          },
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        res.status(502).json({
          error: "Model returned an empty response. Please try again.",
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ enhancement: parsed });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to enhance character draft.";
      const status =
        typeof (error as { status?: number })?.status === "number"
          ? (error as { status: number }).status
          : 500;
      console.error("Enhance character error:", error);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  const distDir = path.resolve(__dirname, "dist");

  if (!isProd || !fs.existsSync(distDir)) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Folio Character Sheet Studio running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
