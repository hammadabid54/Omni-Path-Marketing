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
import { TldrBox } from "@/components/sections/tldr-box";
import type { FaqItem } from "@/lib/seo";
import {
  buildMetadata,
  faqSchema,
  itemListSchema,
  articleSchema,
  breadcrumbSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  // No "| Omni Path" suffix — app/layout.tsx appends it via the title template.
  // Final rendered title = "White-Label SEO Agency Comparison: 6 Models | Omni Path" (56).
  title: "White-Label SEO Agency Comparison: 6 Models",
  description:
    "In-house, offshore, PODs, SaaS resellers, or AI-native delivery? Compare six white-label SEO models on cost, speed, margin and reporting depth.",
  path: "/white-label-seo-agency-comparison",
});

/* ============================================================
   A buyer's guide to white-label SEO delivery models.
   Omni Path runs one of these six (model 6) and is described
   accurately, including where it is the wrong choice.
   ============================================================ */

const COMPARISON_ROWS = [
  {
    label: "In-house hire",
    values: [
      "$1,100–$2,600 loaded",
      "3–6 weeks",
      "Negative at $700",
      "Full — you own the stack",
      "1",
      "High — salary, notice, tools",
    ],
  },
  {
    label: "Freelancer network",
    values: [
      "$250–$700",
      "1–3 weeks",
      "0–64%",
      "Patchy — varies per freelancer",
      "1",
      "Low",
    ],
  },
  {
    label: "Offshore POD",
    values: [
      "$500–$900",
      "2–4 weeks",
      "−29% to 29%",
      "Good when briefed properly",
      "1–3",
      "Medium — retainer to the team",
    ],
  },
  {
    label: "SaaS reseller program",
    values: [
      "Seats + your own time",
      "Same day",
      "Whatever you can deliver",
      "Tool-native, branded by you",
      "1",
      "Low — but you are the delivery team",
    ],
  },
  {
    label: "Local agency subcontractor",
    values: [
      "$300–$600",
      "1–2 weeks",
      "14–57%",
      "Usually good, often unbranded",
      "1",
      "Low–medium",
    ],
  },
  {
    label: "AI-native delivery engine",
    values: [
      "$150–$250",
      "14 days",
      "60–70% band",
      "Branded PDF + live dashboard",
      "1",
      "Low — 30-day notice",
    ],
    highlight: true,
  },
];

