import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { businessType, numTiers, targetSegments, competitorPricing, featureStrategy, marginTarget } = await req.json();
    if (!businessType?.trim()) return NextResponse.json({ error: "Business type is required." }, { status: 400 });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert SaaS and subscription business pricing strategist. Design tiered pricing structures that maximize revenue and conversion rates." },
        { role: "user", content: `Design a subscription pricing tier structure for a ${businessType || "SaaS"} business.

**Business Type:** ${businessType || "SaaS"}
**Number of Tiers:** ${numTiers || "3 tiers (Starter, Pro, Enterprise)"}
**Target Customer Segments:** ${targetSegments || "Individuals, small teams, enterprises"}
**Competitor Pricing:** ${competitorPricing || "Not specified"}
**Feature Differentiation Strategy:** ${featureStrategy || "Good / Better / Best"}
**Margin Target:** ${marginTarget || "60-70% gross margin"}

Generate:

## Tier Structure Overview
Name each tier, set price points, and explain the positioning strategy (Good/Better/Best or role-based).

## Feature Matrix
| Feature | Tier 1 | Tier 2 | Tier 3 |
Include 10-15 features with checkmarks/X marks for each tier.

## Price Justification
Why these price points? Include value metrics, ROI framing, and psychological pricing tips.

## Recommended Pricing by Segment
- Individual/freelancer → which tier?
- Small team (2-10) → which tier?
- Mid-market (10-50) → which tier?
- Enterprise (50+) → which tier?

## Migration Path
How customers upgrade between tiers: trial offers, upgrade incentives, downgrade policy.

## Launch Copy
Tier names, tagline for each tier, and recommended hero/pricing page headline.

## Annual vs Monthly Discount Strategy
Typical 15-20% annual discount recommendation and rationale.

Format with ### headers and tables.` },
      ],
      max_tokens: 2500, temperature: 0.7,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch (err) { console.error(err); return NextResponse.json({ error: "Generation failed." }, { status: 500 }); }
}
