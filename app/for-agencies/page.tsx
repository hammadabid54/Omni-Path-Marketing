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
import { InlineMarginPanel } from "@/components/sections/margin-card";
import { Testimonials } from "@/components/sections/testimonials";
import { agencyFaq } from "@/content/faqs";
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "White-Label SEO Partner Program for Agencies",
  description:
    "The white-label partner program: eight services delivered under your brand. Margin math, partner kit, onboarding and agency case studies.",
  path: "/for-agencies",
});

/* ============================================================
   The program / partner overview page.
   Ownership split (decided in gsc-analysis/01-query-analysis.md §4.1):
   - THIS page owns: the program overview, the margin math, the partner
     testimonial, the partner kit and the program FAQ.
   - /white-label-seo owns: the service spec, the deliverables, the tier
     table, the 80/20 model and the onboarding sequence. Link, do not copy.
   ============================================================ */

// All white-label services use the same $150/$200/$250 tier structure
// (1 / 5+ / 15+ clients). Updated 2026-08-22 — same engine at every tier.
const SERVICES = [
  { label: "White-label SEO", price: "$150-250/client/mo", margin: "50–90%", resell: "$500-1,500/client/mo" },
  { label: "Paid Ads (Google / Meta)", price: "$150-250/client/mo", margin: "69–90%", resell: "$800-1,500/mo" },
  { label: "Branding", price: "$150-250/client/mo", margin: "Scope-dependent", resell: "$500-1,500" },
  { label: "Web & CRO", price: "$150-250/client/mo", margin: "Scope-dependent", resell: "$1,000-3,000" },
  { label: "Social Media", price: "$150-250/client/mo", margin: "75–92%", resell: "$1,000-1,800/mo" },
  { label: "TikTok + LinkedIn", price: "$150-250/client/mo", margin: "75–92%", resell: "$1,000-1,800/mo" },
  { label: "Email & Lifecycle", price: "$150-250/client/mo", margin: "75–92%", resell: "$1,000-1,800/mo" },
  { label: "Analytics", price: "$150-250/client/mo", margin: "75–92%", resell: "$1,000-1,800/mo" },
];

/** Program mechanics — the partnership, not the delivery timeline. */
const PROGRAM_STEPS = [
  { number: "1", title: "Apply", description: "Send us your agency profile, the clients you already run and the services you want to add. A short form and one call — no forty-page proposal." },
  { number: "2", title: "Get the partner kit", description: "Logo kit, report template, delivery calendar, proposal language and the client-facing document set. Everything is branded before your first client starts." },
  { number: "3", title: "Onboard a client", description: "Send us the domain. We audit it, build the 90-day roadmap and start producing deliverables under your brand." },
  { number: "4", title: "Bill your client", description: "You charge your client. We invoice you per client, per month. No setup fee, no minimum term beyond 30 days' notice." },
];

