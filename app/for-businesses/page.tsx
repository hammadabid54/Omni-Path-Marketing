import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/badge";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";
import { FaqSection } from "@/components/sections/faq";
import { CtaSection } from "@/components/sections/cta";
import { businessFaq } from "@/content/faqs";
import { ArrowRight } from "lucide-react";
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Marketing Agency for Small Businesses",
  description:
    "Done-for-you growth for small businesses and ambitious brands: SEO, paid ads, branding, web, social, email and analytics. One team, one invoice, month to month.",
  path: "/for-businesses",
});

// Direct (business) pricing — Bronze / Silver / Gold per XPRT-Marketing
// Service & Pricing Guide. Updated 2026-08-22.
const PRICING = [
  { tier: "SEO Bronze", price: "$250/mo", desc: "6 blogs, 5 backlinks, 100 listings, 10 keywords, monthly report" },
  { tier: "SEO Silver", price: "$350/mo", desc: "10 blogs, 10 backlinks, 150 listings, 20 keywords, monthly report + call" },
  { tier: "SEO Gold", price: "$450/mo", desc: "15 blogs, 20 backlinks, 200 listings, 35 keywords, weekly tracking, dedicated strategist" },
  { tier: "Social Media Bronze", price: "$200/mo", desc: "2 platforms, 12 posts, custom graphics, content calendar" },
  { tier: "Social Media Silver", price: "$300/mo", desc: "3 platforms, 20 posts, content calendar + performance reporting" },
  { tier: "Social Media Gold", price: "$400/mo", desc: "4+ platforms, 30 posts, video content + influencer outreach" },
  { tier: "Paid Ads Bronze", price: "$250/mo", desc: "1 platform, setup + monthly optimization, ad spend billed separately" },
  { tier: "Paid Ads Silver", price: "$400/mo", desc: "2 platforms, A/B testing, retargeting, 5 ad copies + 4 static + 1 video" },
  { tier: "Paid Ads Gold", price: "$600/mo", desc: "3-4 platforms, full-funnel strategy, 8 copies + 6 static + 3 video ads" },
  { tier: "Web Design Bronze", price: "$150/mo", desc: "Up to 5 pages, basic template, SSL + backup, 3 custom graphics" },
  { tier: "Web Design Silver", price: "$300/mo", desc: "Up to 10 pages, custom design, contact forms, 8 graphics + 1 promo video" },
  { tier: "Web Design Gold", price: "$500/mo", desc: "Up to 20 pages, e-com / booking ready, speed optimized, 15+ graphics + 2 videos" },
  { tier: "Branding Bronze", price: "$150/mo", desc: "1 logo concept, 2 revisions, basic color palette" },
  { tier: "Branding Silver", price: "$250/mo", desc: "2 logo concepts, 4 revisions, color + typography + business card" },
  { tier: "Branding Gold", price: "$400/mo", desc: "3 logo concepts, unlimited revisions, full style guide + social media kit" },
  { tier: "Creative Bronze", price: "$200/mo", desc: "5 static designs, 1 short-form video edit (30 sec)" },
  { tier: "Creative Silver", price: "$350/mo", desc: "10 static designs, 3 video edits, 1 campaign concept" },
  { tier: "Creative Gold", price: "$550/mo", desc: "20 static designs, 6 video edits, 3 campaign concepts + storyboard" },
];

const STEPS = [
  { number: "1", title: "Free audit", description: "Submit your URL. Get a 20-point report in 60 seconds." },
  { number: "2", title: "Strategy call", description: "30 minutes. We learn your business, walk through the audit, recommend the right tier." },
  { number: "3", title: "Onboarding", description: "7 days. We audit deeper, build the 90-day plan, kick off delivery." },
  { number: "4", title: "Delivery + reporting", description: "Monthly. Work shipped, live dashboard, monthly report, quarterly review." },
];

