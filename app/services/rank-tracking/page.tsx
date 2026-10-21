import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { ServicePageTemplate } from "@/components/sections/service-page-template";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/badge";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { LinkButton } from "@/components/ui/button";
import {
  buildMetadata,
  faqSchema,
  serviceSchema,
  breadcrumbSchema,
  type FaqItem,
} from "@/lib/seo";
import {
  Layers,
  FileText,
  BarChart3,
  RefreshCw,
  Target,
  Swords,
  Check,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "White-Label Rank Tracking for Agencies",
  description:
    "Multi-client rank tracking in your brand: branded PDFs, live dashboards, weekly pulls and competitor benchmarks. From $150 per client per month.",
  path: "/services/rank-tracking",
});

/* ============================================================
   What we run on your behalf
   ============================================================ */

const deliverables = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Multi-project separation",
    description: "Every client gets an isolated project with its own keyword universe, competitor set and history. No filtering a shared workspace, no cross-client bleed.",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Branded monthly PDF",
    description: "Your logo, your palette, your domain, sent from your email address on your schedule. No vendor name, no vendor logo, no upgrade prompt under the charts.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Live client dashboard",
    description: "A Looker Studio dashboard on your domain, refreshed from the same data. Clients open a link. They never get a login for a tool they did not buy.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Weekly rank pulls",
    description: "Positions collected every week, not once a month. Weekly cadence catches a ranking drop in week two instead of explaining it in week five.",
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: "SERP feature detection",
    description: "We record who owns the local pack, People Also Ask boxes, image packs and AI Overviews, so the report shows real visibility rather than a bare position number.",
  },
  {
    icon: <Swords className="h-5 w-5" />,
    title: "Competitor benchmarks",
    description: "Two named competitors per client, tracked on the same keyword set, so the report answers the only question a client asks: are we still ahead?",
  },
];

/* ============================================================
   Single-client tool vs. agency-grade monitoring
   ============================================================ */

const capabilityRows = [
  ["Keyword universe", "One site, one list", "Per-client universe, cloned from your master list"],
  ["Report branding", "Vendor template, vendor logo", "Your logo, your colours, your domain"],
  ["Report sending", "Vendor sends it", "Scheduled from your email on your date"],
  ["Client login", "Client creates a vendor account", "Guest link, read-only, or no login at all"],
  ["Permissions", "One seat type", "Per-client scopes for managers and juniors"],
  ["Competitor tracking", "Manual, one competitor", "Two per client, tracked continuously"],
  ["SERP features", "Position only", "Local pack, PAA, image pack, AI Overviews"],
  ["Who does the work", "You, every month", "We run the pulls and build the report"],
];

/* ============================================================
   Tiers
   ============================================================ */

const tierRows = [
  ["Starter", "1-3 clients", "10 keywords per client", "Weekly pulls, monthly PDF", "Live dashboard"],
  ["Growth", "4-10 clients", "25 keywords per client", "Weekly pulls, monthly PDF", "Dashboard, competitor benchmarks"],
  ["Scale", "11+ clients", "50 keywords per client", "Weekly pulls, monthly PDF", "Dashboard, benchmarks, SERP features"],
];

/* ============================================================
   Report contents — text description in place of a sample image
   ============================================================ */

const reportContents = [
  "Cover page with the client name, your agency logo and the reporting period.",
  "Headline movement table: keyword, position now, position last period, delta, and the search volume behind the term.",
  "Share of Voice chart: the client against their two tracked competitors.",
  "SERP feature section showing which features the client owns and which the competitors own.",
  "Local pack section for multi-location clients, broken down by location.",
  "Work completed this month, written by a senior operator rather than auto-generated.",
  "Next month focus, with the two or three changes most likely to move the numbers.",
];
/* ============================================================
   FAQ
   ============================================================ */

