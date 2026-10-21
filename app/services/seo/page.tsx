import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ServicePageTemplate } from "@/components/sections/service-page-template";
import { TldrBox } from "@/components/sections/tldr-box";
import { PdfPortfolio } from "@/components/sections/pdf-portfolio";
import { FaqSection } from "@/components/sections/faq";
import { CtaSection } from "@/components/sections/cta";
import {
  buildMetadata,
  faqSchema,
  serviceSchema,
  breadcrumbSchema,
  type FaqItem,
} from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/badge";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  Wrench,
  FileText,
  Link2,
  MapPin,
  BarChart3,
  Phone,
  Sparkles,
  Rocket,
  PenLine,
  Layers,
  ArrowRight,
  Check,
  Gauge,
  Search,
  Bot,
  Code2,
} from "lucide-react";
import {
  getDirectService,
  type DirectTier as DirectTierConfig,
} from "@/content/pricing";

export const metadata: Metadata = buildMetadata({
  title: "SEO Agency Services — AI-Powered, Senior-Led",
  description:
    "AI-powered SEO agency services for businesses: technical, on-page, content, links, local and AI visibility. 80% automated, 20% senior. No lock-in.",
  path: "/services/seo",
});

/* ============================================================
   Direct pricing — read from central config
   ============================================================ */
const directService = getDirectService("seo")!;

interface DirectTier {
  name: string;
  price: string;
  badge?: string;
  includes: string[];
  upgrade?: string[];
  cta: { label: string; href: string };
  popular?: boolean;
}

const directTiers: DirectTier[] = directService.tiers.map((t: DirectTierConfig, i) => ({
  name: t.id,
  price: t.price,
  badge: t.id === "Bronze" ? "Starter" : t.id === "Gold" ? "Custom" : "Most popular",
  includes: t.features,
  upgrade: i < directService.tiers.length - 1 ? directService.tiers[i + 1].features : undefined,
  cta: { label: `Start with ${t.id} SEO`, href: `/contact?type=business&service=seo&plan=${t.id}#enquiry` },
  popular: t.popular,
}));

/* ============================================================
   Why us vs traditional agency — comparison rows
   ============================================================ */

const whyUsRows = [
  {
    label: "Monthly fee",
    us: "$250-450/mo, one tier",
    them: "$1,500-3,000/mo",
  },
  {
    label: "Technical SEO audit",
    us: "Included, every month",
    them: "One-time, then billable",
  },
  {
    label: "Blog posts per month",
    us: "2-15 included (Bronze / Silver / Gold)",
    them: "1-2, then $200+ each",
  },
  {
    label: "Link placements per month",
    us: "5-20 included (Bronze / Silver / Gold)",
    them: "2-4, then $150+ each",
  },
  {
    label: "Reports",
    us: "Branded to you, monthly",
    them: "Quarterly, mostly screenshots",
  },
  {
    label: "Lock-in contract",
    us: "None, month-to-month",
    them: "12-month typical",
  },
  {
    label: "Time to first results",
    us: "30-60 days",
    them: "90-120 days",
  },
];

/* ============================================================
   Behind the scenes — the AI + automation stack
   ============================================================ */

const stackTools = [
  {
    icon: <Gauge className="h-5 w-5" />,
    name: "Puppeteer + Lighthouse",
    body: "Automated Core Web Vitals crawl that runs on every deploy and catches performance regressions before Google does. Replaces the 3-day manual audit most agencies still ship quarterly.",
    stat: "Audits 200+ pages in 90 seconds",
  },
  {
    icon: <Search className="h-5 w-5" />,
    name: "Ahrefs API + GPT-4",
    body: "Backlink profile analysis, content gap detection, and automated weekly reports that ship as PDFs. We catch losing keywords and link decay before they hit your traffic.",
    stat: "Tracks 50K+ keywords daily",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    name: "Surfer SEO + NLP",
    body: "Content scoring and semantic enrichment for every post. Each brief gets graded against the top 10 ranking pages before we start writing, not after the draft is done.",
    stat: "Every brief scored before we write",
  },
  {
    icon: <Bot className="h-5 w-5" />,
    name: "GPT-4 + custom prompts",
    body: "First-draft content for 100% of blog posts. A senior editor human-edits, fact-checks, and adds your voice before anything ships. AI handles the typing. Human handles the judgment.",
    stat: "1,500-word draft in under 4 minutes",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    name: "Screaming Frog + custom scripts",
    body: "Full site audit, broken links, redirect chains, schema validation, and indexation checks. Automated Slack alerts fire the moment something breaks or shifts.",
    stat: "Crawls 100K URLs per run",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    name: "Looker Studio + BigQuery",
    body: "Real-time dashboards for every client. No manual reporting, no screenshot dumps, no \"I will have that to you next week\" emails. The data is live and branded for you.",
    stat: "Refreshes every 6 hours, auto-broadcasts",
  },
];