const MODELS = [
  {
    id: "in-house",
    name: "1. In-house hire",
    lede: "You employ the strategist. Nothing is hidden, because there is no vendor.",
    body: [
      "You hire an SEO strategist or two. They run the audits, write the briefs, publish the content, do the outreach and build the reporting — on your brand, with your tools, on your payroll. No white-label theatre to perform, which matters when a client asks a hard question.",
      "The problem is overhead, not competence. A strategist costs a salary, on-costs, software and training. Spread that across one client it is brutal; across twenty it is the cheapest delivery in the market. The model only works once the book is big enough.",
      "Capacity is the other ceiling. One good strategist carries somewhere between eight and fifteen clients before the quality quietly slides. Past that you need a second hire — the decision you were trying to avoid.",
    ],
    fit: "Agencies treating SEO as a capability rather than a product line.",
    unfit: "Agencies that want to add a service next week without hiring.",
  },
  {
    id: "freelancers",
    name: "2. Freelancer network",
    lede: "A bench of specialists you brief, QA and package yourself.",
    body: [
      "You contract a writer here, an outreach specialist there, a technical person somewhere else, and you brief them into a service. The cost is genuinely low and genuinely variable — you pay for what you buy.",
      "What varies is the quality. Every freelancer re-reads the brief from scratch, none of them hold the client context from last month, and the monthly report falls to whoever has a free afternoon. The seams show.",
      "Reporting is the weakest surface. Unless you build that layer yourself, the client-facing output is assembled from whatever the freelancers hand back, and the format drifts every cycle.",
    ],
    fit: "Overflow, specialist bursts and one-off projects — an audit, a link push, a migration.",
    unfit: "A recurring monthly service where the client is paying for continuity.",
  },
  {
    id: "pod",
    name: "3. Offshore POD",
    lede: "A small dedicated team on a monthly retainer, working in your brand.",
    body: [
      "You rent a dedicated offshore team — usually a strategist plus an executor — for a monthly fee. They work exclusively on your accounts, in your brand, usually inside your working hours. It sits between hiring and freelancing on cost, and above both on reliability.",
      "The management tax is the part people underestimate. You become the account manager, the quality layer and the client-facing voice, and the value depends entirely on how well you brief. A POD without a strong brief produces competent work against the wrong objective — worse than obvious failure, because it looks fine until the month-six review.",
      "Staffing and onboarding take two to four weeks properly: slower than a freelancer bench, far faster than a hire.",
    ],
    fit: "Agencies with consistent volume and someone free to brief and QA.",
    unfit: "A one-client agency with nobody whose job is managing delivery.",
  },
  {
    id: "saas",
    name: "4. SaaS reseller program",
    lede: "You buy seats in an SEO platform and resell its output under your own logo.",
    body: [
      "The platforms are good. Semrush and SE Ranking both sell white-label reporting to agencies — custom domain, custom logo and colours, client seats and branded reports — and SE Ranking ships its rebrand capability as a separately sold agency pack. Mangools SERPWatcher covers the rank-tracking half of the job at a low per-seat cost. Ahrefs and Hunter.io are research tools rather than white-label platforms, so they sit on top of another model.",
      "Here is the honest part. A reseller program is priced per seat, per agency, not per client — which looks cheap until you count the person doing the work. The software hands you a rank checker and a report template. Someone still has to decide the strategy, write the content, build the links and answer the client.",
      "Which is a perfectly good model. It is right if you already have a delivery team and want their output to look professional, and wrong if you are trying to avoid having a delivery team at all.",
    ],
    fit: "Agencies that already have delivery capability and want branded reporting.",
    unfit: "Agencies buying software expecting it to deliver for them.",
  },
  {
    id: "subcontractor",
    name: "5. Local agency subcontractor",
    lede: "Another agency does the work and invoices you per client.",
    body: [
      "You find a good shop — usually in your own country — and subcontract the delivery. They invoice you per client per month, you resell at your own price, and everyone keeps their day job. Many of these agencies are stronger on local and multi-location work than generalists, because that is their whole business.",
      "Two things to verify before you hand over a client list: branding and discretion. Some will put your logo on everything; some will not, and you find that out when the client is on a call with them. And you are trusting another agency with the identity of your clients, which is a bigger ask when you are both selling to the same market.",
      "Reporting is usually good, because these are agencies that report to their own clients too. Just check the reports carry your brand rather than theirs.",
    ],
    fit: "Agencies needing local or multi-location delivery they cannot staff.",
    unfit: "Agencies where the client relationship is the product.",
  },
  {
    id: "engine",
    name: "6. AI-native delivery engine",
    lede: "An automated production pipeline with a senior strategist owning the judgement. This is us.",
    body: [
      "This is the model Omni Path runs, so treat the description as a disclosure rather than a sales position. A production pipeline does the repeatable 80% — crawls, audits, briefs, drafts, on-page changes, internal links, rank pulls and report assembly — and a senior strategist owns the 20% that needs judgement: priorities, accuracy, edge cases, and the reply when a client asks why a page did not move.",
      "The cost is $150 to $250 per client per month depending on volume, with no separate seat cost because we run the tool stack ourselves. Audits and rank data come from SE Ranking; reporting is assembled in Looker Studio and rendered into a branded PDF plus a live dashboard on your domain.",
      "Two honest limits. If your client requires every word to be written by a named human, machine drafts are the wrong answer. And we do not guarantee rankings — nobody who does is telling you the truth.",
    ],
    fit: "Agencies adding SEO as a product line without hiring anyone.",
    unfit: "Agencies whose clients demand bespoke, deeply researched long-form at volume.",
  },
];

const QUESTIONS = [
  "What percentage of the work is automated? Get a number, not an adjective. A vendor who cannot answer this is selling a story.",
  "Who is the named human, and how many accounts do they carry? A senior strategist across forty accounts is a subcontractor with a better title.",
  "What exactly do I receive each month, in quantities rather than outcomes? Blog posts, links, tracked keywords, audits — counts, not vibes.",
  "Can I see a report generated in my brand with my client named in it? Not a mock-up. A real one, redacted.",
  "What does month four look like, not month one? Most proposals show the launch. Ask what the fourth invoice buys.",
  "Which tools do you run, and who pays for the seats? A vendor who hides the stack hides something about the price or the quality.",
  "Where do the links come from? Ask for the last ten placements with the publishing domains. It is the fastest way to identify a network.",
  "What happens to my clients and my data if I leave, or if you stop trading?",
  "What is the notice period and the exit process? Thirty days with no clawback is fair. Twelve months with a repayment clause is a warning.",
];