const rankTrackingFaq: FaqItem[] = [
  {
    question: "What is white-label rank tracking?",
    answer:
      "Rank monitoring that an agency runs on behalf of its clients and delivers under the agency brand. You get branded reports, a live dashboard and competitor benchmarks without giving a client a login for a third-party tool.",
  },
  {
    question: "Which tool runs the tracking?",
    answer:
      "SE Ranking, because it is the only tracker we tested that ships multi-project separation, per-client permissions and custom branding without a custom build on top. We layer a Looker Studio dashboard on the same data.",
  },
  {
    question: "Do my clients need an account or a login?",
    answer:
      "No. The PDF is sent from your email address and the dashboard is reachable through a link on your domain. If a client prefers to browse the data directly, we issue a read-only guest seat.",
  },
  {
    question: "What happens when a client leaves?",
    answer:
      "Their project is archived, not deleted, and stays in your reporting history so a win six months later can still be evidenced. If they come back, the keyword history is intact.",
  },
  {
    question: "How many clients can you handle?",
    answer:
      "The Scale tier covers 11 clients and up, and there is no hard ceiling because the work runs on our side. More than 50 tracked keywords on one client is a scope conversation, not a limit.",
  },
  {
    question: "Is this different from the full white-label SEO package?",
    answer:
      "Yes. Rank tracking can be bought on its own. The full package adds technical audits, on-page work, content, backlinks and local optimisation. If you already run those, buy this one.",
  },
  {
    question: "How quickly do the first reports go out?",
    answer:
      "Onboarding takes 14 days from the moment we receive the client list and your brand assets. The first report lands at the end of that window. Mid-contract clients can get a one-off baseline pull.",
  },
];
export default function RankTrackingServicePage() {
  return (
    <>
      <ServicePageTemplate
        heroEyebrow="White-label service · Agencies"
        heroTitle={
          <>
            White-label rank tracking{" "}
            <em className="font-serif not-italic text-blue-600">for agencies.</em>
          </>
        }
        heroSubhead="We monitor your clients&rsquo; keywords, detect the SERP features they own, and deliver branded reports from your domain. You never log into a tracking tool."
        heroPrimaryCta={{
          label: "Talk to us about agency tracking",
          href: "/contact?type=agency#enquiry",
        }}
        heroSecondaryCta={{
          label: "See agency pricing",
          href: "/pricing?audience=agency#plans",
        }}
        heroTrustMicrocopy="Branded PDFs · Live dashboards · Weekly rank pulls · Competitor benchmarks"
        definition="White-label rank tracking is a monitoring service in which an agency tracks its clients&rsquo; keywords, detects SERP features, and delivers branded client-facing reports without the client ever seeing a third-party platform."

        whatWeDoEyebrow="What you get"
        whatWeDoTitle={
          <>
            The reporting, without{" "}
            <em className="font-serif not-italic text-blue-600">the tooling.</em>
          </>
        }
        whatWeDoSubhead="Rank tracking is the easiest thing for an agency to under-resource and the first thing a client notices is missing. Six deliverables, run on our side, in your name."
        features={deliverables}

        faqEyebrow="FAQ"
        faqTitle="White-label rank tracking, answered"
        faqSubhead="What agencies ask before they hand monitoring to someone else."
        faqItems={rankTrackingFaq}

        finalCtaTitle="Stop rebuilding the same report every month."
        finalCtaSubhead="Send us your client list and your brand assets. We will come back with an onboarding plan and the first reporting dates, in your name."
        finalCtaPrimary={{
          label: "Start agency tracking",
          href: "/contact?type=agency#enquiry",
        }}
        finalCtaSecondary={{
          label: "See agency pricing",
          href: "/pricing?audience=agency#plans",
        }}
      />

      {/* ============================================================
          The multi-client problem
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">The multi-client problem</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            A single-client tracker breaks{" "}
            <em className="font-serif not-italic text-blue-600">at the fourth client.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">
            Solo rank trackers are built for one site, one list and one person.
            An agency inherits that problem on day one. The keyword list for one
            client becomes the keyword list for all of them. The report carries
            the vendor logo. The client asks for a login, and now the client
            has an account with a tool they did not buy.
          </p>
          <p className="mt-4 text-neutral-900/70">
            The fix is not a better tool. It is separating the monitoring layer
            from the delivery layer, which is what this service does.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Capability</th>
                  <th className="px-5 py-4 font-medium">Single-client tracker</th>
                  <th className="px-5 py-4 font-medium">What we deliver</th>
                </tr>
              </thead>
              <tbody>
                {capabilityRows.map((row) => (
                  <tr key={row[0]} className="border-b border-neutral-200/5 last:border-0">
                    <td className="px-5 py-4 text-neutral-900/85 font-medium">
                      {row[0]}
                    </td>
                    <td className="px-5 py-4 text-neutral-900/55">{row[1]}</td>
                    <td className="px-5 py-4 text-neutral-900/80">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          What runs it
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Under the hood</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            One tracker, one{" "}
            <em className="font-serif not-italic text-blue-600">dashboard layer.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">
            We run SE Ranking as the monitoring engine. It gave us
            multi-project separation, per-client permissions and real branding
            controls out of the box, which makes the white-label work
            configuration rather than a custom build.
          </p>
          <p className="mt-4 text-neutral-900/70">
            On top of that we sit a Looker Studio dashboard on the same
            underlying data. The PDF is the artefact a client receives on
            schedule; the dashboard is the one they open between reports. Both
            come from a single pull, so they never disagree.
          </p>
          <p className="mt-4 text-neutral-900/70">
            For multi-location clients, SE Ranking&rsquo;s grid-point tracking
            handles the geographic spread. If you would rather run the
            monitoring yourself, our{" "}
            <Link
              href="/agency-rank-tracker"
              className="underline underline-offset-4 hover:text-blue-600"
            >
              agency rank tracker comparison
            </Link>{" "}
            covers which seat to buy.
          </p>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          What the delivered report contains
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Inside the report</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            What lands in the client&rsquo;s inbox{" "}
            <em className="font-serif not-italic text-blue-600">every month.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">
            Seven sections, in the same order every month, so your clients learn
            how to read it once and keep reading it. This is the full contents
            list of a delivered white-label rank report:
          </p>
        </ScrollReveal>

        <StaggerGroup className="mt-10 grid gap-3 md:grid-cols-2" stagger={0.05}>
          {reportContents.map((item, i) => (
            <StaggerItem key={i}>
              <div className="bento h-full flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600/15 text-blue-600 text-xs font-semibold">
                  {i + 1}
                </span>
                <p className="text-sm text-neutral-900/75 leading-relaxed">
                  {item}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* ============================================================
          Tiers
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Tiers</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Three tiers,{" "}
            <em className="font-serif not-italic text-blue-600">one engine.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">
            What changes between tiers is volume, not capability. Every tier
            gets the same white-label treatment, the same weekly cadence and
            the same senior review on the commentary.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Tier</th>
                  <th className="px-5 py-4 font-medium">Clients</th>
                  <th className="px-5 py-4 font-medium">Keywords tracked</th>
                  <th className="px-5 py-4 font-medium">Reporting</th>
                  <th className="px-5 py-4 font-medium">Also included</th>
                </tr>
              </thead>
              <tbody>
                {tierRows.map((row) => (
                  <tr key={row[0]} className="border-b border-neutral-200/5 last:border-0">
                    <td className="px-5 py-4 text-neutral-900/85 font-medium">
                      {row[0]}
                    </td>
                    <td className="px-5 py-4 text-neutral-900/80">{row[1]}</td>
                    <td className="px-5 py-4 text-neutral-900/80">{row[2]}</td>
                    <td className="px-5 py-4 text-neutral-900/80">{row[3]}</td>
                    <td className="px-5 py-4 text-neutral-900/80">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Section>

      {/* ============================================================
          How it folds into the wider package
          ============================================================ */}
      <Section>
        <ScrollReveal className="max-w-2xl">
          <Eyebrow className="mb-4">Bigger picture</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Rank tracking is{" "}
            <em className="font-serif not-italic text-blue-600">one line of work.</em>
          </h2>
          <p className="mt-4 text-neutral-900/70">
            If your clients are already getting audits, content and backlinks
            from somewhere else, buy this on its own. If you would rather hand
            over the whole engine and keep the client relationship, the{" "}
            <Link
              href="/white-label-seo"
              className="underline underline-offset-4 hover:text-blue-600"
            >
              white-label SEO package
            </Link>{" "}
            includes this monitoring work inside it, alongside technical
            audits, on-page execution, content, backlinks and local
            optimisation.
          </p>
          <p className="mt-4 text-neutral-900/70">
            Either way the client only ever deals with you, on your domain,
            under your brand. The{" "}
            <Link
              href="/for-agencies"
              className="underline underline-offset-4 hover:text-blue-600"
            >
              agency partner programme
            </Link>{" "}
            covers onboarding and how the monthly delivery cadence works across
            a whole roster.
          </p>
        </ScrollReveal>

        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-3" stagger={0.08}>
          {[
            {
              title: "Onboarding in 14 days",
              body: "Send the client list and your brand assets. We audit, set up the projects, build the dashboard and confirm the first reporting date.",
            },
            {
              title: "You keep the client",
              body: "Your domain, your email, your logo. We are invisible in the relationship and accountable for the numbers in the report.",
            },
            {
              title: "Escalation handled",
              body: "A client asking why a position dropped gets a senior answer about what changed and what happens next, not a tool export.",
            },          ].map((card) => (
            <StaggerItem key={card.title}>
              <div className="bento h-full">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/15 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">
                  {card.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* ============================================================
          CTA
          ============================================================ */}
      <Section>
        <ScrollReveal>
          <div className="rounded-3xl border border-blue-600/20 bg-blue-600/5 p-8 md:p-12">
            <h2 className="text-2xl md:text-4xl font-bold leading-tight tracking-tight">
              Send us three client domains. We will show you a sample report in
              your brand.
            </h2>
            <p className="mt-4 text-neutral-900/70 max-w-2xl">
              We pull the current positions, build the report structure around
              your branding and send it back before you commit to anything. If
              it does not look like something you would put in front of a
              client, we will tell you what to change.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton
                href="/contact?type=agency#enquiry"
                variant="primary"
                size="lg"
                magnetic
              >
                Request a sample report
              </LinkButton>
              <LinkButton
                href="/reviews/se-ranking/"
                variant="ghost"
                size="lg"
                className="btn-related"
              >
                Read the SE Ranking review
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {[
                "No seat to buy",
                "No dashboard to build",
                "No vendor branding",
                "Cancel any month",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-neutral-900/75"
                >
                  <Check className="h-4 w-4 mt-0.5 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </Section>

      <Script
        id="ld-graph-rank-tracking"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              serviceSchema({
                name: "White-Label Rank Tracking for Agencies",
                description:
                  "Multi-client rank tracking delivered in the agency brand: branded monthly PDF reports, live Looker Studio dashboards, weekly rank pulls, SERP feature detection and competitor benchmarks.",
                path: "/services/rank-tracking",
                serviceType: "White-Label Rank Tracking",
              }),
              faqSchema(rankTrackingFaq),
              breadcrumbSchema([
                { name: "Home", url: "/" },
                { name: "Services", url: "/services" },
                {
                  name: "White-Label Rank Tracking",
                  url: "/services/rank-tracking",
                },
              ]),
            ],
          }),
        }}
      />
    </>
  );
}