export default function ForBusinessesPage() {
  return (
    <>
      <Hero
        eyebrow="For businesses · done-for-you growth"
        title={
          <>
            Get a full growth team for <em className="font-serif not-italic text-blue-600">less than one senior hire.</em>
          </>
        }
        subhead="Done-for-you growth for small businesses and ambitious brands: SEO, paid ads, branding, content, web, email, social and analytics. One team on an 80% automated, 20% senior model. One roof, one team, one invoice."
        primaryCta={{ label: "Get a free audit", href: "/audit" }}
        secondaryCta={{ label: "See pricing", href: "/pricing?audience=business#plans" }}
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <ScrollReveal>
            <Eyebrow className="mb-4">The 80/20 advantage</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">
              Why one team{" "}
              <em className="font-serif not-italic text-blue-600">out-delivers five agencies.</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="text-neutral-900/75 leading-relaxed">
            <p>
              Automation carries the repetitive 80% of the work — audits, on-page fixes, scheduling, first drafts, link prospecting, reporting. That leaves our senior strategists the 20% that decides whether a campaign works: positioning, the edge cases, the creative judgement, and the decisions that make the other 80% worth running.
            </p>
            <p className="mt-4">
              That is the moat. You are not buying cheaper labour or a thinner report; you are buying the output of a team that can run eight disciplines at once without any of them going to a freelancer you have to manage. One senior team, one invoice, month to month.
            </p>
          </ScrollReveal>
        </div>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Pricing</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Pick a tier. <em className="font-serif not-italic text-blue-600">Scale when you&apos;re ready.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">Move between tiers as your needs change. No long contracts.</p>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {PRICING.map((p) => (
            <StaggerItem key={p.tier}>
              <div className={"bento h-full " + (p.tier.includes("popular") ? "card-glow" : "")}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-neutral-900">{p.tier}</h3>
                  <span className="text-lg font-bold text-blue-600">{p.price}</span>
                </div>
                <p className="mt-2 text-sm text-neutral-900/65">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">How it works</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            From audit to live <em className="font-serif not-italic text-blue-600">in 7 days.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {STEPS.map((s) => (
            <StaggerItem key={s.number}>
              <div className="bento h-full">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/15 text-blue-600 font-semibold">
                  {s.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-neutral-900">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{s.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Why choose Omni Path</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            One team. <em className="font-serif not-italic text-blue-600">One invoice.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.06}>
          {[
            { t: "One team, one invoice", d: "SEO, ads, branding, web, social, email and analytics without managing four freelancers." },
            { t: "Eight disciplines, one team", d: "No hand-offs between vendors, no gaps where one ends and the next starts." },
            { t: "Senior humans on the 20% that matters", d: "Strategy, QA, edge cases. Automation handles the rest, and does it without missing a deadline." },
            { t: "Month-to-month", d: "No long contracts. We earn your business every month." },
          ].map((c) => (
            <StaggerItem key={c.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{c.t}</h3>
                <p className="mt-2 text-neutral-900/65 leading-relaxed">{c.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Proof — published case studies with real Search Console exports */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Proof, not promises</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            The numbers,{" "}
            <em className="font-serif not-italic text-blue-600">with the source attached.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Every case study below is pulled from the client&apos;s own Google
            Search Console export over the engagement window. No modelled
            traffic, no cherry-picked months, no invented testimonials.
          </p>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
          {[
            {
              to: "/case-studies/hand-therapy-clinics-sydney",
              stat: "2,083 → 11,572",
              label: "organic clicks in 6 months",
              note: "Multi-clinic hand therapy group. Est. leads 116 → 579 per month, average position 18.0 → 10.0.",
            },
            {
              to: "/case-studies/route2health",
              stat: "0 → 1,800",
              label: "ranking queries, 247 in the top 3",
              note: "Suburb-level health platform. Bookings 38 → 412 per month across 1,800 suburbs.",
            },
            {
              to: "/case-studies/albany-creek-dental",
              stat: "921 → 2,791",
              label: "organic clicks in 6 months",
              note: "Dental group, Brisbane North. Est. leads 28 → 140 per month, average position 19.0 → 9.5.",
            },
          ].map((c) => (
            <StaggerItem key={c.to}>
              <Link href={c.to} className="block h-full">
                <div className="bento h-full transition-colors hover:border-blue-600/40">
                  <p className="text-3xl font-bold text-blue-600">{c.stat}</p>
                  <p className="mt-1 text-sm font-medium text-neutral-900/80">{c.label}</p>
                  <p className="mt-3 text-sm text-neutral-900/65 leading-relaxed">{c.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    Read the case study
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <ScrollReveal className="mt-8">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            22 client engagements are published in full, with keyword-level
            Search Console data and month-by-month traffic.{" "}
            <Link href="/case-studies" className="text-blue-600 hover:underline">
              Browse all case studies
            </Link>
            .
          </p>
        </ScrollReveal>
      </Section>

      <FaqSection eyebrow="FAQ" title="Straight answers for business owners." items={businessFaq} />

      <CtaSection
        title={
          <>
            Ready to <em className="font-serif not-italic text-blue-600">stop juggling agencies?</em>
          </>
        }
        subhead="Get a free audit, or book a 15-min call. Either way, you'll know in 5 minutes if we're a fit."
        primaryCta={{ label: "Get a free audit", href: "/audit" }}
        secondaryCta={{ label: "Request a 15-min call", href: "/contact?type=business#enquiry" }}
      />

      <Script
        id="ld-faq-businesses"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(businessFaq)) }}
      />
      <Script
        id="ld-bc-businesses"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "For Businesses", url: "/for-businesses" }])) }}
      />
    </>
  );
}
