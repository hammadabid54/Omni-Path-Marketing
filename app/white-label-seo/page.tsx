import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/badge";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";
import { FaqSection } from "@/components/sections/faq";
import { CtaSection } from "@/components/sections/cta";
import { CostComparison } from "@/components/sections/cost-comparison";
import { MarginCard } from "@/components/sections/margin-card";
import { TldrBox } from "@/components/sections/tldr-box";
import type { FaqItem } from "@/lib/seo";
import { buildMetadata, faqSchema, serviceSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  // No "| Omni Path" suffix here — app/layout.tsx appends " | Omni Path" via
  // the title template. Final rendered title = "White-Label AI SEO Services for Agencies | Omni Path" (53).
  title: "White-Label AI SEO Services for Agencies",
  description:
    "AI-powered white-label SEO for agencies. 80% automated, 20% senior. $150-$250 per client, 60-70% margin, 14-day onboarding.",
  path: "/white-label-seo",
});

/* ============================================================
   White-label SEO — the service page.
   Ownership split (gsc-analysis/01-query-analysis.md §4.1):
   - THIS page owns: the 7 deliverables, the tier table, the 80/20 model,
     onboarding, white-label mechanics, reseller vocabulary, service FAQ.
   - /for-agencies owns: margin math, the program overview, the partner
     testimonial and the program FAQ. Link, do not duplicate.
   ============================================================ */

/** Standardized white-label SEO offering — identical at every tier. */
const INCLUDED = [
  { t: "Monthly technical audit", d: "Full site crawl, Core Web Vitals, schema markup, site speed, index coverage. Flags what to fix, in priority order." },
  { t: "On-page optimization", d: "Title tags, meta descriptions, H1s, alt text, internal linking. Applied to priority pages each month." },
  { t: "2-4 blog posts / month", d: "SEO-optimized long-form content. AI-drafted, human-edited, keyword-mapped, image-included." },
  { t: "4-8 backlinks / month", d: "DR 30+ placements from vetted outreach partners. Anchor text and target pages chosen per client." },
  { t: "1 location optimization", d: "Google Business Profile setup, NAP consistency, local citations, geo-targeted content signals." },
  { t: "Keyword tracking (SE Ranking)", d: "10 keywords tracked via SE Ranking. Weekly rank pulls, SERP feature detection, competitor benchmarks." },
  { t: "Monthly white-label report", d: "Your logo, your colors, your client list. Auto-sent on the 1st of each month. PDF + live dashboard." },
];

/** Day-by-day onboarding. The delivery timeline is owned by this page. */
const ONBOARDING = [
  { number: "0", title: "You send the assets", description: "Logo, brand colors, the domain your reports send from, and your first client domains. Five minutes." },
  { number: "1-3", title: "We audit every domain", description: "Full crawl, Core Web Vitals, schema markup, index coverage, site speed. You get the findings, not a summary." },
  { number: "4-7", title: "90-day roadmaps per client", description: "One roadmap per client: what gets fixed, published and earned, in priority order. Approved before anything ships." },
  { number: "8-12", title: "Dashboard and partner kit", description: "Your branded report template, the live dashboard on your domain, SE Ranking projects, and the partner kit." },
  { number: "13-14", title: "QA pass", description: "A senior strategist reviews every scheduled deliverable against the client brief before it ships." },
  { number: "15+", title: "Delivery starts", description: "Monthly content, links, on-page work and the report, all under your brand. You sell the next client." },
];

/** The 80/20 split, stage by stage. */
const DELIVERY_SPLIT = [
  { label: "Technical audit", values: ["Crawl, Core Web Vitals, schema markup, index coverage, broken links", "Which fixes matter first for this client, and what each one is worth"] },
  { label: "Content briefs and drafts", values: ["Keyword mapping, outline, first draft, image selection", "Angles, entity coverage, an accuracy check before it ships"] },
  { label: "On-page optimization", values: ["Title tags, meta descriptions, H1s, alt text, internal link suggestions", "Whether the change matches what the page is actually for"] },
  { label: "Link prospecting", values: ["Prospect building, validation, DR and traffic checks", "Which placements a real editor would actually accept"] },
  { label: "Reporting", values: ["Rank pulls, SERP feature detection, competitor benchmarks, PDF and dashboard build", "What the numbers mean and what we are changing next month"] },
  { label: "Strategy and priorities", values: ["Data gathering and monitoring", "Sequencing, trade-offs, and when to stop pushing a page"] },
  { label: "Quality assurance", values: ["Checks against the brief", "Edge cases, regulated claims, anything that could embarrass you"] },
];