/* ============================================================
   What's in every plan
   ============================================================ */

const includedInEveryPlan = [
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Branded monthly report",
    body: "PDF with rankings, traffic, links shipped, content shipped, and the next 30-day plan. Branded to you, ready to forward to whoever you need to.",
  },
  {
    icon: <Phone className="h-5 w-5" />,
    title: "Monthly strategy call",
    body: "30 minutes with the strategist running your account. Numbers first, opinions second, written recap delivered within 24 hours.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "No lock-in contract",
    body: "Month-to-month. Cancel with 30 days notice, no penalty. We earn the renewal by delivering, not by trapping you in paperwork.",
  },
  {
    icon: <Rocket className="h-5 w-5" />,
    title: "No setup fees, ever",
    body: "$0 onboarding, $0 hidden costs, $0 percentage of spend. The monthly fee is the only line item on our invoice.",
  },
];

/* ============================================================
   The process
   ============================================================ */

const processSteps = [
  {
    number: "01",
    title: "Audit",
    body: "Full technical SEO audit: crawl, indexation, Core Web Vitals, content gaps, backlink profile. You get the audit in writing, yours to keep.",
    meta: "Week 1",
  },
  {
    number: "02",
    title: "Strategy",
    body: "90-day roadmap with target keywords, content plan, link plan, and the metrics we will track. You approve in writing before we ship a single line.",
    meta: "Week 1-2",
  },
  {
    number: "03",
    title: "Build",
    body: "Technical fixes ship first, then on-page SEO across priority pages, then content production and link outreach. Every change is logged and dated.",
    meta: "Month 1-2",
  },
  {
    number: "04",
    title: "Publish",
    body: "Blog posts, landing pages, guest articles, link placements go live on a fixed cadence. You see every URL before it goes public and can flag changes.",
    meta: "Month 2+",
  },
  {
    number: "05",
    title: "Report",
    body: "Monthly PDF with rankings, traffic, conversions, links shipped, content shipped, and the next 30-day plan. Plain English, no dashboard dump.",
    meta: "Every month",
  },
];

/* ============================================================
   FAQ — page-specific, defined inline to avoid drift
   ============================================================ */

const seoFaq: FaqItem[] = [
  {
    question: "How fast will I rank?",
    answer:
      "First ranking improvements show up in 30-60 days, usually on long-tail and low-competition terms. Meaningful organic traffic follows in 4-6 months. Top 3 rankings on competitive terms take 6-12 months and depend on your niche, your domain authority, and how much content and link velocity we put behind it. We will not promise specific rankings, because no honest agency can. We will show you the work and the movement every month.",
  },
  {
    question: "Do I have to commit to a long contract?",
    answer:
      "No. Month-to-month, cancel with 30 days notice, no penalty. SEO takes time, so we expect to keep you past the first three months, but we do not lock you in. The Growth and Enterprise tiers give a 20% discount if you pay annually, which is optional. Our retention is high because we deliver, not because we trap clients in paperwork.",
  },
  {
    question: "What's the difference between reselling and buying direct?",
    answer:
      "Buying direct means you are the client: you pay $250-450 per month Bronze / Silver / Gold, the work ships under the Omni Path brand, and you talk to the strategist running your account. Reselling means you are an agency: you buy the same engine per client, charge your own price, keep 60-70% margin, and your client never sees us. Same delivery team, same quality, different wrapper. The reseller pricing, margin brackets and partner terms are documented on our white-label SEO page.",
  },
  {
    question: "Do you write the content or do I?",
    answer:
      "We write it. Every blog post and landing page is AI-drafted, human-edited, and fact-checked by a senior editor before it ships. You approve topics and outlines in advance, and you get to review drafts before they publish, but you do not have to write a single word. If you want to contribute subject matter expertise, we will interview you and bake it into the draft.",
  },
  {
    question: "How do you report on results?",
    answer:
      "Monthly PDF, branded to you, covering rankings (target keywords and movement), organic traffic, conversions, content shipped, links shipped, and the next 30-day plan. Plain English, no dashboard dump, and a live dashboard on your own domain you can open any time. Reseller partners additionally get a private delivery portal to pull reports on demand for any client. Your monthly call covers the same numbers live with the strategist running the account.",
  },
];