const RED_FLAGS = [
  { t: "Guaranteed rankings", d: "Nobody can guarantee a ranking. A vendor who offers one is buying your links or planning to disappoint you in month four." },
  { t: "PBNs dressed as outreach", d: "Ask for the last ten placements with the publishing domain. A site you have never heard of, with a page published the week before your link appeared, is a network." },
  { t: "Unlimited deliverables", d: "Unlimited articles is a content farm with your logo on it. Your client will notice the quality cliff, and so will the search engines." },
  { t: "No named human", d: "If there is no person whose name can go in an email, there is no strategy. You are buying templates with a delivery time attached." },
  { t: "A demo but no real sample", d: "Ask for a redacted report from a live account. A demo can be built by hand in an afternoon." },
  { t: "They will not name the tools", d: "Some vendors hide the stack because the margins do not survive it being visible." },
  { t: "Long lock-in with a clawback", d: "If leaving costs money, you will not leave when the service is not working. That is the point of the clause." },
];

const SCORECARD = [
  { c: "Named senior human", q: "Who, and how many accounts do they carry?", good: "A named strategist, a load per account you can be told, and a way to reach them mid-cycle." },
  { c: "Quantified deliverables", q: "How many posts, links, tracked keywords per month?", good: "Counts in the contract, not adjectives. Same counts at every tier." },
  { c: "Real white-label depth", q: "Whose domain, logo and sending address?", good: "Yours, with no vendor name in copy, alt text, schema or metadata." },
  { c: "Reporting depth", q: "What is in the report beyond rankings?", good: "Rank movement, SERP features, competitor movement, what changed and what is planned next." },
  { c: "Link provenance", q: "Where do the last ten placements come from?", good: "Named publishing domains you can visit, with traffic and authority figures you can check." },
  { c: "Exit terms", q: "What happens to the clients and data if you stop?", good: "Thirty-day notice, no clawback, and the client data and dashboards stay yours." },
  { c: "Honest failure modes", q: "What is this model bad at?", good: "A specific answer. Any vendor who says they fit every client is not answering." },
];

const SCENARIOS = [
  { t: "One client, one service, no ops capacity", d: "An AI-native delivery engine, or a local agency subcontractor if the work is location-specific. Do not hire for a single account." },
  { t: "Five to fifteen clients, one strategist already", d: "Compare an offshore POD against an AI-native engine, and price the difference in management hours, not fees." },
  { t: "Twenty or more clients, SEO as a product line", d: "Hire. At that volume the employment math beats every external model." },
  { t: "You want the platform, not the outcome", d: "A SaaS reseller program — and accept that you are the delivery team. Budget for it as headcount." },
  { t: "Local and multi-location heavy", d: "A local agency subcontractor. Local SEO is the one area where a local shop usually beats a national delivery engine." },
];

const guideFaq: FaqItem[] = [
  {
    question: "Which white-label SEO model is cheapest?",
    answer:
      "Freelancers, on raw cost — and they are also the model most likely to cost you the client. On cost per client that survives contact with a real retainer, the AI-native delivery engine sits lowest, because the reporting, tooling and quality assurance are inside the per-client fee. Cheapness only matters if the client stays.",
  },
  {
    question: "Is white-label SEO worth it for a small agency?",
    answer:
      "Yes, if you are adding a service line you cannot staff, and no if you are adding one service to one client. Below roughly three clients the setup cost, the briefing cost and the reporting time eat the margin. Above three, the per-client economics start working.",
  },
  {
    question: "What is the difference between white-label SEO and an SEO reseller program?",
    answer:
      "White-label describes attribution — the work is delivered under your brand. A reseller program describes the commercial arrangement — a partner agreement, per-client wholesale pricing and a tier that unlocks with volume. Ask for the wholesale rate and the client-facing deliverables separately.",
  },
  {
    question: "How do I check a provider is genuinely white-label?",
    answer:
      "Ask for three things: a report sent in your brand from your email address, a live dashboard on your domain, and a sample of the raw deliverable. Then check for vendor names in the alt text, the schema markup and the tracking layer, which is where white-label leaks usually hide.",
  },
  {
    question: "Can I use a white-label provider and still use my own tools?",
    answer:
      "Usually yes, and it is worth doing deliberately. Many providers will run inside your Ahrefs, Semrush or SE Ranking account so the data stays in your workspace. Where a provider insists on its own stack, ask whether you get read access and whether you can export the data when you leave.",
  },
  {
    question: "What is the minimum number of clients I need for white-label SEO to work?",
    answer:
      "One, if the provider takes the fixed overhead — audit, tooling, reporting setup — rather than spreading it across your book. Where you are buying delivery per client and building your own reporting layer, three is the practical floor.",
  },
];