/** Service-level FAQ for this page. The program-level FAQ lives on /for-agencies. */
const whiteLabelFaq: FaqItem[] = [
  {
    question: "What does a white-label SEO month actually contain?",
    answer:
      "Seven line items, every month: a technical audit, on-page optimization, two to four blog posts, four to eight backlinks, one location optimization, keyword tracking, and a branded monthly report with a live dashboard. The scope does not change with tier — only the price per client does.",
  },
  {
    question: "Is white-label SEO the same as private label SEO and an SEO reseller program?",
    answer:
      "White label and private label are two names for the same arrangement: the work is delivered under the buying agency's brand. An SEO reseller program is the commercial wrapper around it — a partner agreement, per-client pricing, and a tier that unlocks as your client count grows.",
  },
  {
    question: "How much of my client's work is done by AI?",
    answer:
      "80% of production. Audits, briefs, drafts, internal linking, rank pulls and report assembly run on our automation pipeline. The other 20% is a senior strategist making the calls: priorities, accuracy, edge cases, and the answer to any question your client asks.",
  },
  {
    question: "Does white-label SEO include link building, or is that separate?",
    answer:
      "It is included: four to eight placements a month from DR 30+ vetted publishers, with anchor text and target pages chosen per client. Every link is earned through outreach, digital PR, guest posting and link earning. No private blog networks, no paid link buys.",
  },
  {
    question: "What does my client actually receive each month?",
    answer:
      "A branded PDF on your logo and colors, auto-sent on the first of the month, plus a live dashboard on your domain. Your client list stays yours — we do not cross-sell to them and we do not contact them.",
  },
  {
    question: "How long does onboarding take and what do I have to do?",
    answer:
      "Fourteen days from signup to the first deliverable, and the day-by-day breakdown is on this page. Your side of the deal is small: brand assets, the sending domain, and your client domains. After that it is one brief approval and one call.",
  },
  {
    question: "Is the work really identical on every tier?",
    answer:
      "Yes. A client on the cheapest tier gets the same audit, content volume, link allowance, rank tracking and branded report as a client on the most expensive tier. Volume unlocks price, not features.",
  },
];