export default function ForAgenciesPage() {
  return (
    <>
      <Hero
        eyebrow="For agencies · white-label SEO partner program"
        title={
          <>
            Your <em className="font-serif not-italic text-blue-600">unfair advantage.</em>
          </>
        }
        subhead="Add eight services to your agency without hiring. White-labeled under your brand. Resell at your own prices. We do the work."
        primaryCta={{ label: "See partner pricing", href: "/pricing?audience=agency#plans" }}
        secondaryCta={{ label: "Talk to a partner manager", href: "/contact?type=agency#enquiry" }}
      />

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Services</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Eight services. <em className="font-serif not-italic text-blue-600">One margin opportunity.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">Resell any of these under your brand. Monthly gross margins below use the displayed price ranges and exclude your operating costs. Project-based branding and web work require an agreed scope.</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Service</th>
                  <th className="px-5 py-4 font-medium">From price</th>
                  <th className="px-5 py-4 font-medium">Gross margin</th>
                  <th className="px-5 py-4 font-medium">Resell at</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((s, i) => (
                  <tr key={i} className="border-b border-neutral-200/5 last:border-0">
                    <td className="px-5 py-4 text-neutral-900/85 font-medium">{s.label}</td>
                    <td className="px-5 py-4 text-neutral-900/70">{s.price}</td>
                    <td className="px-5 py-4 text-blue-600 font-semibold">{s.margin}</td>
                    <td className="px-5 py-4 text-neutral-900/70">{s.resell}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">The program</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            How the <em className="font-serif not-italic text-blue-600">partnership</em> works.
          </h2>
          <p className="mt-4 text-neutral-900/65 text-sm leading-relaxed">
            Four steps from application to your first invoice. The delivery itself — the monthly
            deliverables, the 80/20 model and the onboarding sequence — is documented separately so you
            can read it before you commit.
          </p>
        </ScrollReveal>
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {PROGRAM_STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <div className="bento bento-lg h-full">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/15 text-blue-600 font-semibold">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-neutral-900">{step.title}</h3>
                <p className="mt-2 text-neutral-900/65 leading-relaxed">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <ScrollReveal delay={0.12} className="mt-10">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            Everything you need to evaluate the delivery is on the{" "}
            <Link
              href="/white-label-seo"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              white-label SEO service page
            </Link>
            : the seven monthly deliverables, the tier table, the 80/20 automation split, the
            day-by-day onboarding and what white-label means in practice. If you have not read it yet,
            read it before you talk to us — it answers most of the questions a first call would.
          </p>
        </ScrollReveal>
      </Section>

      <InlineMarginPanel
        title="Your margin math (10 clients)"
        intro="Pick a tier, price your services, and keep the spread. No hires. No overhead. Zero delivery work for your team."
        rows={[
          { label: "You pay us (10 × $200)", value: "$2,000/mo" },
          { label: "You charge clients (10 × $700)", value: "$7,000/mo" },
          { label: "Your margin", value: "$5,000/mo", highlight: true },
        ]}
        footer="71% margin · Zero delivery work · Cancel anytime"
      />

      <CostComparison
        columns={["Per-client cost", "Annual cost (10 clients)", "Margin if resell at $700"]}
        rows={[
          { label: "In-house SEO hire", values: ["~~$800-1,200~~", "~~$96k-144k~~", "N/A"] },
          { label: "Other white-label providers", values: ["~~$400-800~~", "~~$48k-96k~~", "−14–43%"] },
          { label: "Omni Path", values: ["$200", "$24k", "71%"], highlight: true },
        ]}
        caption="Numbers are illustrative. Annual = 12 × monthly × clients. Resell at $700/client is the typical Growth tier price."
      />

      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Why agencies choose us</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Stay invisible. <em className="font-serif not-italic text-blue-600">Move fast.</em> Make more.
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.08}>
          {[
            { t: "You stay invisible", d: "Every report, dashboard, deliverable — your logo, your colors, your client list. We work behind the curtain." },
            { t: "You move fast", d: "14-day onboarding. Add a new service to your agency this week, not next quarter." },
            { t: "You make more margin", d: "60-70% on resold services. Higher than in-house delivery and higher than other white-label providers." },
            { t: "You scale without risk", d: "No hires. No salary. No overhead. Just a per-client fee that scales with your growth." },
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
          <p className="mt-4 text-neutral-900/65 text-sm leading-relaxed">
            Two engagements where the numbers are public, with the Search Console data behind them. These
            are the accounts you would point a prospective client at.
          </p>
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
                the footprint. Full search data and the month-by-month trajectory.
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
                serve them. The engagement that proves the model holds up at scale.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-blue-600">
                Read the case study →
              </span>
            </Link>
          </StaggerItem>
        </StaggerGroup>
        <ScrollReveal delay={0.12} className="mt-8">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            More engagements, with the same level of detail, in the{" "}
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
          <Eyebrow className="mb-4">Compare first</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            White-label SEO can be delivered <em className="font-serif not-italic text-blue-600">six ways.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            In-house hires, freelancer benches, offshore teams, SaaS reseller programs, local agency
            subcontractors and AI-native delivery engines. Each one has a different cost, a different
            management load and a different failure mode. We put all six side by side on cost per
            client, time to first deliverable, margin, reporting depth and lock-in — including where our
            own model is the wrong answer.
          </p>
          <p className="mt-5 text-neutral-900/70 leading-relaxed">
            Read it before you read a proposal from anybody, including us:{" "}
            <Link
              href="/white-label-seo-agency-comparison"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              the white-label SEO agency comparison
            </Link>
            .
          </p>
        </ScrollReveal>
      </Section>

      <Testimonials
        items={[
          {
            quote:
              "We used to outsource SEO at $600/client and barely break even. Omni Path does it for $200. We resell at $1,200 and pocket the difference. We doubled our margins in 90 days.",
            attribution: "James Mitchell",
            role: "Founder, Pixel & Co",
            highlight: "12 clients served via Omni Path",
          },
        ]}
      />

      <FaqSection eyebrow="FAQ" title="What agency partners ask." subhead="Straight answers, no pitch." items={agencyFaq} />

      <CtaSection
        title={
          <>
            Ready to add <em className="font-serif not-italic text-blue-600">eight services</em> to your agency?
          </>
        }
        subhead="See partner pricing, or talk to a partner manager about your specific niche."
        primaryCta={{ label: "See partner pricing", href: "/pricing?audience=agency#plans" }}
        secondaryCta={{ label: "Request a 15-min call", href: "/contact?type=agency#enquiry" }}
      />

      <Script
        id="ld-faq-agencies"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(agencyFaq)) }}
      />
      <Script
        id="ld-bc-agencies"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "For Agencies", url: "/for-agencies" }])) }}
      />
    </>
  );
}