export default function WhiteLabelSeoAgencyComparisonPage() {
  return (
    <>
      <Hero
        eyebrow="White-label SEO · Buyer's guide"
        title={
          <>
            Six ways to deliver <em className="font-serif not-italic text-blue-600">white-label SEO</em>, side by side.
          </>
        }
        subhead="In-house hires, freelancer benches, offshore teams, SaaS reseller programs, local agency subcontractors and AI-native delivery engines — scored on the same six questions. Omni Path runs one of these six."
        primaryCta={{ label: "See the comparison table", href: "#comparison" }}
        secondaryCta={{ label: "Jump to the scorecard", href: "#scorecard" }}
      />

      <TldrBox
        items={[
          "The model most agencies get wrong is the SaaS reseller program: the software is priced per seat, the work is still yours.",
          "Your margin is (resale price − cost to deliver) ÷ resale price. The number most agencies use is wrong because it ignores their own time.",
          "Any provider promising guaranteed rankings, unlimited deliverables or a network of publishing sites is a walk-away.",
          "Ask for a redacted report from a live account and the last ten link placements. That request filters most vendors out.",
          "Omni Path is model 6 in this guide. We describe our own weaknesses in the same section as everyone else.",
        ]}
      />

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Before the comparison</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            What &quot;white-label&quot; has to mean <em className="font-serif not-italic text-blue-600">before you compare anything.</em>
          </h2>
          <p className="mt-6 text-lg text-neutral-900/80 leading-relaxed">
            White-label SEO is SEO delivery performed by a second party and delivered under the buying
            agency&apos;s own brand. The client receives the strategy, the work and the reporting. The
            agency sells it. The provider never appears in the deliverables, the dashboard, the email
            domain or the invoice.
          </p>
          <p className="mt-5 text-neutral-900/70 leading-relaxed">
            Every model below does that or does not. The differences are everything else: what it costs per
            client, how long before the first deliverable lands, how much of your week it consumes, how
            deep the reporting goes, and what it costs to walk away. One disclosure first: we sell one of
            these six, and we have tried to describe it with the same scepticism we apply to the other
            five — including where it is the wrong answer.
          </p>
        </ScrollReveal>
      </Section>

      <Section id="comparison" spacing="tight">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">The comparison</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Six models, <em className="font-serif not-italic text-blue-600">six questions.</em>
          </h2>
        </ScrollReveal>
      </Section>

      <CostComparison
        columns={[
          "Cost to deliver 1 client / mo",
          "Time to first deliverable",
          "Margin if you resell at $700",
          "Reporting depth",
          "Minimum volume",
          "Lock-in",
        ]}
        rows={COMPARISON_ROWS}
        caption="Illustrative estimates, not quotes. The margin column assumes you resell at $700 per client per month. Omni Path's figure is its published margin band across reseller pricing rather than a spot figure at $700. Loaded cost for an in-house hire includes salary, on-costs, software and training."
      />

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">In detail</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            How each model <em className="font-serif not-italic text-blue-600">actually works.</em>
          </h2>
        </ScrollReveal>

        <div className="mt-12 flex flex-col gap-5">
          {MODELS.map((m, i) => (
            <ScrollReveal key={m.id} delay={i * 0.04}>
              <div className="bento bento-lg">
                <h3 className="text-2xl font-bold tracking-tight text-neutral-900">{m.name}</h3>
                <p className="mt-2 text-neutral-900/70 leading-relaxed">{m.lede}</p>
                <div className="mt-5 flex flex-col gap-4">
                  {m.body.map((p) => (
                    <p key={p.slice(0, 32)} className="text-sm text-neutral-900/70 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-blue-600/20 bg-blue-600/4 p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">Right for</p>
                    <p className="mt-2 text-sm text-neutral-900/75 leading-relaxed">{m.fit}</p>
                  </div>
                  <div className="rounded-2xl border border-neutral-200/8 bg-neutral-900/2 p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-900/50">Wrong for</p>
                    <p className="mt-2 text-sm text-neutral-900/75 leading-relaxed">{m.unfit}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">The arithmetic</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            How to calculate <em className="font-serif not-italic text-blue-600">your actual margin.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            The formula is trivial and almost everybody gets it wrong, because most agencies count the
            wholesale fee and forget their own time. Margin per client is{" "}
            <span className="text-neutral-900/90 font-medium">
              (resale price − cost to deliver) ÷ resale price
            </span>
            , and cost to deliver is the wholesale fee plus a share of your own hours.
          </p>
          <p className="mt-5 text-neutral-900/70 leading-relaxed">
            A worked example. You resell a client at $700 per month and delivery costs you $250 — $450 of
            margin, or 64%. Now add the two hours a month you spend reading their report, answering
            questions and chasing the invoice. At a $65/hour loaded cost of your own time that is $130
            more, and your real margin is $320, or 46%. The first number was not a lie. It was just
            incomplete.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Cost you forgot to count</th>
                  <th className="px-5 py-4 font-medium">Typical hidden cost</th>
                  <th className="px-5 py-4 font-medium">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Reporting and client contact</td>
                  <td className="px-5 py-4 text-neutral-900/70">2–4 hours per client per month</td>
                  <td className="px-5 py-4 text-neutral-900/70">The largest hidden cost in every model except the one that builds the reporting for you.</td>
                </tr>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Scope creep</td>
                  <td className="px-5 py-4 text-neutral-900/70">One extra request per quarter</td>
                  <td className="px-5 py-4 text-neutral-900/70">A migration, a new location or a campaign request is in no package. Price it separately or absorb it forever.</td>
                </tr>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Sales and onboarding</td>
                  <td className="px-5 py-4 text-neutral-900/70">Paid hours per new client</td>
                  <td className="px-5 py-4 text-neutral-900/70">Cheap delivery with an expensive sales process is not a margin.</td>
                </tr>
                <tr className="border-b border-neutral-200/5 last:border-0">
                  <td className="px-5 py-4 text-neutral-900/85 font-medium">Churn</td>
                  <td className="px-5 py-4 text-neutral-900/70">One full month of delivery per departure</td>
                  <td className="px-5 py-4 text-neutral-900/70">A client who leaves in month three cost you three months of delivery and two months of revenue.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-neutral-900/45">
            If you want the version of this arithmetic with our delivery costs in it, the partner pricing
            page has the numbers.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Before you sign</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Nine questions that <em className="font-serif not-italic text-blue-600">flush out everything.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            Send these to every vendor on your shortlist, including us. A good answer takes a paragraph.
          </p>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {QUESTIONS.map((q, i) => (
            <StaggerItem key={q}>
              <div className="bento h-full">
                <span className="font-mono text-xs text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-sm text-neutral-900/80 leading-relaxed">{q}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Red flags</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            What <em className="font-serif not-italic text-blue-600">disqualifies</em> a provider.
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            Any one of these is enough to walk. The last three are worth testing rather than asking.
          </p>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.05}>
          {RED_FLAGS.map((r) => (
            <StaggerItem key={r.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{r.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{r.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section id="scorecard">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">The scorecard</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Run this against <em className="font-serif not-italic text-blue-600">any provider.</em> Including us.
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            Seven criteria. Ask each question, write down the answer, then write down a second vendor&apos;s
            answer so you can compare sentences instead of impressions.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08} className="mt-10">
          <div className="overflow-x-auto rounded-2xl border border-neutral-200/8">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200/8 text-neutral-900/55 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-4 font-medium">Criterion</th>
                  <th className="px-5 py-4 font-medium">Ask this</th>
                  <th className="px-5 py-4 font-medium">A good answer sounds like</th>
                </tr>
              </thead>
              <tbody>
                {SCORECARD.map((s) => (
                  <tr key={s.c} className="border-b border-neutral-200/5 last:border-0">
                    <td className="px-5 py-4 text-neutral-900/85 font-medium">{s.c}</td>
                    <td className="px-5 py-4 text-neutral-900/70">{s.q}</td>
                    <td className="px-5 py-4 text-neutral-900/70">{s.good}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Section>

      <Section spacing="tight">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Ours, scored</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            How Omni Path scores <em className="font-serif not-italic text-blue-600">against our own sheet.</em>
          </h2>
          <div className="mt-8 flex flex-col gap-4">
            {[
              { t: "Strong", d: "Named senior human. Every account has a strategist who can answer a technical question mid-cycle, and you can hand that channel to your own account lead. Deliverables are quantified and identical at every tier. Reporting goes out in your brand from your email address, with a live dashboard on your domain." },
              { t: "Strong, with a caveat", d: "Link provenance is good — DR 30+ placements from vetted publishers, earned through outreach, digital PR, guest posting and link earning, with no PBNs and no paid link buys. The caveat is that we cannot show you a sample report from a live account until you are onboarding, because our accounts are client-named." },
              { t: "Honest weakness", d: "Quantified deliverables are a monthly count, not a quality guarantee. Two to four blog posts per month are machine-drafted and human-edited. If your client requires every word written by a named human, or needs deeply researched long-form at volume, this is the wrong model and we will say so on the first call." },
              { t: "Honest weakness", d: "We do not guarantee rankings, and neither should you. What we guarantee is the deliverable counts, the branded reporting, the 14-day onboarding and a named strategist. Outcomes in organic search depend on the client's site, their market and their patience." },
            ].map((r) => (
              <div key={r.t} className="bento">
                <h3 className="text-lg font-semibold text-neutral-900">{r.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{r.d}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Choosing</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Which model fits <em className="font-serif not-italic text-blue-600">your agency.</em>
          </h2>
        </ScrollReveal>
        <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2" stagger={0.05}>
          {SCENARIOS.map((s) => (
            <StaggerItem key={s.t}>
              <div className="bento h-full">
                <h3 className="text-lg font-semibold text-neutral-900">{s.t}</h3>
                <p className="mt-2 text-sm text-neutral-900/65 leading-relaxed">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <ScrollReveal delay={0.1} className="mt-10">
          <p className="text-sm text-neutral-900/65 leading-relaxed">
            If you have read this far and landed on the delivery-engine model, the{" "}
            <Link
              href="/white-label-seo"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              white-label SEO service page
            </Link>{" "}
            has the full delivery spec: the seven monthly deliverables, the tier table, the day-by-day
            onboarding and what white-label means in practice. The{" "}
            <Link
              href="/pricing?audience=agency#plans"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              partner pricing
            </Link>{" "}
            has the wholesale rates, and the{" "}
            <Link
              href="/white-label-seo-tools"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              white-label SEO tools hub
            </Link>{" "}
            covers the stack we run if you would rather run it yourself.
          </p>
        </ScrollReveal>
      </Section>

      <Section>
        <ScrollReveal className="max-w-3xl">
          <Eyebrow className="mb-4">Proof</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            The model, on <em className="font-serif not-italic text-blue-600">a real account.</em>
          </h2>
          <p className="mt-6 text-neutral-900/70 leading-relaxed">
            The healthcare booking platform engagement is the clearest test of whether a delivery engine
            holds up at scale: 1,800 suburb-level queries mapped to canonical landing pages, then a
            content engine to serve them over six months. The full Search Console data is public. See{" "}
            <Link
              href="/case-studies/route2health"
              className="text-blue-600 underline underline-offset-4 hover:underline"
            >
              the Route2Health case study
            </Link>
            .
          </p>
        </ScrollReveal>
      </Section>

      <FaqSection
        eyebrow="FAQ"
        title="Questions the comparison raises."
        items={guideFaq}
      />

      <CtaSection
        title={
          <>
            Still comparing? <em className="font-serif not-italic text-blue-600">Start with one client.</em>
          </>
        }
        subhead="One domain, one full delivery cycle, fourteen days. If it is not work you would put your own name on, there is nothing to cancel."
        primaryCta={{ label: "Become a partner", href: "/contact?type=agency#enquiry" }}
        secondaryCta={{ label: "See pricing", href: "/pricing?audience=agency#plans" }}
      />

      <Script
        id="ld-list-wlseo-comparison"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema({ name: "Six white-label SEO delivery models", path: "/white-label-seo-agency-comparison", items: MODELS.map((m) => ({ name: m.name, description: m.lede })) })) }}
      />
      <Script
        id="ld-article-wlseo-comparison"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ headline: "White-label SEO agency comparison: six delivery models compared", description: "In-house, freelancers, offshore PODs, SaaS reseller programs, local agency subcontractors and AI-native delivery engines compared on cost, speed, margin, reporting depth and lock-in.", path: "/white-label-seo-agency-comparison", author: "Omni Path Marketing" })) }}
      />
      <Script
        id="ld-faq-wlseo-comparison"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(guideFaq)) }}
      />
      <Script
        id="ld-bc-wlseo-comparison"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "White-Label SEO", url: "/white-label-seo" }, { name: "Agency Comparison", url: "/white-label-seo-agency-comparison" }])) }}
      />
    </>
  );
}