export default function WhiteLabelSeoPage() {
  return (
    <>
      <Hero
        eyebrow="White-label SEO · For agencies"
        title={
          <>
            AI-powered <em className="font-serif not-italic text-blue-600">white-label SEO</em> your clients think you built.
          </>
        }
        subhead="80% of every deliverable runs on our automation pipeline. The other 20% is a senior strategist making the calls. Your clients see your logo, your colours and your domain — never ours."
        primaryCta={{ label: "Become a partner", href: "/contact?type=agency#enquiry" }}
        secondaryCta={{ label: "See pricing", href: "/pricing?audience=agency#plans" }}
        trustMicrocopy="14-day onboarding · White-labelled reports · Cancel anytime"
        rightRail={
          <MarginCard
            eyebrow="The delivery model"
            title="80% automated. 20% senior."
            rows={[
              { label: "Production run by the pipeline", value: "80%" },
              { label: "Time with a senior strategist", value: "20%", highlight: true },
            ]}
            footer="Same engine at every tier — volume changes price, not scope."
            ctaText="See how the work is produced"
            ctaHref="#delivery-model"
          />
        }
      />

      <TldrBox
        items={[
          "White-label SEO delivered under your brand: your logo, your colours, your domain, your client list.",
          "80% of production is automated. 20% is a senior strategist. Both sit inside the monthly fee.",
          "Seven deliverables every month: audit, on-page, 2-4 posts, 4-8 links, local, rank tracking, branded report.",
          "Three tiers, identical scope. Volume changes what you pay us, never what your client gets.",
        ]}
      />
      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Definition</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            What white-label SEO is, <em className="font-serif not-italic text-blue-600">and is not.</em>
          </h2>
          <p className="mt-6 text-lg text-neutral-900/80 leading-relaxed">
            White-label SEO is SEO delivery performed by a second party and delivered under the buying
            agency&apos;s own brand. The client receives the strategy, the work and the reporting. The
            agency sells it. The provider never appears in the deliverables, the dashboard, the email
            domain or the invoice.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <ScrollReveal>
            <div className="bento h-full">
              <h3 className="text-lg font-semibold text-neutral-900">What it is</h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-neutral-900/70 leading-relaxed">
                <li>You own the client relationship, the price you charge and the brand on the work.</li>
                <li>We produce the monthly deliverables: audit, on-page, content, links, local, tracking, reporting.</li>
                <li>Everything ships with your logo, your colours, your sending domain and your client list.</li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="bento h-full">
              <h3 className="text-lg font-semibold text-neutral-900">What it is not</h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-neutral-900/70 leading-relaxed">
                <li>It is not a link-selling scheme. Every placement is earned through outreach — no PBNs, no paid link buys, no private blog networks.</li>
                <li>It is not a report generator. A PDF you forward to a client is a deliverable, not a strategy.</li>
                <li>It is not a way to pretend you have a team. If you present the work as yours, you answer your client&apos;s questions.</li>
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.12} className="mt-10">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            Still deciding which model fits your agency? We compared the six ways an agency gets
            white-label SEO delivered — in-house, freelancers, offshore teams, SaaS reseller programs,
            local agency subcontractors and AI-native engines — in a{" "}
            <Link
              href="/white-label-seo-agency-comparison"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              neutral buyer&apos;s guide to white-label SEO agency comparison
            </Link>
            .
          </p>
        </ScrollReveal>
      </Section>

      <Section id="delivery-model">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">The 80/20 delivery model</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Most of the work repeats. <em className="font-serif not-italic text-blue-600">Judgement does not.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            Audits, briefs, drafts, internal links, rank pulls and report assembly look almost identical
            on every account, every month. That is why they are automated. What never repeats is
            judgement: which page matters, what the client will read, when the standard rule is wrong.
          </p>
        </ScrollReveal>
      </Section>

      <CostComparison
        eyebrow="What is automated, what is human"
        title={
          <>
            The split, <em className="font-serif not-italic text-blue-600">stage by stage.</em>
          </>
        }
        subhead="This is the honest version of an AI delivery model. It is not a claim that nobody is involved — it is a description of where the involvement actually sits."
        columns={["Automated by the pipeline", "Senior strategist decides"]}
        rows={DELIVERY_SPLIT}
        highlightColumn={1}
      />

      <Section spacing="tight">
        <ScrollReveal className="max-w-3xl">
          <p className="text-neutral-900/70 leading-relaxed">
            The split is the whole commercial argument: it is why the same engine costs a fraction of
            what a full-service agency charges, and why you can price a client at a level that leaves
            you a margin. It also has an honest cost. Drafts are machine-written and human-edited, and
            there is a difference between a 92 and a 96 on a content score. If your client requires
            every word written by a named human, this model is the wrong fit — raise it at the enquiry
            stage and we will say so rather than sell you a mismatch.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">What&apos;s included</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            The same engine <em className="font-serif not-italic text-blue-600">at every tier.</em>
          </h2>
          <p className="mt-4 text-neutral-900/65 text-sm leading-relaxed">
            Whether a client is paying you $500 or $1,500/month, the work we ship is identical. Only the
            price-per-client you pay us changes with volume. These seven items go out every month, on
            every tier.
          </p>
        </ScrollReveal>
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {INCLUDED.map((c) => (
            <StaggerItem key={c.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{c.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{c.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Pricing tiers</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Volume changes price. <em className="font-serif not-italic text-blue-600">Never scope.</em>
          </h2>
          <p className="mt-4 text-neutral-900/65 text-sm leading-relaxed">
            Three tiers, one engine. There is no stripped-down version and nothing is held back for
            higher tiers.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Tier</th>
                  <th className="px-5 py-4 font-medium">Per client, per month</th>
                  <th className="px-5 py-4 font-medium">Client volume</th>
                  <th className="px-5 py-4 font-medium">What changes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Starter</td>
                  <td className="px-5 py-4 text-blue-600 font-semibold">$250</td>
                  <td className="px-5 py-4 text-neutral-900/70">1&ndash;4 clients</td>
                  <td className="px-5 py-4 text-neutral-900/70">Nothing. Full scope, full reporting, 14-day onboarding.</td>
                </tr>
                <tr className="border-b border-neutral-200/5 last:border-0 bg-blue-600/5">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Growth</td>
                  <td className="px-5 py-4 text-blue-600 font-semibold">$200</td>
                  <td className="px-5 py-4 text-neutral-900/70">5&ndash;14 clients</td>
                  <td className="px-5 py-4 text-neutral-900/70">Nothing. Same deliverables, same reporting, same SLA.</td>
                </tr>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Scale</td>
                  <td className="px-5 py-4 text-blue-600 font-semibold">$150</td>
                  <td className="px-5 py-4 text-neutral-900/70">15+ clients</td>
                  <td className="px-5 py-4 text-neutral-900/70">Nothing. Same deliverables, same reporting, same SLA.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-neutral-900/45">
            No setup fee, no onboarding fee. Annual billing takes 20% off the total. Your resale price is
            your decision — the{" "}
            <Link
              href="/pricing?audience=agency#plans"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              partner pricing plans
            </Link>{" "}
            show every tier, and the{" "}
            <Link
              href="/for-agencies"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              partner program
            </Link>{" "}
            shows the margin arithmetic.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Onboarding</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            14 days from signup to <em className="font-serif not-italic text-blue-600">first deliverable.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {ONBOARDING.map((s) => (
            <StaggerItem key={s.title}>
              <div className="bento bento-lg h-full">
                <span className="inline-flex h-9 px-3 items-center justify-center rounded-full bg-blue-600/15 text-blue-600 font-semibold text-xs uppercase tracking-widest">
                  Day {s.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-neutral-900">{s.title}</h3>
                <p className="mt-2 text-neutral-900/65 leading-relaxed">{s.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">White-label in practice</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Easy to claim. <em className="font-serif not-italic text-blue-600">Easy to fake.</em> Check these six.
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {[
            { t: "Your logo on everything", d: "Report, dashboard, document set, proposal. Not a footer — the primary asset." },
            { t: "Your domain, not theirs", d: "The dashboard and report live on your domain or your sending address." },
            { t: "Your client list stays yours", d: "We do not cross-sell to your clients and we do not contact them." },
            { t: "No vendor names in the build", d: "Not in copy, alt text, schema markup, the tracking layer or the footer." },
            { t: "Sent by you, on your schedule", d: "Reports go out from your email to your client on the date you chose." },
            { t: "A named human you can reach", d: "Someone senior who can answer a technical question mid-cycle." },
          ].map((c) => (
            <StaggerItem key={c.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{c.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{c.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Inside the engine</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Local, tracked, <em className="font-serif not-italic text-blue-600">and linked.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
          {[
            {
              t: "Local SEO, white-labelled",
              d: "Google Business Profile setup, NAP consistency across the citation set, local citations and geo-targeted content signals. Multi-location footprints are scoped as a per-project add-on.",
            },
            {
              t: "Rank tracking, already branded",
              d: "Ten keywords per client tracked in SE Ranking, with weekly rank pulls, SERP feature detection and competitor benchmarks, delivered as your dashboard and your PDF.",
            },
            {
              t: "Link building, included",
              d: "Four to eight placements a month from DR 30+ vetted publishers. Earned through digital PR, guest posting and link earning — no PBNs, no paid link buys.",
            },
          ].map((c) => (
            <StaggerItem key={c.t}>
              <div className="bento bento-lg h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{c.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{c.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Search vocabulary</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            White-label SEO companies, providers and services <em className="font-serif not-italic text-blue-600">are the same thing.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            You will meet all three phrases in your research, and they describe the same three decisions.
            A white-label SEO company is a firm with a contract behind it. A white-label SEO provider
            sells you the engine or the team that runs it. White-label SEO services is the plural form
            agencies use when they are shopping for a menu rather than a partner. The other modifier
            worth naming is white-label AI SEO: AI changes how the work is produced, not who it is
            attributed to. An AI-native provider is one where most production runs through an automated
            pipeline under human QA; a firm that mentions AI in its copy while still billing you for a
            full-time strategist is a different product with a different cost base. Ask what percentage
            is automated. We answer plainly: 80%, and the{" "}
            <Link
              href="#delivery-model"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              stage-by-stage breakdown above
            </Link>{" "}
            shows where the line sits.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Reseller language</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            The words every <em className="font-serif not-italic text-blue-600">reseller program</em> uses.
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.06}>
          {[
            { t: "Private label SEO", d: "The same arrangement as white label with a different label. Agencies say white label, marketers say private label." },
            { t: "SEO reseller / reseller program", d: "The commercial wrapper: a partner agreement, per-client pricing and a tier that unlocks as your client count grows." },
            { t: "Reseller packages", d: "Pre-built bundles of deliverables sold at a fixed monthly price per client, so you are not scoping each one from scratch." },
            { t: "Per-project pricing", d: "A one-off engagement with a fixed fee and scope — usually a migration, a rebuild or a standalone audit." },
            { t: "Per-client pricing", d: "A recurring monthly fee per active client. The only model where your margin compounds as the book grows." },
          ].map((c) => (
            <StaggerItem key={c.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{c.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{c.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Proof</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            The engine, on <em className="font-serif not-italic text-blue-600">real accounts.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.08}>
          <StaggerItem>
            <Link
              href="/case-studies/glenroy-smiles-dental"
              className="bento bento-lg group block h-full hover:border-blue-600/40 transition-colors"
            >
              <span className="pill pill-accent text-[10px]">Local SEO · 6 months</span>
              <h3 className="mt-4 text-xl font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">
                Melbourne metro dental group
              </h3>
              <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                Intent-mapped service and location pages, a technical rebuild and NAP consistency across
                the footprint.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-blue-600">
                Read the case study →
              </span>
            </Link>
          </StaggerItem>
          <StaggerItem>
            <Link
              href="/case-studies/route2health"
              className="bento bento-lg group block h-full hover:border-blue-600/40 transition-colors"
            >
              <span className="pill pill-accent text-[10px]">B2B healthcare · 6 months</span>
              <h3 className="mt-4 text-xl font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">
                Healthcare booking platform
              </h3>
              <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                1,800 suburb-level queries mapped to canonical landing pages, then a content engine to
                serve them.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-blue-600">
                Read the case study →
              </span>
            </Link>
          </StaggerItem>
        </StaggerGroup>
        <ScrollReveal delay={0.12} className="mt-8">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            More engagements, with the same detail, in the{" "}
            <Link
              href="/case-studies"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              full case study library
            </Link>
            .
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">The stack</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            We run the tools. <em className="font-serif not-italic text-blue-600">You do not buy seats.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            Audits, rank pulls and competitor benchmarks run on SE Ranking. Reporting is assembled in
            Looker Studio and rendered into your branded PDF and your live dashboard. If you would rather
            run the stack yourself, the{" "}
            <Link
              href="/white-label-seo-tools"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              white-label SEO tools hub
            </Link>{" "}
            is the long read, and our{" "}
            <Link
              href="/reviews/se-ranking"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              hands-on SE Ranking review
            </Link>{" "}
            covers the platform we run client campaigns on.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Your margin</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            You set the resale price. <em className="font-serif not-italic text-blue-600">We set the cost.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            The arithmetic — what a client costs you at each tier, and the margin band across a typical
            book — is a program-level number rather than a service number, so it lives on the{" "}
            <Link
              href="/for-agencies"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              white-label partner program page
            </Link>
            , alongside the partner kit.
          </p>
        </ScrollReveal>
      </Section>

      <FaqSection
        eyebrow="FAQ"
        title="What agencies ask before they start."
        items={whiteLabelFaq}
      />

      <CtaSection
        title={
          <>
            Start with one client. <em className="font-serif not-italic text-blue-600">Scale to fifteen.</em>
          </>
        }
        subhead="Send one domain, one full delivery cycle, two weeks. If it is not work you would put your own name on, there is nothing to cancel."
        primaryCta={{ label: "Become a partner", href: "/contact?type=agency#enquiry" }}
        secondaryCta={{ label: "See pricing", href: "/pricing?audience=agency#plans" }}
      />

      <Script
        id="ld-service-wlseo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: "White-Label SEO", description: "White-label SEO delivery for agencies. 80% automated, 20% senior strategist. $150-$250 per client per month, 14-day onboarding.", path: "/white-label-seo", serviceType: "White-Label SEO", priceRange: "$150-$250" })) }}
      />
      <Script
        id="ld-faq-wlseo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(whiteLabelFaq)) }}
      />
      <Script
        id="ld-bc-wlseo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "White-Label SEO", url: "/white-label-seo" }])) }}
      />
    </>
  );
}