export default function SeoServicePage() {
  return (
    <>
      <ServicePageTemplate
        heroEyebrow="SEO services · for businesses"
        heroTitle={
          <>
            SEO that ranks.{" "}
            <em className="font-serif not-italic text-blue-600">Without the agency overhead.</em>
          </>
        }
        heroSubhead="Technical SEO, on-page, content, links, local and reporting — one senior team on an 80% automated, 20% senior model. Month to month, no lock-in, no subcontractors."
        heroPrimaryCta={{ label: "Get a free audit", href: "/audit" }}
        heroSecondaryCta={{ label: "See pricing", href: "/pricing" }}
        heroTrustMicrocopy="Cancel anytime · No setup fees · 20% off annual"
        definition="AI-powered SEO is search engine optimization that combines AI audits, AI-drafted content, automated link outreach, and schema structured for Google AI Overviews and AI assistants (ChatGPT, Perplexity, Claude). It ranks clients in commercial-intent search faster than manual SEO at a fraction of the cost."

        whatWeDoEyebrow="What we do"
        whatWeDoTitle={
          <>
            The full SEO stack.{" "}
            <em className="font-serif not-italic text-blue-600">One team.</em>
          </>
        }
        whatWeDoSubhead="Technical SEO, on-page SEO, content production, link building, local SEO, and reporting — run by one senior team under one flat monthly fee. No subcontractors, no account-manager relay, no waiting two weeks for an answer."
        features={[
          {
            title: "Technical SEO",
            description: "Site audits, Core Web Vitals, schema markup, crawl budget, indexation fixes, site speed. The plumbing that decides whether Google can even read your site.",
            icon: <Wrench className="h-5 w-5" />,
          },
          {
            title: "On-page SEO",
            description: "Title tags, meta descriptions, H1s, internal link architecture, content optimization across 20-60 priority pages per cycle.",
            icon: <FileText className="h-5 w-5" />,
          },
          {
            title: "Content production",
            description: "2-16 blog posts per month, AI-drafted and human-edited. Editorial calendar, briefs, outlines, and final drafts, all approved before publish.",
            icon: <PenLine className="h-5 w-5" />,
          },
          {
            title: "Link building",
            description: "4-16 placements per month on DR 30-50+ domains. Guest posts, niche edits, digital PR. No PBNs, no link farms, no spam.",
            icon: <Link2 className="h-5 w-5" />,
          },
          {
            title: "Local SEO",
            description: "Google Business Profile optimization, citations, local pack ranking, review velocity, and multi-location scaling for regional businesses.",
            icon: <MapPin className="h-5 w-5" />,
          },
          {
            title: "Reporting",
            description: "White-labeled monthly PDFs, real-time dashboards, monthly calls, written recaps. Plain English, no screenshot dumps, no vanity metrics.",
            icon: <BarChart3 className="h-5 w-5" />,
          },
        ]}

        directEyebrow="Direct pricing"
        directTitle={
          <>
            For businesses.{" "}
            <em className="font-serif not-italic text-blue-600">Flat fee, no markup.</em>
          </>
        }
        directSubhead="Bronze / Silver / Gold — one monthly fee, no percentage of spend. The number on your invoice is the number on your books. Move up when your business does, no re-negotiation, no setup fee on the upgrade."

        hideFaq
        hideCta
      />

      {/* ============================================================
          Direct pricing — detailed cards with upgrade path
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Direct plans, in detail</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            What you get.{" "}
            <em className="font-serif not-italic text-blue-600">And what scales with you.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Every plan covers the full search engine optimization loop — technical, on-page, content, links, local, reporting. Higher tiers add volume, multi-location support, and dedicated senior attention. Move up when your business does, no setup fee on the upgrade.
          </p>
        </ScrollReveal>

        <StaggerGroup
          className="mt-12 grid gap-5 lg:grid-cols-3"
          stagger={0.06}
        >
          {directTiers.map((tier, i) => (
            <StaggerItem key={tier.name}>
              <div
                className={cn(
                  "bento h-full flex flex-col",
                  tier.popular && "border-blue-600/40 bg-blue-600/[0.03]"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-blue-600" />
                    <h3 className="text-lg font-semibold text-neutral-900">
                      Direct · {tier.name}
                    </h3>
                  </div>
                  {tier.badge && (
                    <span
                      className={cn(
                        "pill text-[10px]",
                        tier.popular ? "pill-accent" : ""
                      )}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-blue-600">
                    {tier.price}
                  </span>
                  <span className="text-xs text-neutral-900/55">per month</span>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-900/55">
                    What we do under this tier
                  </p>
                  <ul className="mt-3 space-y-2">
                    {tier.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-neutral-900/80 leading-relaxed"
                      >
                        <Check className="h-4 w-4 mt-0.5 text-blue-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.upgrade && tier.upgrade.length > 0 && (
                  <div className="mt-6 rounded-lg border border-neutral-200/8 bg-neutral-900/[0.02] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-600">
                      Upgrade to {directTiers[i + 1]?.name ?? "next tier"} for:
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {tier.upgrade.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-neutral-900/70 leading-relaxed"
                        >
                          <ArrowRight className="h-3.5 w-3.5 mt-1 text-neutral-900/40 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto pt-6">
                  <LinkButton
                    href={tier.cta.href}
                    variant={tier.popular ? "primary" : "ghost"}
                    size="md"
                    className="w-full"
                  >
                    {tier.cta.label}
                  </LinkButton>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScrollReveal className="mt-10" delay={0.15}>
          <p className="text-sm text-neutral-900/55 text-center max-w-2xl mx-auto">
            Ad spend is not a factor for SEO. The monthly fee above is the only line item — no setup fees, no percentage of revenue, no hidden costs. Pair SEO with{" "}
            <Link href="/services/paid-ads" className="text-blue-600 hover:underline">
              paid ads
            </Link>{" "}
            for immediate leads while organic compounds. See the{" "}
            <Link href="/pricing" className="text-blue-600 hover:underline">
              full pricing
            </Link>{" "}
            for bundle discounts.
          </p>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          For agencies and resellers — the reseller offer lives on
          /white-label-seo so there is one source of truth for pricing
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">For agencies and resellers</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Resell it.{" "}
            <em className="font-serif not-italic text-blue-600">Keep the client.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Agencies and resellers buy this same delivery engine per client at
            a 60-70% margin. Your client never sees us, never hears from us, and
            every deliverable ships with your logo, your colours and your
            domain. You set the price; we run the work.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8">
          <div className="rounded-2xl border border-blue-600/20 bg-blue-600/[0.04] p-6 md:p-8">
            <p className="text-sm text-neutral-900/75 leading-relaxed">
              Per-client pricing, margin brackets by tier, the private
              delivery portal, white-label partner terms and the 8-service
              partner bundle are all documented on the white-label SEO page, so
              your sales team has a single source of truth instead of two
              pricing tables that drift apart.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href="/white-label-seo" variant="primary" size="md">
                See the white-label SEO package
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href="/for-agencies"
                variant="ghost"
                size="md"
                className="btn-related"
              >
                Partner programme
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          Behind the scenes — how we ship SEO so fast
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Behind the scenes</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            How we ship{" "}
            <em className="font-serif not-italic text-blue-600">
              10x faster than the agency down the street.
            </em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Most SEO agencies bill you for meetings, account-manager handoffs, and quarterly manual reports. We replaced that overhead with a custom AI and automation stack. Same work, same deliverables, shipped faster and priced 60-70% lower.
          </p>
        </ScrollReveal>

        <StaggerGroup
          className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          stagger={0.06}
        >
          {stackTools.map((tool) => (
            <StaggerItem key={tool.name}>
              <div className="bento h-full">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/15 text-blue-600">
                  {tool.icon}
                </div>
                <h3 className="text-base font-semibold text-neutral-900">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                  {tool.body}
                </p>
                <p className="mt-4 text-xs text-blue-600 font-medium">
                  {tool.stat}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScrollReveal className="mt-12" delay={0.1}>
          <div className="rounded-2xl border border-blue-600/20 bg-blue-600/[0.04] p-6 md:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-600">
              What this means for you
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-3xl font-bold text-neutral-900">5h</p>
                <p className="mt-1 text-sm text-neutral-900/70 leading-relaxed">
                  Human time per client per month. Traditional agencies run 25-30h per account. The rest is the overhead you are paying for.
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">Every 30 days</p>
                <p className="mt-1 text-sm text-neutral-900/70 leading-relaxed">
                  100% of clients get a fresh technical audit. Most agencies audit quarterly at best. Some never re-audit after month one.
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-neutral-900">70% lower</p>
                <p className="mt-1 text-sm text-neutral-900/70 leading-relaxed">
                  Same deliverables. 5x faster turnaround. 70% lower cost. The number on your invoice is the number on your books.
                </p>
              </div>
            </div>
            <p className="mt-8 text-sm text-neutral-900/75 max-w-2xl leading-relaxed">
              That is why our direct fees land at $250-450/mo while the agency down the street charges $1,500. We do less manual work. We ship more, and ship it sooner.
            </p>
          </div>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          Why us vs a traditional agency
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Why us vs a traditional agency</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Same work.{" "}
            <em className="font-serif not-italic text-blue-600">A different price tag.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Traditional SEO agencies charge studio overhead, account-manager layers, and 12-month lock-ins. We built the delivery pipeline on AI and automation so our costs are 60-70% lower. The savings go to you. The quality stays. Here is the side-by-side.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">What you get</th>
                  <th className="px-5 py-4 font-medium text-blue-600">
                    Omni Path
                  </th>
                  <th className="px-5 py-4 font-medium">Traditional agency</th>
                </tr>
              </thead>
              <tbody>
                {whyUsRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-neutral-200/5 last:border-0"
                  >
                    <td className="px-5 py-4 text-neutral-900/85 font-medium">
                      {row.label}
                    </td>
                    <td className="px-5 py-4 text-blue-600 font-semibold">
                      {row.us}
                    </td>
                    <td className="px-5 py-4 text-neutral-900/60">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="mt-8 max-w-3xl">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            The short version: search engine optimization services that cost $1,500-3,000/mo at a traditional agency land at $250-450/mo here, with the same deliverables and a senior human on your account. The process is faster because we cut the meetings, the account-manager relay, and the long proposal cycles. Your rankings move sooner, your bill is lower, and you ship with no lock-in contract from day one. Pair SEO with{" "}
            <Link href="/services/paid-ads" className="text-blue-600 hover:underline">
              paid ads
            </Link>{" "}
            for immediate leads while organic compounds.
          </p>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          What's in every plan
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">What&apos;s in every plan</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Non-negotiables.{" "}
            <em className="font-serif not-italic text-blue-600">In every tier.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            Whether you are on Bronze at $250/mo or Gold at $450/mo, these are the baseline you get. We do not strip them out to hit a cheaper headline number. Every client gets the same floor (audit + on-page + reporting).
          </p>
        </ScrollReveal>

        <StaggerGroup
          className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
        >
          {includedInEveryPlan.map((item) => (
            <StaggerItem key={item.title}>
              <div className="bento h-full">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/15 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* ============================================================
          The process
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">The process</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Audit to ranking.{" "}
            <em className="font-serif not-italic text-blue-600">Five steps.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70 max-w-xl">
            The same process whether you are a direct client booking a Silver plan or an agency running a reseller book. Audit lands in week one. Strategy approved in week two. Technical fixes, content, and links ship from month one.
          </p>
        </ScrollReveal>

        <StaggerGroup
          className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5"
          stagger={0.08}
        >
          {processSteps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="bento h-full">
                <div className="flex items-center gap-2 text-blue-600 text-xs uppercase tracking-widest font-semibold">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/10">
                    {step.number}
                  </span>
                  Step
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                  {step.body}
                </p>
                <p className="mt-3 text-xs text-neutral-900/45 inline-flex items-center gap-1.5">
                  <span className="dot" /> {step.meta}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScrollReveal
          className="mt-10 text-center text-sm text-neutral-900/55"
          delay={0.2}
        >
          Total time, audit to first ranking movement:{" "}
          <span className="text-blue-600 font-semibold">30-60 days</span>.
          Meaningful organic traffic in 4-6 months. Top 3 rankings in 6-12 months.
        </ScrollReveal>
      </Section>

      {/* Internal links — pair SEO with the rest of the stack */}
      <Section spacing="tight">
        <div className="rounded-2xl border border-neutral-200/8 bg-neutral-900/[0.02] p-6 md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-900/55">
            Pair SEO with
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm">
            <LinkButton
              href="/services/paid-ads"
              variant="ghost"
              size="sm"
              className="btn-related"
            >
              <ArrowRight className="h-4 w-4 text-blue-600" />
              Paid ads — get leads now while SEO compounds
            </LinkButton>
            <LinkButton
              href="/blog/seo-writing"
              variant="ghost"
              size="sm"
              className="btn-related"
            >
              <ArrowRight className="h-4 w-4 text-blue-600" />
              Content — ship more posts, faster
            </LinkButton>
            <LinkButton
              href="/services/web-design"
              variant="ghost"
              size="sm"
              className="btn-related"
            >
              <ArrowRight className="h-4 w-4 text-blue-600" />
              Web design — fix the technical SEO baseline
            </LinkButton>
          </div>
        </div>
      </Section>

      <TldrBox
        items={[
          "SEO agency services from $250/mo. One engine, three tiers, no lock-in contract.",
          "Resellers and agencies buy the same engine per client at a 60-70% margin. Your client never sees us.",
          "Same deliverables as a $1,500-3,000/mo traditional SEO agency, with a senior strategist on every account.",
        ]}
      />

      <PdfPortfolio />

      <FaqSection
        eyebrow="FAQ"
        title={
          <>
            SEO questions,{" "}
            <em className="font-serif not-italic text-blue-600">honestly.</em>
          </>
        }
        subhead="If you don't see your question here, just ask. We reply within 4 business hours, no sales team in between."
        items={seoFaq}
      />

      <CtaSection
        variant="panel"
        title={
          <>
            Ready to <em className="font-serif not-italic text-blue-600">rank higher?</em>
          </>
        }
        subhead="Get a free audit, or book a 15-min call with a senior SEO strategist. No sales team, no SDR follow-up, no proposal deck."
        primaryCta={{ label: "Get a free audit", href: "/audit" }}
        secondaryCta={{ label: "Request a call", href: "/contact?service=seo#enquiry" }}
      />

      <Script
        id="ld-service-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: "AI SEO Services",
              description:
                "AI-powered SEO agency services for businesses: technical SEO, on-page, content, links, local and AI visibility. Bronze $250 / Silver $350 / Gold $450 per month. Month-to-month, no lock-in.",
              path: "/services/seo",
              serviceType: "AI Search Engine Optimization",
              priceRange: "$250-$450",
            })
          ),
        }}
      />
      <Script
        id="ld-faq-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(seoFaq)),
        }}
      />
      <Script
        id="ld-bc-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Services", url: "/services" },
              { name: "SEO", url: "/services/seo" },
            ])
          ),
        }}
      />
    </>
  );
}
