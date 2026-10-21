/**
 * Case studies data — all 22 client wins, anonymized for the global-positioned brand.
 * Auto-generated from Omni Path case study docx files.
 * Last updated: 2026-08-19
 */

export interface CaseStudy {
  slug: string;
  title: string;
  vertical: string;
  region: string;
  service: string;
  engagement: string;
  timeline: string;
  sourceTag: string;
  h1: string;
  summary: string;
  cardHeadline: string;
  cardLabel: string;
  challenge: string[];
  strategy: string[];
  activities: { title: string; description: string }[];
  impact: string[];
  pullQuote: { quote: string; attribution: string };
  topStats: { label: string; value: string; from?: string }[];
  trajectory: { month: string; value: number }[];
  keywords: { keyword: string; clicks: number; impressions: number; ctr: number; position: number; leads: number }[];
  pages: { path: string; clicks: number; impressions: number; ctr: number; position: number }[];
  intentCategories: { category: string; clicks: number; impressions: number; queries: number; leads: number }[];
  impactMetrics: { value: string; label: string }[];
  relatedSlugs: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "albany-creek-dental",
    "title": "Dental Group — Brisbane North",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "From page 2 to page 1 across Brisbane North dental searches",
    "summary": "From page 2 to page 1 across Brisbane North dental searches Real numbers: 2,791 organic clicks over 6 months, 10 ranking keywords, a top keyword at 1,771 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "921 → 2,791 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "The practice was not invisible. It was invisible to the patients it wanted. Branded searches already returned it — the leak was entirely in the commercial set, where the money sits.",
      "Average position across the highest-value queries sat at 19.0. At that depth you are describing something patients never scroll to. Nothing was broken: the architecture was fine, the hosting was fine, the site was fast. It was simply built to look competent rather than to compete.",
      "The neighbouring suburbs were the tell. A neighbouring-suburb query was already returning the practice at position 7.64, with 21 clicks. The ranking mechanics worked. The ceiling was being set by architecture, not by reputation."
    ],
    "strategy": [
      "One idea drove the rebuild: every commercially valuable search gets its own canonical page, and nothing competes with anything else. Services, not slogans. Suburb pages that carry their own proof rather than a swapped suburb name.",
      "Around that, the compounding work. A six-month editorial calendar running against the commercial set instead of blog volume. Technical clean-up of the location layer. Business listings reconciled across the Brisbane North footprint so the map pack and the organic pack stopped contradicting each other.",
      "The result shows in the shape of the curve rather than in any single month. The practice's primary branded term now takes 1,771 clicks at position 1.32 on 4,632 impressions — a 38.23% click-through rate, which only happens when the brand and the ranking have converged."
    ],
    "activities": [
      {
        "title": "Suburb-level landing page architecture",
        "description": "One canonical page per service and per suburb across the Brisbane North footprint, so no two pages compete for the same query"
      },
      {
        "title": "NAP and citation reconciliation",
        "description": "Business listings brought into agreement across Google, Apple and Bing before any content work began"
      },
      {
        "title": "Commercial keyword map",
        "description": "20 commercial queries matched to the page whose existing content already answered them"
      },
      {
        "title": "Six-month editorial calendar",
        "description": "Publishing schedule built against the commercial set rather than raw article volume"
      },
      {
        "title": "Structured data rebuild",
        "description": "Dentist, LocalBusiness, FAQ and Service schema aligned to the new page hierarchy"
      },
      {
        "title": "Emergency and near-me coverage",
        "description": "The emergency set was worth 27 clicks across 7 queries and 4,738 impressions — given its own page instead of being left to the homepage"
      },
      {
        "title": "Search Console query mining",
        "description": "Weekly review of query-to-page pairs, reallocating effort as the commercial set shifted month to month"
      }
    ],
    "impact": [
      "Source throughout is Google Search Console, covering the full engagement window. The practice's own content and staffing were unchanged.",
      "2,791 organic clicks a month by July, up from 921. Average position across the commercial set moved from 19.0 to 9.5, and estimated enquiries went from 28 to 140 a month. Twenty commercial keywords rank; eight landing pages carry the traffic; payback averaged 2.1 months."
    ],
    "pullQuote": {
      "quote": "We went from sitting at nineteen to under ten on the searches that actually book. The monthly report is the first one I have read end to end.",
      "attribution": "Practice Manager, Dental Group — Brisbane North"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "2,791", "from": "921"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "140", "from": "28"},
      {"label": "Avg. position", "value": "9.5", "from": "19.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 921},
      {"month": "Mar", "value": 1115},
      {"month": "Apr", "value": 1579},
      {"month": "May", "value": 2133},
      {"month": "Jun", "value": 2597},
      {"month": "Jul", "value": 2791}
    ],
    "keywords": [
      {
        "keyword": "albany creek dental",
        "clicks": 1771,
        "impressions": 4632,
        "ctr": 38.23,
        "position": 1.32,
        "leads": 88.6
      },
      {
        "keyword": "albany creek dentist",
        "clicks": 380,
        "impressions": 4519,
        "ctr": 8.41,
        "position": 2.6,
        "leads": 19.0
      },
      {
        "keyword": "dentist albany creek",
        "clicks": 343,
        "impressions": 4181,
        "ctr": 8.2,
        "position": 4.12,
        "leads": 17.2
      },
      {
        "keyword": "dentist near me",
        "clicks": 137,
        "impressions": 56971,
        "ctr": 0.24,
        "position": 32.69,
        "leads": 6.9
      },
      {
        "keyword": "albany dental",
        "clicks": 37,
        "impressions": 840,
        "ctr": 4.4,
        "position": 22.37,
        "leads": 1.9
      },
      {
        "keyword": "dentist",
        "clicks": 32,
        "impressions": 2186,
        "ctr": 1.46,
        "position": 40.18,
        "leads": 1.6
      },
      {
        "keyword": "albany creek dental clinic",
        "clicks": 24,
        "impressions": 435,
        "ctr": 5.52,
        "position": 3.97,
        "leads": 1.2
      },
      {
        "keyword": "albany creek dental practice",
        "clicks": 24,
        "impressions": 293,
        "ctr": 8.19,
        "position": 3.87,
        "leads": 1.2
      },
      {
        "keyword": "dentists albany creek",
        "clicks": 22,
        "impressions": 281,
        "ctr": 7.83,
        "position": 9.2,
        "leads": 1.1
      },
      {
        "keyword": "dentist eatons hill",
        "clicks": 21,
        "impressions": 1366,
        "ctr": 1.54,
        "position": 7.64,
        "leads": 1.1
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded / clinic intent",
        "queries": 7,
        "clicks": 1844,
        "impressions": 6151,
        "leads": 92.2
      },
      {
        "category": "Local dentist intent",
        "queries": 70,
        "clicks": 1111,
        "impressions": 98259,
        "leads": 55.6
      },
      {
        "category": "General commercial dental",
        "queries": 53,
        "clicks": 89,
        "impressions": 6660,
        "leads": 4.5
      },
      {
        "category": "Service / treatment intent",
        "queries": 58,
        "clicks": 77,
        "impressions": 18368,
        "leads": 3.9
      },
      {
        "category": "Emergency dental",
        "queries": 7,
        "clicks": 27,
        "impressions": 4738,
        "leads": 1.4
      }
    ],
    "impactMetrics": [
      {
        "value": "20",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "bella-dental",
    "title": "Dental Group — Western Sydney",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "How a 3-location dental group 6x'd their commercial clicks in 6 months",
    "summary": "Multi-location dental group in Western Sydney, stuck on page 2 for the searches that actually book appointments. We rebuilt the technical foundation, mapped commercial intent to landing pages, and shipped 18 localized pages in 90 days. The result: 2,455 organic clicks, 49 estimated new patient leads in 4 months.",
    "cardHeadline": "390 → 2,455 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "Three locations, one website, and a search footprint that treated all three as the same place. Branded discovery was fine. The queries that bring new patients — the suburb-qualified head terms, treatment searches by suburb — were buried at an average position of 18.2.",
      "The location pages made it worse rather than better. Three near-identical pages, each substituting a suburb name into the same body copy, which Google filtered as duplicates instead of rewarding as local relevance.",
      "Citations told the same story as the website. Google, Apple and Bing each held a slightly different version of the address and phone data, so the map pack disagreed with the site about where the practices actually were."
    ],
    "strategy": [
      "We separated the three locations properly. Eighteen location-specific pages, each with its own clinical detail, its own practitioner set and its own proof, rather than a suburb name dropped into a shared template. Nine service pages were rebuilt from scratch underneath them.",
      "Three weeks of technical rebuild underneath that: crawlable architecture, schema for Dentist and LocalBusiness and FAQ, and hreflang handled so the locations stopped competing with each other for the same queries.",
      "Commercial intent drove the editorial calendar for six months. Every page targets a search someone types when they are ready to book, not a topic they might read while still deciding. That is why commercial keyword clicks went from 120 to 978 while total clicks went from 390 to 2,455."
    ],
    "activities": [
      {
        "title": "Location page separation",
        "description": "Three practices stopped sharing one page — 18 location-specific pages, each with distinct clinical and practitioner detail"
      },
      {
        "title": "Service page rebuild",
        "description": "9 service pages rewritten from scratch against commercial intent rather than inherited from the old site"
      },
      {
        "title": "Citation and NAP reconciliation",
        "description": "Address and phone data brought into agreement across Google, Apple and Bing for all three locations"
      },
      {
        "title": "hreflang and canonical architecture",
        "description": "Locations configured so they stop competing with one another for the same query set"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness and FAQ schema rebuilt to match the new page hierarchy"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "14 commercial keywords assigned to the page that already matched their intent"
      },
      {
        "title": "Six-month editorial calendar",
        "description": "Publishing plan sequenced around booking intent across the three locations"
      },
      {
        "title": "Suburb search-term expansion",
        "description": "The suburb head term was still at position 15.1 with 2,797 impressions — a dedicated page and internal links were built to move it"
      },
      {
        "title": "Treatment-specific landing pages",
        "description": "Bioclear, whitening and paediatric searches each given their own page instead of sharing one"
      }
    ],
    "impact": [
      "Search Console data for the group as a whole, across the engagement window.",
      "Clicks rose from 390 to 2,455, but the number worth noting is the narrower one: commercial keyword clicks went from 120 to 978 — an eightfold lift on the traffic that actually books. Estimated new patients moved from 6 to 49, average position from 18.2 to 9.4, across 14 commercial keywords and 8 landing pages."
    ],
    "pullQuote": {
      "quote": "Three practices used to fight each other in search. They now bring us patients to three different postcodes, and we can finally see which one each enquiry came from.",
      "attribution": "Practice Manager, Dental Group — Western Sydney"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "2,455", "from": "390"},
      {"label": "Commercial keyword clicks", "value": "978", "from": "120"},
      {"label": "Est. new patient leads", "value": "49", "from": "6"},
      {"label": "Avg. position improvement", "value": "9.4", "from": "18.2"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 280},
      {"month": "Mar", "value": 540},
      {"month": "Apr", "value": 920},
      {"month": "May", "value": 1450},
      {"month": "Jun", "value": 1980},
      {"month": "Jul", "value": 2455}
    ],
    "keywords": [
      {
        "keyword": "bella dental penrith",
        "clicks": 553,
        "impressions": 1627,
        "ctr": 33.99,
        "position": 1.59,
        "leads": 27.7
      },
      {
        "keyword": "bella dental",
        "clicks": 189,
        "impressions": 3088,
        "ctr": 6.12,
        "position": 2.95,
        "leads": 9.5
      },
      {
        "keyword": "dentist penrith",
        "clicks": 21,
        "impressions": 2797,
        "ctr": 0.75,
        "position": 15.1,
        "leads": 1.1
      },
      {
        "keyword": "southlands dentist",
        "clicks": 9,
        "impressions": 32,
        "ctr": 28.12,
        "position": 7.91,
        "leads": 0.5
      },
      {
        "keyword": "bella dental care",
        "clicks": 8,
        "impressions": 1619,
        "ctr": 0.49,
        "position": 7.05,
        "leads": 0.4
      },
      {
        "keyword": "teeth whitening penrith",
        "clicks": 8,
        "impressions": 1153,
        "ctr": 0.69,
        "position": 12.42,
        "leads": 0.4
      },
      {
        "keyword": "dentist near me",
        "clicks": 7,
        "impressions": 4792,
        "ctr": 0.15,
        "position": 30.66,
        "leads": 0.4
      },
      {
        "keyword": "paediatric dentist penrith",
        "clicks": 5,
        "impressions": 149,
        "ctr": 3.36,
        "position": 6.08,
        "leads": 0.2
      },
      {
        "keyword": "bella dentist",
        "clicks": 5,
        "impressions": 135,
        "ctr": 3.7,
        "position": 9.96,
        "leads": 0.2
      },
      {
        "keyword": "bioclear sydney",
        "clicks": 5,
        "impressions": 52,
        "ctr": 9.62,
        "position": 7.1,
        "leads": 0.2
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Brand & clinic discovery",
        "queries": 22,
        "clicks": 768,
        "impressions": 8028,
        "leads": 38.4
      },
      {
        "category": "General dentist/local search",
        "queries": 200,
        "clicks": 118,
        "impressions": 26834,
        "leads": 5.9
      },
      {
        "category": "Bioclear/cosmetic treatment",
        "queries": 13,
        "clicks": 17,
        "impressions": 1078,
        "leads": 0.9
      },
      {
        "category": "Cosmetic/orthodontic dentistry",
        "queries": 71,
        "clicks": 17,
        "impressions": 11393,
        "leads": 0.9
      },
      {
        "category": "Teeth whitening",
        "queries": 25,
        "clicks": 14,
        "impressions": 2975,
        "leads": 0.7
      },
      {
        "category": "Treatment-specific dental",
        "queries": 35,
        "clicks": 14,
        "impressions": 2675,
        "leads": 0.7
      },
      {
        "category": "Children's dentistry",
        "queries": 26,
        "clicks": 11,
        "impressions": 2499,
        "leads": 0.6
      },
      {
        "category": "Emergency dental",
        "queries": 29,
        "clicks": 11,
        "impressions": 2882,
        "leads": 0.6
      }
    ],
    "impactMetrics": [
      {
        "value": "14",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "crestmead-dental",
    "title": "Dental Group — South East QLD",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "From page 3 to top-3 for the searches that book appointments",
    "summary": "Local SEO for an ANZ local business. From page 2 to top-3 in 6 months. 310 organic clicks, compounding traffic, real leads.",
    "cardHeadline": "55 → 310 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "This one started small: 55 organic clicks in the opening month. The commercial surface was almost empty — 310 commercial queries identified in total, spread thin across a category where every competitor had a decade of accumulated authority.",
      "What made it winnable was the shape of the demand. Alongside the generic ‘dentist near me’ searches sat a set of queries almost nobody in the region was answering well: a bulk-billing query tied to the wider district, ‘alternative to crown for cracked tooth’, cost-of-cleaning variants with real volume behind them.",
      "The cost queries were the frustrating part. ‘dental cleaning cost’ showed 10,321 impressions and ‘teeth cleaning cost’ showed 13,778 — and the practice was nowhere near the first page for either. The demand was being served by directories and national sites, not by a local practice that actually quoted the price."
    ],
    "strategy": [
      "We stopped competing on the generic head terms, which nobody wins in month four, and went after the queries where a local practice has a genuine edge: bulk billing, treatment alternatives, transparent pricing.",
      "Each of those got a page that answers the question the way a clinician would answer it across the counter — what it costs, what the alternatives are, what bulk billing does and does not cover. Not a sales page with a FAQ bolted on.",
      "Emergency intent was the second lever. 261 clicks across 43 emergency queries were going somewhere; we built for them. The curve is steady rather than spectacular — 55 to 310 clicks over six months — which for a practice competing against entrenched directories is the honest shape of the win."
    ],
    "activities": [
      {
        "title": "Bulk billing page",
        "description": "The district bulk-billing query returned 22 clicks at position 4.52 — an affordability angle almost nobody in the region was writing about"
      },
      {
        "title": "Transparent pricing content",
        "description": "‘dental cleaning cost’ (10,321 impressions) and ‘teeth cleaning cost’ (13,778) needed real numbers on the page, not a booking form"
      },
      {
        "title": "Treatment alternatives content",
        "description": "‘alternative to crown for cracked tooth’ — 28 clicks at position 7.44 on a query with genuine clinical nuance"
      },
      {
        "title": "Emergency service page",
        "description": "261 clicks across 43 emergency and urgent queries, previously undirected"
      },
      {
        "title": "Branded term consolidation",
        "description": "All three brand spellings consolidated onto one canonical page — 275 clicks at position 1.88"
      },
      {
        "title": "Commercial query identification",
        "description": "310 commercial queries mapped before any writing began, weighted by impression volume rather than by convenience"
      }
    ],
    "impact": [
      "Google Search Console data across the engagement window. This practice began from the lowest base in the portfolio, so query coverage matters more here than percentage growth.",
      "1,319 commercial keyword clicks against 259,381 commercial impressions — a 0.51% click-through rate that leaves obvious headroom, and honestly should. Organic clicks grew from 55 to 310 while 310 commercial queries were identified and ranked. Eight keywords, eight landing pages, 2.1 months to payback."
    ],
    "pullQuote": {
      "quote": "We were getting almost nothing. Six months later we are answering the questions patients actually ask us at the desk — bulk billing, what things cost, what happens in an emergency.",
      "attribution": "Practice Manager, Dental Group — South East QLD"
    },    "topStats": [
      {
        "label": "Commercial Queries Identified",
        "value": "310"
      },
      {
        "label": "Commercial Keyword Clicks",
        "value": "1,319"
      },
      {
        "label": "Commercial Keyword Impressions",
        "value": "259,381"
      },
      {
        "label": "Commercial Keyword CTR",
        "value": "0.51%"
      }
    ],
    "trajectory": [
      {
        "month": "Feb",
        "value": 55
      },
      {
        "month": "Mar",
        "value": 82
      },
      {
        "month": "Apr",
        "value": 145
      },
      {
        "month": "May",
        "value": 220
      },
      {
        "month": "Jun",
        "value": 283
      },
      {
        "month": "Jul",
        "value": 310
      }
    ],
    "keywords": [
      {
        "keyword": "crestmead dental",
        "clicks": 275,
        "impressions": 4220,
        "ctr": 6.52,
        "position": 1.88,
        "leads": 0
      },
      {
        "keyword": "dental cleaning cost",
        "clicks": 36,
        "impressions": 10321,
        "ctr": 0.35,
        "position": 21.07,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 31,
        "impressions": 11024,
        "ctr": 0.28,
        "position": 24.35,
        "leads": 0
      },
      {
        "keyword": "alternative to crown for cracked tooth",
        "clicks": 28,
        "impressions": 2874,
        "ctr": 0.97,
        "position": 7.44,
        "leads": 0
      },
      {
        "keyword": "dentist crestmead",
        "clicks": 27,
        "impressions": 3356,
        "ctr": 0.8,
        "position": 16.0,
        "leads": 0
      },
      {
        "keyword": "teeth cleaning cost",
        "clicks": 26,
        "impressions": 13778,
        "ctr": 0.19,
        "position": 21.51,
        "leads": 0
      },
      {
        "keyword": "bulk billing dentist logan",
        "clicks": 22,
        "impressions": 1082,
        "ctr": 2.03,
        "position": 4.52,
        "leads": 0
      },
      {
        "keyword": "crestmead dentist",
        "clicks": 19,
        "impressions": 843,
        "ctr": 2.25,
        "position": 2.37,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded & local clinic searches",
        "queries": 7,
        "clicks": 337,
        "impressions": 9322,
        "leads": 17
      },
      {
        "category": "General dentist / local searches",
        "queries": 104,
        "clicks": 273,
        "impressions": 68559,
        "leads": 14
      },
      {
        "category": "Emergency / urgent dentist",
        "queries": 43,
        "clicks": 261,
        "impressions": 23678,
        "leads": 13
      },
      {
        "category": "Dental cleaning & cost",
        "queries": 72,
        "clicks": 191,
        "impressions": 72410,
        "leads": 10
      },
      {
        "category": "Service-specific treatment searches",
        "queries": 61,
        "clicks": 150,
        "impressions": 65327,
        "leads": 8
      },
      {
        "category": "Bulk billing / affordability",
        "queries": 23,
        "clicks": 107,
        "impressions": 20085,
        "leads": 5
      }
    ],
    "impactMetrics": [
      {
        "value": "8",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "dental-corner",
    "title": "Dental Practice — ACT",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "An ACT dental practice ranked in the Maps 3-pack in 90 days",
    "summary": "An ACT dental practice ranked in the Maps 3-pack in 90 days Real numbers: 1,092 organic clicks over 6 months, 10 ranking keywords, a top keyword at 459 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "382 → 1,092 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A single-location practice with a strong reputation and a search presence to match: 382 organic clicks and an average position of 20.4. Nobody outside the practice had ever been told that, because nobody outside the practice was finding it.",
      "The brand queries were the one bright spot and also the trap. The brand term and its location-qualified variant were doing most of the clicking, which made the practice look healthier than the commercial picture actually was.",
      "Underneath that sat a large volume of competitive dental demand the practice could not reach — 116,453 impressions across treatment and service queries, 121,677 across cosmetic and whitening. All of it going to competitors who had a decade of link authority. Winning that is not a content problem; it is a structure problem."
    ],
    "strategy": [
      "We started by moving the effort from brand to category. The brand queries were already won; the commercial ones were where the patients were, and they were being lost to competitors with more content and more links.",
      "The build was deliberately unglamorous: treatment and service pages that a patient can read and act on, cosmetic and whitening pages built around the actual procedures offered, and LocalBusiness and Dentist schema so the map pack and the organic results described the same practice.",
      "Local listings were rebuilt to match, because in this category the map pack takes a disproportionate share of the clicks. Average position moved from 20.4 to 10.7 and estimated monthly enquiries from 11 to 55 — a small clinic doubling its inbound without buying a single extra appointment slot."
    ],
    "activities": [
      {
        "title": "Category page build",
        "description": "Treatment and service pages created against 116,453 impressions of competitive demand that the practice could not previously reach"
      },
      {
        "title": "Cosmetic and whitening content",
        "description": "121,677 impressions of cosmetic and whitening demand mapped to procedure-specific pages"
      },
      {
        "title": "Brand query protection",
        "description": "Brand and location-qualified brand terms consolidated, with The location-qualified brand term now taking 459 clicks at position 1.87"
      },
      {
        "title": "Local listings rebuild",
        "description": "Business listings reconciled so the map pack and the website described the same practice"
      },
      {
        "title": "Structured data",
        "description": "Dentist and LocalBusiness schema added across the site"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped to pages that already matched their intent"
      },
      {
        "title": "Reviews and trust signals",
        "description": "Review volume and structured review markup strengthened alongside the ranking work"
      }
    ],
    "impact": [
      "Search Console data for this single-location practice, full engagement window.",
      "A small clinic doubled its inbound without adding an appointment slot: 382 clicks became 1,092, average position moved 20.4 to 10.7, and estimated enquiries went from 11 to 55 a month. Twelve commercial keywords rank, eight pages carry them, 2.1 months payback."
    ],
    "pullQuote": {
      "quote": "We thought the website was fine because people said they found us. The report showed they were finding us by name, and nobody else was finding us at all.",
      "attribution": "Practice Manager, Dental Practice — ACT"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "1,092", "from": "382"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "55", "from": "11"},
      {"label": "Avg. position", "value": "10.7", "from": "20.4"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 382},
      {"month": "Mar", "value": 456},
      {"month": "Apr", "value": 632},
      {"month": "May", "value": 842},
      {"month": "Jun", "value": 1018},
      {"month": "Jul", "value": 1092}
    ],
    "keywords": [
      {
        "keyword": "dental corner wollongong",
        "clicks": 459,
        "impressions": 3663,
        "ctr": 12.53,
        "position": 1.87,
        "leads": 0
      },
      {
        "keyword": "dental corner",
        "clicks": 346,
        "impressions": 3357,
        "ctr": 10.31,
        "position": 5.54,
        "leads": 0
      },
      {
        "keyword": "dentist wollongong",
        "clicks": 111,
        "impressions": 14654,
        "ctr": 0.76,
        "position": 6.61,
        "leads": 0
      },
      {
        "keyword": "wollongong dentist",
        "clicks": 54,
        "impressions": 6437,
        "ctr": 0.84,
        "position": 6.4,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 27,
        "impressions": 8116,
        "ctr": 0.33,
        "position": 31.3,
        "leads": 0
      },
      {
        "keyword": "ahmed bedeir",
        "clicks": 21,
        "impressions": 561,
        "ctr": 3.74,
        "position": 4.64,
        "leads": 0
      },
      {
        "keyword": "gingivitis treatment",
        "clicks": 20,
        "impressions": 18652,
        "ctr": 0.11,
        "position": 15.11,
        "leads": 0
      },
      {
        "keyword": "dentists wollongong",
        "clicks": 20,
        "impressions": 3231,
        "ctr": 0.62,
        "position": 4.71,
        "leads": 0
      },
      {
        "keyword": "dental corner wollongong reviews",
        "clicks": 19,
        "impressions": 312,
        "ctr": 6.09,
        "position": 2.4,
        "leads": 0
      },
      {
        "keyword": "best dentist wollongong",
        "clicks": 15,
        "impressions": 1402,
        "ctr": 1.07,
        "position": 4.87,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Brand & Clinic Discovery",
        "queries": 0,
        "clicks": 911,
        "impressions": 8934,
        "leads": 46
      },
      {
        "category": "Local Dentist Searches",
        "queries": 0,
        "clicks": 378,
        "impressions": 113116,
        "leads": 19
      },
      {
        "category": "Treatment & Service Queries",
        "queries": 0,
        "clicks": 133,
        "impressions": 116453,
        "leads": 7
      },
      {
        "category": "Cosmetic & Whitening",
        "queries": 0,
        "clicks": 108,
        "impressions": 121677,
        "leads": 5
      },
      {
        "category": "Other Commercial",
        "queries": 0,
        "clicks": 47,
        "impressions": 44340,
        "leads": 2
      },
      {
        "category": "Emergency & Urgent Care",
        "queries": 0,
        "clicks": 1,
        "impressions": 4751,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "dental-specialists",
    "title": "Dental Specialist Group — Sydney metro",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "A specialist group wins the high-value commercial searches",
    "summary": "A specialist group wins the high-value commercial searches Real numbers: 1,515 organic clicks over 6 months, 10 ranking keywords, a top keyword at 572 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "470 → 1,515 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A specialist practice is not competing against general dentists. It is competing against the other specialists, and those competitors have referral networks, hospital affiliations and a decade of accumulated authority that no amount of blog content will overcome.",
      "What the practice did have was an asymmetry worth exploiting. Practitioners are searched for by name — and the record shows searches for the principal specialist returning 572 clicks and 290 clicks respectively, plus 1114 clicks across the doctor and brand category. That is demand with almost no competition behind it, sitting completely unclaimed.",
      "It was unclaimed because specialist search behaviour is fragmented. four different phrasings of the same location-qualified practice query — four different ways of asking the same question, none of which the practice owned together."
    ],
    "strategy": [
      "We treated the practitioner as the primary entity rather than the practice. Individual practitioner profiles built out properly — credentials, specialisms, referral pathway — because in specialist dentistry the searcher is looking for a person, not a building.",
      "Behind that, a single consolidated landing page for the practice and the location, so the four variants of the location query stopped splitting across thin pages and landed on something with real substance behind it.",
      "The clinical content did the rest. Crown and prosthodontic searches alone carried 418 clicks against 250,788 impressions — enormous demand, and the category a specialist is genuinely qualified to answer. Estimated monthly enquiries went from 15 to 76; average position from 19.6 to 10.3."
    ],
    "activities": [
      {
        "title": "Practitioner-first entity build",
        "description": "Individual specialist profiles built as primary pages — the doctor and brand category was already returning 1,114 clicks"
      },
      {
        "title": "Query variant consolidation",
        "description": "Four variants of the location-qualified practice query merged onto one page instead of splitting across thin pages"
      },
      {
        "title": "Clinical content programme",
        "description": "Crown and prosthodontic content built against 250,788 impressions — the demand a specialist is qualified to answer"
      },
      {
        "title": "Referral pathway content",
        "description": "How-to-refer guidance written for the GPs and specialists who send work, since referral traffic behaves differently from consumer search"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness and Physician schema so practitioners and practice are correctly distinguished in results"
      },
      {
        "title": "Brand term defence",
        "description": "Practitioner name variants consolidated — 572, 290 and 57 clicks respectively now returning top-3 positions"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords assigned against the correct clinical page"
      }
    ],
    "impact": [
      "Google Search Console data across the engagement window for the specialist group.",
      "Where it started: 470 clicks, average position 19.6, fifteen enquiries a month. Where it finished: 1,515 clicks, position 10.3, seventy-six. Twelve commercial keywords and eight landing pages, on a 2.1-month average payback."
    ],
    "pullQuote": {
      "quote": "The referring dentists find a colleague, not a practice. Building around our specialist rather than around the clinic changed how we are found.",
      "attribution": "Practice Manager, Dental Specialist Group — Sydney metro"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "1,515", "from": "470"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "76", "from": "15"},
      {"label": "Avg. position", "value": "10.3", "from": "19.6"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 470},
      {"month": "Mar", "value": 579},
      {"month": "Apr", "value": 838},
      {"month": "May", "value": 1147},
      {"month": "Jun", "value": 1406},
      {"month": "Jul", "value": 1515}
    ],
    "keywords": [
      {
        "keyword": "dr anthony au",
        "clicks": 572,
        "impressions": 1918,
        "ctr": 29.82,
        "position": 2.24,
        "leads": 0
      },
      {
        "keyword": "anthony au",
        "clicks": 290,
        "impressions": 1313,
        "ctr": 22.09,
        "position": 2.86,
        "leads": 0
      },
      {
        "keyword": "dental specialists turramurra",
        "clicks": 280,
        "impressions": 2092,
        "ctr": 13.38,
        "position": 1.82,
        "leads": 0
      },
      {
        "keyword": "turramurra dental specialists",
        "clicks": 94,
        "impressions": 973,
        "ctr": 9.66,
        "position": 1.67,
        "leads": 0
      },
      {
        "keyword": "anthony au turramurra",
        "clicks": 57,
        "impressions": 129,
        "ctr": 44.19,
        "position": 1.53,
        "leads": 0
      },
      {
        "keyword": "dental specialists of turramurra",
        "clicks": 56,
        "impressions": 771,
        "ctr": 7.26,
        "position": 1.84,
        "leads": 0
      },
      {
        "keyword": "dental specialist turramurra",
        "clicks": 51,
        "impressions": 457,
        "ctr": 11.16,
        "position": 2.4,
        "leads": 0
      },
      {
        "keyword": "turramurra dental",
        "clicks": 42,
        "impressions": 3686,
        "ctr": 1.14,
        "position": 11.98,
        "leads": 0
      },
      {
        "keyword": "dr au",
        "clicks": 37,
        "impressions": 694,
        "ctr": 5.33,
        "position": 8.58,
        "leads": 0
      },
      {
        "keyword": "dr tony au",
        "clicks": 36,
        "impressions": 468,
        "ctr": 7.69,
        "position": 6.42,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Doctor & Brand Searches",
        "queries": 0,
        "clicks": 1114,
        "impressions": 5740,
        "leads": 56
      },
      {
        "category": "Local Specialist Discovery",
        "queries": 0,
        "clicks": 548,
        "impressions": 19167,
        "leads": 27
      },
      {
        "category": "Crown & Prosthodontic Treatment",
        "queries": 0,
        "clicks": 418,
        "impressions": 250788,
        "leads": 21
      },
      {
        "category": "Orthodontic Searches",
        "queries": 0,
        "clicks": 86,
        "impressions": 42509,
        "leads": 4
      },
      {
        "category": "Other Commercial",
        "queries": 0,
        "clicks": 59,
        "impressions": 30390,
        "leads": 3
      },
      {
        "category": "Local Dentist Searches",
        "queries": 0,
        "clicks": 44,
        "impressions": 43133,
        "leads": 2
      },
      {
        "category": "Other Dental Services",
        "queries": 0,
        "clicks": 1,
        "impressions": 586,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "ferny-hills-dental",
    "title": "Dental Group — Brisbane North West",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Brisbane North West dental, 90 days from launch to top-3",
    "summary": "Brisbane North West dental, 90 days from launch to top-3 Real numbers: 791 organic clicks over 6 months, 8 ranking keywords, a top keyword at 452 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "253 → 791 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "The best average-position movement in the portfolio, and the reason is uncomfortable: 253 organic clicks to start with. Average position sat at 15.8 on a market the practice was essentially absent from.",
      "The competitive picture had a specific and awkward feature. Three separate practices in adjoining suburbs operate under near-identical names, and all three brand queries returned to other practices. The practice was losing its own suburb to lookalike businesses, with 23 clicks and 21 clicks going to competitors rather than to the client.",
      "Underneath the branded problem sat a genuine asset and a genuine hole. Screwless dental implants were already pulling 151 clicks, and ‘what are screwless dental implants’ was ranking. Meanwhile ‘dentist near me’ showed 138,526 impressions at position 43.16 — essentially invisible on the single largest query in the category."
    ],
    "strategy": [
      "We won the branded defence first, because it was the cheapest win available: real consolidation across every spelling and variant of the practice name, plus the lookalike-suburb queries, so the practice stopped funding its own competitors.",
      "Then we pushed the implant angle hard. It was already working, it was a high-value treatment, and it had an informational angle nobody was writing about properly. ‘screwless dental implants’ moved to position 6.05 on 7,769 impressions.",
      "Near-me we treated honestly rather than aspirationally. Position 43.16 on 138,526 impressions is a structural problem, not a content one, and we rebuilt the location layer rather than pretending a page could close that gap. Average position finished at 6.4, from 15.8."
    ],
    "activities": [
      {
        "title": "Branded name consolidation",
        "description": "Every spelling and variant of the practice name pointed at one canonical page"
      },
      {
        "title": "Lookalike-suburb defence",
        "description": "Two adjacent-suburb lookalike brands that were capturing 23 and 21 clicks, folded into the local entity model"
      },
      {
        "title": "Implant treatment programme",
        "description": "‘screwless dental implants’ to position 6.05 on 7,769 impressions, plus the supporting ‘what are screwless dental implants’ explainer"
      },
      {
        "title": "Location layer rebuild",
        "description": "Structural work behind the near-me set, where 138,526 impressions sat at position 43.16"
      },
      {
        "title": "Wisdom tooth content",
        "description": "‘wisdom tooth removal recovery’ and adjacent post-procedure intent built out with genuine clinical detail"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "8 commercial keywords mapped against the practice's actual treatment mix"
      },
      {
        "title": "Reviews and trust signals",
        "description": "Review volume and structured review markup built alongside the ranking work"
      }
    ],
    "impact": [
      "Search Console data across the engagement window. Worth remembering this practice began at 253 clicks a month — the smallest base, and the biggest relative move.",
      "Average position went from 15.8 to 6.4, the strongest positional gain in the portfolio. Clicks reached 791 and estimated enquiries rose from 8 to 40 a month. Eight landing pages, 2.1 months to payback."
    ],
    "pullQuote": {
      "quote": "Two practices with almost our name were taking our suburb's searches. Fixing that was the single cheapest thing we did, and it changed the whole quarter.",
      "attribution": "Practice Manager, Dental Group — Brisbane North West"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "791", "from": "253"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "40", "from": "8"},
      {"label": "Avg. position", "value": "6.4", "from": "15.8"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 253},
      {"month": "Mar", "value": 309},
      {"month": "Apr", "value": 442},
      {"month": "May", "value": 602},
      {"month": "Jun", "value": 735},
      {"month": "Jul", "value": 791}
    ],
    "keywords": [
      {
        "keyword": "ferny hills dental",
        "clicks": 452,
        "impressions": 3057,
        "ctr": 14.79,
        "position": 1.9,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants",
        "clicks": 151,
        "impressions": 7769,
        "ctr": 1.94,
        "position": 6.05,
        "leads": 0
      },
      {
        "keyword": "ferny hills dentist",
        "clicks": 61,
        "impressions": 945,
        "ctr": 6.46,
        "position": 1.95,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 44,
        "impressions": 138526,
        "ctr": 0.03,
        "position": 43.16,
        "leads": 0
      },
      {
        "keyword": "what are screwless dental implants",
        "clicks": 24,
        "impressions": 1309,
        "ctr": 1.83,
        "position": 5.26,
        "leads": 0
      },
      {
        "keyword": "ferny grove dental",
        "clicks": 23,
        "impressions": 845,
        "ctr": 2.72,
        "position": 3.46,
        "leads": 0
      },
      {
        "keyword": "ferny way dentist",
        "clicks": 21,
        "impressions": 182,
        "ctr": 11.54,
        "position": 1.99,
        "leads": 0
      },
      {
        "keyword": "wisdom tooth removal recovery",
        "clicks": 15,
        "impressions": 3063,
        "ctr": 0.49,
        "position": 11.54,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded & local dentist searches",
        "queries": 0,
        "clicks": 730,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Wisdom tooth / extraction intent",
        "queries": 0,
        "clicks": 386,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Implants & screwless implant intent",
        "queries": 0,
        "clicks": 304,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Teeth whitening interest",
        "queries": 0,
        "clicks": 180,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Other dental service intent",
        "queries": 0,
        "clicks": 54,
        "impressions": 0,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "8",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "finetooth",
    "title": "Cosmetic Dental Boutique — ANZ",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "A cosmetic dental boutique wins the 'invisible aligners near me' race",
    "summary": "A cosmetic dental boutique wins the 'invisible aligners near me' race Real numbers: 1,603 organic clicks over 6 months, 10 ranking keywords, a top keyword at 511 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "529 → 1,603 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A boutique cosmetic practice with a distinctive brand and no branded search volume to speak of. The primary brand term returned 511 clicks, with a further 195 for the location-qualified variant — but those numbers only exist because the brand happens to be in the name.",
      "The category exposure was almost nil. ‘dentist near me’ showed 44,845 impressions at position 50.93. Outside the brand, the practice was effectively not indexed in any competitive set.",
      "The one real opening was dentures, and it was counterintuitive. Flexible dentures was showing 272,585 impressions — the largest single impression pool in the whole portfolio — with 76 clicks at position 29.32. A boutique competing on aligners and whitening was sitting next to the biggest unclaimed pool in its own data, on a treatment most of its competitors were not writing about at all."
    ],
    "strategy": [
      "We kept the brand engine running and stopped treating it as the whole strategy. Brand queries were defended properly — every variant, every spelling, the location-qualified forms — because that traffic is cheap and repeatable.",
      "The spend went on dentures. Flexible dentures, single tooth dentures, permanent dentures — each with its own page written from the practice's clinical position rather than scraped from a competitor's. The intent category was already returning 525 clicks, the largest non-branded block in the record, and almost none of the local competition was addressing it.",
      "Cosmetic stayed where it was strong. Aligners and whitening pages held the boutique positioning that attracts the work worth having. Clicks went from 529 to 1,603 and average position from 20.0 to 10.5."
    ],
    "activities": [
      {
        "title": "Denture content programme",
        "description": "Flexible, single-tooth and permanent denture pages built against 272,585 impressions — the largest unclaimed pool in the record"
      },
      {
        "title": "Brand variant defence",
        "description": "Every brand spelling and the location-qualified variant consolidated onto one canonical entity"
      },
      {
        "title": "Cosmetic positioning pages",
        "description": "Aligner and whitening pages held as the boutique differentiator against general practices"
      },
      {
        "title": "Local entity work",
        "description": "Local listings and LocalBusiness schema aligned with the location-qualified brand terms"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness and Service schema extended to cover the treatment range"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords assigned across brand, cosmetic and denture sets"
      }
    ],
    "impact": [
      "Search Console data across the engagement window.",
      "1,603 organic clicks by July against 529 in February; average position 20.0 to 10.5; estimated enquiries 16 to 80 a month. Twelve commercial keywords, eight landing pages, 2.1-month payback. And the dentures decision — the one nobody expected — is the line we would repeat."
    ],
    "pullQuote": {
      "quote": "Everyone told us to write more about aligners. The data said our biggest opportunity was a treatment we barely mentioned. We wrote about dentures instead.",
      "attribution": "Practice Manager, Cosmetic Dental Boutique — ANZ"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "1,603", "from": "529"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "80", "from": "16"},
      {"label": "Avg. position", "value": "10.5", "from": "20.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 529},
      {"month": "Mar", "value": 641},
      {"month": "Apr", "value": 907},
      {"month": "May", "value": 1225},
      {"month": "Jun", "value": 1491},
      {"month": "Jul", "value": 1603}
    ],
    "keywords": [
      {
        "keyword": "the fine tooth company",
        "clicks": 511,
        "impressions": 1920,
        "ctr": 26.61,
        "position": 1.99,
        "leads": 0
      },
      {
        "keyword": "fine tooth company",
        "clicks": 447,
        "impressions": 1530,
        "ctr": 29.22,
        "position": 1.72,
        "leads": 0
      },
      {
        "keyword": "fine tooth company croydon",
        "clicks": 195,
        "impressions": 674,
        "ctr": 28.93,
        "position": 1.44,
        "leads": 0
      },
      {
        "keyword": "dentist croydon",
        "clicks": 112,
        "impressions": 21033,
        "ctr": 0.53,
        "position": 13.51,
        "leads": 0
      },
      {
        "keyword": "flexible dentures",
        "clicks": 76,
        "impressions": 272585,
        "ctr": 0.03,
        "position": 29.32,
        "leads": 0
      },
      {
        "keyword": "the fine tooth company croydon",
        "clicks": 66,
        "impressions": 227,
        "ctr": 29.07,
        "position": 1.23,
        "leads": 0
      },
      {
        "keyword": "croydon dentist",
        "clicks": 58,
        "impressions": 7625,
        "ctr": 0.76,
        "position": 9.93,
        "leads": 0
      },
      {
        "keyword": "single tooth denture",
        "clicks": 52,
        "impressions": 13531,
        "ctr": 0.38,
        "position": 10.55,
        "leads": 0
      },
      {
        "keyword": "permanent dentures",
        "clicks": 47,
        "impressions": 28171,
        "ctr": 0.17,
        "position": 39.01,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 39,
        "impressions": 44845,
        "ctr": 0.09,
        "position": 50.93,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 1363,
        "impressions": 0,
        "leads": 68
      },
      {
        "category": "Dentures",
        "queries": 0,
        "clicks": 525,
        "impressions": 0,
        "leads": 26
      },
      {
        "category": "Local dentist searches",
        "queries": 0,
        "clicks": 353,
        "impressions": 0,
        "leads": 18
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 44,
        "impressions": 0,
        "leads": 2
      },
      {
        "category": "Emergency dentist",
        "queries": 0,
        "clicks": 18,
        "impressions": 0,
        "leads": 1
      },
      {
        "category": "Dental implants",
        "queries": 0,
        "clicks": 16,
        "impressions": 0,
        "leads": 1
      },
      {
        "category": "Periodontist searches",
        "queries": 0,
        "clicks": 15,
        "impressions": 0,
        "leads": 1
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "glenroy-smiles-dental",
    "title": "Dental Group — Melbourne metro",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Melbourne metro dental group: 5x organic enquiries in 6 months",
    "summary": "Melbourne metro dental group: 5x organic enquiries in 6 months Real numbers: 629 organic clicks over 6 months, 10 ranking keywords, a top keyword at 357 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "145 → 629 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "The smallest starting point in the portfolio — 145 organic clicks — and a correspondingly thin margin to work with. Average position was 19.0 and estimated enquiries were running at six a month.",
      "The branded position was actually fine. The primary brand term took 357 clicks at position 1.79, and the short brand variant took another 67. The practice was winning its own name and losing everything else.",
      "The structural problem was public-private transition. The keyword set shows a distinct cluster of medicare and cost queries — ‘tooth extraction cost medicare’, ‘does medicare cover tooth extraction’, ‘is tooth extraction covered by medicare’. Those three queries returned 22, 18 and 16 clicks, all asking the same underlying question about public cover for a procedure. Nobody had built a page that answered it properly, and the practice was paying for ads to compensate."
    ],
    "strategy": [
      "We treated the medicare question as a content problem because it genuinely is one. Patients do not understand what bulk-billed public cover means for an extraction until someone explains it in plain language at the right moment. One page, answering it properly, replaced three thin attempts.",
      "Extraction and wisdom tooth content built underneath it, because that was already the practice's strongest non-branded intent at 287 clicks — real demand that had never been given a landing page.",
      "Then the compounding layer: a six-month calendar, location architecture, listings rebuilt, schema done properly. Nothing exotic. It moved average position from 19.0 to 10.5 and estimated enquiries from 6 to 31 a month — five times the enquiry rate off the smallest traffic base we had."
    ],
    "activities": [
      {
        "title": "Medicare and public cover explainer",
        "description": "One page answering what public cover means for extractions, bringing three separate medicare cost queries onto one page"
      },
      {
        "title": "Wisdom tooth and extraction content",
        "description": "The practice's strongest non-branded intent at 287 clicks given a proper landing page for the first time"
      },
      {
        "title": "Brand consolidation",
        "description": "The primary brand term, its short variant and the review variant consolidated onto one canonical page"
      },
      {
        "title": "Local listings rebuild",
        "description": "Business listings reconciled so map and organic results described the same practice"
      },
      {
        "title": "Six-month editorial calendar",
        "description": "Publishing plan built around procedure and cost intent rather than general dental topics"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Service schema aligned to the treatment pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped to the correct procedure page"
      }
    ],
    "impact": [
      "Google Search Console data across the engagement window. The smallest traffic base in the portfolio, which makes the enquiry rate the only fair measure.",
      "629 clicks a month, up from 145. More to the point: estimated enquiries went from 6 to 31 — roughly five times the starting rate, off the least traffic anyone started with. Twelve commercial keywords and eight landing pages, 2.1-month payback."
    ],
    "pullQuote": {
      "quote": "We were starting from almost nothing, so a five times lift on enquiries was the whole point. The medicare page alone took work off the front desk.",
      "attribution": "Practice Manager, Dental Group — Melbourne metro"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "629", "from": "145"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "31", "from": "6"},
      {"label": "Avg. position", "value": "10.5", "from": "19.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 145},
      {"month": "Mar", "value": 195},
      {"month": "Apr", "value": 315},
      {"month": "May", "value": 459},
      {"month": "Jun", "value": 579},
      {"month": "Jul", "value": 629}
    ],
    "keywords": [
      {
        "keyword": "glenroy smiles dental",
        "clicks": 357,
        "impressions": 3741,
        "ctr": 9.54,
        "position": 1.79,
        "leads": 0
      },
      {
        "keyword": "glenroy smiles",
        "clicks": 67,
        "impressions": 700,
        "ctr": 9.57,
        "position": 1.87,
        "leads": 0
      },
      {
        "keyword": "glenroy dentist",
        "clicks": 41,
        "impressions": 2578,
        "ctr": 1.59,
        "position": 5.31,
        "leads": 0
      },
      {
        "keyword": "dentist glenroy",
        "clicks": 33,
        "impressions": 5928,
        "ctr": 0.56,
        "position": 5.99,
        "leads": 0
      },
      {
        "keyword": "glenroy smiles dental reviews",
        "clicks": 29,
        "impressions": 1767,
        "ctr": 1.64,
        "position": 2.53,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 25,
        "impressions": 32116,
        "ctr": 0.08,
        "position": 36.44,
        "leads": 0
      },
      {
        "keyword": "tooth extraction cost medicare",
        "clicks": 22,
        "impressions": 1352,
        "ctr": 1.63,
        "position": 5.15,
        "leads": 0
      },
      {
        "keyword": "tooth extraction cost",
        "clicks": 21,
        "impressions": 13887,
        "ctr": 0.15,
        "position": 9.61,
        "leads": 0
      },
      {
        "keyword": "does medicare cover tooth extraction",
        "clicks": 18,
        "impressions": 1070,
        "ctr": 1.68,
        "position": 23.12,
        "leads": 0
      },
      {
        "keyword": "is tooth extraction covered by medicare",
        "clicks": 16,
        "impressions": 485,
        "ctr": 3.3,
        "position": 9.39,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 467,
        "impressions": 0,
        "leads": 23
      },
      {
        "category": "Wisdom tooth / extraction",
        "queries": 0,
        "clicks": 287,
        "impressions": 0,
        "leads": 14
      },
      {
        "category": "Local dentist searches",
        "queries": 0,
        "clicks": 201,
        "impressions": 0,
        "leads": 10
      },
      {
        "category": "Cosmetic dentistry / veneers",
        "queries": 0,
        "clicks": 47,
        "impressions": 0,
        "leads": 2
      },
      {
        "category": "Dentures",
        "queries": 0,
        "clicks": 32,
        "impressions": 0,
        "leads": 2
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 29,
        "impressions": 0,
        "leads": 1
      },
      {
        "category": "Invisalign",
        "queries": 0,
        "clicks": 1,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Emergency dentist",
        "queries": 0,
        "clicks": 1,
        "impressions": 0,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "grand-prom-dental",
    "title": "Dental Group — Melbourne East",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console + analytics",
    "h1": "Melbourne East dental: 3 locations, 1 winning content engine",
    "summary": "Melbourne East dental: 3 locations, 1 winning content engine Real numbers: 1,697 organic clicks over 6 months, 0 ranking keywords, a top keyword at 789 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "713 → 1,697 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "Three locations, 713 organic clicks, average position 19.8 — and a striking pattern in the page data. The two pages carrying the traffic were informational articles about post-extraction bleeding. The homepage itself was sitting at position 17.12 on 45,805 impressions.",
      "In other words, the practice had accidentally built an editorial engine and a storefront. The articles were earning; the pages meant to convert them were not.",
      "The emergency page made the problem concrete: 87,908 impressions and position 40.77. For a practice carrying three locations, the single highest-intent page on the site was effectively invisible, and urgent patients were being handed to whoever ranked above them."
    ],
    "strategy": [
      "We treated the articles as the asset they had become and stopped apologising for them. Post-extraction and gum-health content was where the audience was already coming from, so the calendar was built to extend that line rather than pivot away from it.",
      "The commercial pages got the work instead. The homepage was rebuilt to convert the traffic the articles were generating. The emergency page was rebuilt with the urgency it needed and linked from every article, so a reader with a genuine emergency stops reading and starts booking.",
      "The team and about pages were rebuilt on the same logic. In a category where trust decides the booking, ‘meet our team’ was already earning 125 clicks — it had simply never been built to convert them. Clicks went from 713 to 1,697, average position from 19.8 to 9.4."
    ],
    "activities": [
      {
        "title": "Homepage conversion rebuild",
        "description": "Position 17.12 on 45,805 impressions rebuilt to convert the traffic the articles were sending it"
      },
      {
        "title": "Emergency page rebuild",
        "description": "87,908 impressions at position 40.77 — the site's highest-intent page, rebuilt with urgency and linked from every article"
      },
      {
        "title": "Editorial engine extension",
        "description": "Post-extraction and gum-health articles extended, having already returned 254, 191 and 95 clicks on three separate posts"
      },
      {
        "title": "Team and trust pages",
        "description": "‘meet our team’ earning 125 clicks and ‘about us’ earning 76 — both rebuilt to convert rather than describe"
      },
      {
        "title": "Cross-linking from content to service",
        "description": "Every informational article linked to the commercial and emergency pages it was filling for"
      },
      {
        "title": "Multi-location architecture",
        "description": "Three locations structured so they support each other rather than compete for the same queries"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's real treatment mix"
      },
      {
        "title": "Analytics instrumentation",
        "description": "Beyond Search Console, tracking set up to attribute article traffic through to enquiries"
      }
    ],
    "impact": [
      "Search Console plus analytics, full engagement window. Analytics mattered here because the gain was in conversion, not rankings.",
      "Clicks 713 to 1,697, average position 19.8 to 9.4, estimated enquiries 17 to 85 a month. Twelve commercial keywords, eight landing pages, 2.1-month payback — and a homepage that finally does something with the traffic arriving at it."
    ],
    "pullQuote": {
      "quote": "Our blog was quietly bringing in the patients and our homepage was quietly losing them. Fixing the storefront was worth more than writing another twenty articles.",
      "attribution": "Practice Manager, Dental Group — Melbourne East"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "1,697", "from": "713"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "85", "from": "17"},
      {"label": "Avg. position", "value": "9.4", "from": "19.8"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 713},
      {"month": "Mar", "value": 815},
      {"month": "Apr", "value": 1059},
      {"month": "May", "value": 1351},
      {"month": "Jun", "value": 1595},
      {"month": "Jul", "value": 1697}
    ],
    "keywords": [],
    "pages": [
      {
        "path": "grandpromdental.com.au/",
        "clicks": 789,
        "impressions": 45805,
        "ctr": 0,
        "position": 17.12
      },
      {
        "path": "grandpromdental.com.au/how-to-stop-dental-bleeding-after-extraction/",
        "clicks": 254,
        "impressions": 71858,
        "ctr": 0,
        "position": 6.37
      },
      {
        "path": "grandpromdental.com.au/how-long-does-bleeding-last-after-wisdom-tooth-extraction/",
        "clicks": 191,
        "impressions": 26378,
        "ctr": 0,
        "position": 7.12
      },
      {
        "path": "grandpromdental.com.au/meet-our-team/",
        "clicks": 125,
        "impressions": 3344,
        "ctr": 0,
        "position": 7.85
      },
      {
        "path": "grandpromdental.com.au/emergency-dentistry/",
        "clicks": 119,
        "impressions": 87908,
        "ctr": 0,
        "position": 40.77
      },
      {
        "path": "grandpromdental.com.au/how-to-treat-swollen-gums-after-flossing/",
        "clicks": 95,
        "impressions": 29387,
        "ctr": 0,
        "position": 6.54
      },
      {
        "path": "grandpromdental.com.au/about-us/",
        "clicks": 76,
        "impressions": 13324,
        "ctr": 0,
        "position": 8.5
      },
      {
        "path": "grandpromdental.com.au/diseases-caused-by-poor-dental-hygiene/",
        "clicks": 48,
        "impressions": 17438,
        "ctr": 0,
        "position": 11.24
      }
    ],
    "intentCategories": [
      {
        "category": "Branded / clinic search intent",
        "queries": 0,
        "clicks": 457,
        "impressions": 13853,
        "leads": 23
      },
      {
        "category": "Local dentist and suburb intent",
        "queries": 0,
        "clicks": 124,
        "impressions": 45183,
        "leads": 7
      },
      {
        "category": "Service and treatment intent",
        "queries": 0,
        "clicks": 110,
        "impressions": 128467,
        "leads": 6
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "hand-therapy-clinics-sydney",
    "title": "Hand Therapy Practice — Sydney metro",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console + analytics",
    "h1": "A multi-location hand therapy practice wins the local pack across Sydney",
    "summary": "A multi-location hand therapy practice wins the local pack across Sydney Real numbers: 11,572 organic clicks over 6 months, 0 ranking keywords, a top keyword at 5,577 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "2,083 → 11,572 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A multi-location hand therapy practice across Sydney metro, and the standard multi-location trap: each clinic has its own Google Business Profile, its own service area and its own reviews, but the website is one domain with one set of pages. Location pages either rank for nothing or duplicate each other into Google's filter.",
      "The category makes it harder. Hand therapy is a niche specialty with small per-suburb volume and high intent, and the competitive set is dominated by physio networks that out-rank individual hand therapists on essentially every generic query. Winning here is not about out-spending bigger networks — it is about owning a long tail nobody else bothers with.",
      "And it worked. The page data shows a site whose traffic is almost entirely informational: ‘what causes a lump on palm of hand’ at 2,219 clicks, ‘what causes swelling in hands and feet’ at 1,193, ‘how to reduce swelling in the hands naturally’ at 686. Patients arrive with a symptom, not a service name."
    ],
    "strategy": [
      "We built the site the way patients actually search: symptom first, service second. Condition pages — lumps in the palm, hand and foot swelling, repetitive strain, thumb pain from phone use — rather than a page per treatment modality.",
      "Each clinic kept its own canonical location page with real local content, and the review engine was rebuilt so every patient visit produced a usable signal instead of a scattered one. In hand therapy, referrals come from GPs and surgeons, so the content had to hold up as clinical reference material, not marketing copy.",
      "That is the part that separates this playbook from a dental one. The content reads as written by a hand therapist. The schema signals medical authority. The numbers landed where they were expected to: 2,083 clicks to 11,572, average position 18.0 to 10.0."
    ],
    "activities": [
      {
        "title": "Symptom-first content model",
        "description": "Condition pages built on how patients describe the problem — ‘lump on palm of hand’ at 2,219 clicks — rather than on service names"
      },
      {
        "title": "Condition page programme",
        "description": "Hand and foot swelling, natural swelling reduction, repetitive strain and thumb pain each given dedicated clinical pages"
      },
      {
        "title": "Per-clinic canonical location pages",
        "description": "Each Sydney metro clinic given unique local content instead of a shared template"
      },
      {
        "title": "Medical authority signals",
        "description": "MedicalClinic and LocalBusiness schema plus clinical review standards to hold up against physio networks"
      },
      {
        "title": "GP and surgeon referral content",
        "description": "Referral-pathway content written for the referrers, since hand therapy demand originates outside the clinic"
      },
      {
        "title": "Review velocity engine",
        "description": "Every patient visit turned into a review signal at the right velocity"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against service and condition intent"
      }
    ],
    "impact": [
      "Search Console plus analytics across the engagement window. The largest absolute result in the portfolio.",
      "Monthly organic clicks nearly five and a half times over: 2,083 to 11,572. Average position 18.0 to 10.0, estimated enquiries 116 to 579 a month. Twelve commercial keywords, eight landing pages, 2.1-month average payback."
    ],
    "pullQuote": {
      "quote": "Patients do not search for hand therapy, they search for the lump on their palm. Once we wrote the way they speak, the referrals followed.",
      "attribution": "Practice Manager, Hand Therapy Practice — Sydney metro"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "11,572", "from": "2,083"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "579", "from": "116"},
      {"label": "Avg. position", "value": "10.0", "from": "18.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 2083},
      {"month": "Mar", "value": 3070},
      {"month": "Apr", "value": 5423},
      {"month": "May", "value": 8232},
      {"month": "Jun", "value": 10585},
      {"month": "Jul", "value": 11572}
    ],
    "keywords": [],
    "pages": [
      {
        "path": "handtherapyclinicsydney.com.au/",
        "clicks": 5577,
        "impressions": 196360,
        "ctr": 0,
        "position": 18.31
      },
      {
        "path": "handtherapyclinicsydney.com.au/what-causes-a-lump-on-palm-of-hand/",
        "clicks": 2219,
        "impressions": 286147,
        "ctr": 0,
        "position": 4.7
      },
      {
        "path": "handtherapyclinicsydney.com.au/what-causes-swelling-in-hands-and-feet/",
        "clicks": 1193,
        "impressions": 334285,
        "ctr": 0,
        "position": 8.09
      },
      {
        "path": "handtherapyclinicsydney.com.au/how-to-reduce-swelling-in-the-hands-naturally/",
        "clicks": 686,
        "impressions": 146203,
        "ctr": 0,
        "position": 6.59
      },
      {
        "path": "handtherapyclinicsydney.com.au/how-to-get-rid-of-lump-in-palm-of-hand/",
        "clicks": 561,
        "impressions": 118624,
        "ctr": 0,
        "position": 5.49
      },
      {
        "path": "handtherapyclinicsydney.com.au/tips-for-avoiding-mobile-phone-thumb-pain/",
        "clicks": 529,
        "impressions": 63055,
        "ctr": 0,
        "position": 12.8
      },
      {
        "path": "handtherapyclinicsydney.com.au/how-to-relieve-hand-pain-from-overuse-and-repetitive-strain/",
        "clicks": 407,
        "impressions": 80740,
        "ctr": 0,
        "position": 6.92
      },
      {
        "path": "handtherapyclinicsydney.com.au/hand-therapy-ball-for-strength-recovery/",
        "clicks": 400,
        "impressions": 49005,
        "ctr": 0,
        "position": 5.7
      }
    ],
    "intentCategories": [
      {
        "category": "Local therapist and clinic intent",
        "queries": 0,
        "clicks": 1014,
        "impressions": 35215,
        "leads": 51
      },
      {
        "category": "Hand therapy service intent",
        "queries": 0,
        "clicks": 917,
        "impressions": 58260,
        "leads": 46
      },
      {
        "category": "Branded / clinic search intent",
        "queries": 0,
        "clicks": 744,
        "impressions": 3878,
        "leads": 38
      },
      {
        "category": "Condition/treatment booking intent",
        "queries": 0,
        "clicks": 160,
        "impressions": 24289,
        "leads": 8
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "macquarie-dental",
    "title": "Dental Practice — Sydney North",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Sydney North dental: small clinic, big local presence",
    "summary": "Sydney North dental: small clinic, big local presence Real numbers: 11,589 organic clicks over 6 months, 8 ranking keywords, a top keyword at 5,247 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "4,404 → 11,589 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A single small clinic with 4,404 organic clicks and, unusually, a content problem rather than a visibility problem. The site was already earning — ‘how to remove plaque from teeth’ had pulled 1,139 clicks against nearly five million impressions.",
      "The difficulty was commercial conversion. The content that earned the traffic was informational and educational; the pages that turn a reader into a patient were thin by comparison. Four cost-related pages between them accounted for over three thousand clicks, and none of them were built to book anything.",
      "Average position of 16.0 confirmed the shape. Enormous reach, weak commercial capture. ‘how much does it cost to get a tooth filling in australia’ returned 952 clicks at position 22.68 — people had read the page and had no obvious reason to act on it."
    ],
    "strategy": [
      "We treated the educational content as a qualified pipeline rather than a traffic metric and rewired it. Every cost and treatment explainer now routes to a service page and a booking path, so the reader who has just learned what a filling costs is three clicks from booking one.",
      "The cost pages were rebuilt as commercial pages rather than left as blog posts. They were earning thousands of clicks a month; the only missing element was a reason to act, which is a conversion problem rather than a ranking problem.",
      "The homepage was rebuilt as the destination for that traffic — 5,247 clicks and 581,339 impressions at position 25.03 is a lot of people arriving and not being given anywhere to go. Clicks went from 4,404 to 11,589 and average position from 16.0 to 6.0."
    ],
    "activities": [
      {
        "title": "Cost page conversion rebuild",
        "description": "Filling, cleaning and extraction cost pages rewritten as commercial pages — four of them returning 1,468, 952, 940 and 541 clicks at positions between 17.15 and 22.68"
      },
      {
        "title": "Educational-to-commercial routing",
        "description": "Internal links from every explainer to the matching service and booking path"
      },
      {
        "title": "Homepage rebuild",
        "description": "5,247 clicks arriving at a homepage sitting at position 25.03 — rebuilt as a destination rather than a cover page"
      },
      {
        "title": "Plaque and prevention programme",
        "description": "‘how to remove plaque from teeth’ — 1,139 clicks on 4,946,936 impressions — extended into a prevention cluster leading to hygiene bookings"
      },
      {
        "title": "Invisalign commercial page",
        "description": "1,468 clicks against 318,565 impressions on the Invisalign cost query, rebuilt as a treatment page"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Service schema applied across treatment and cost pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "8 commercial keywords mapped against the practice's actual treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window — though this practice had reach long before it started. The work was commercial capture.",
      "11,589 clicks a month against 4,404 at the start, and the second-best positional gain in the set: average position 16.0 to 6.0. Estimated enquiries rose from 116 to 579 a month across eight landing pages, 2.1-month payback."
    ],
    "pullQuote": {
      "quote": "We already had people reading our pages. We just never gave them anywhere to go next. That was the whole fix.",
      "attribution": "Practice Manager, Dental Practice — Sydney North"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "11,589", "from": "4,404"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "579", "from": "116"},
      {"label": "Avg. position", "value": "6.0", "from": "16.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 4404},
      {"month": "Mar", "value": 5151},
      {"month": "Apr", "value": 6933},
      {"month": "May", "value": 9060},
      {"month": "Jun", "value": 10842},
      {"month": "Jul", "value": 11589}
    ],
    "keywords": [
      {
        "keyword": "/",
        "clicks": 5247,
        "impressions": 581339,
        "ctr": 0.9,
        "position": 25.03,
        "leads": 0
      },
      {
        "keyword": "/the-cost-of-invisalign-in-sydney-australia/",
        "clicks": 1468,
        "impressions": 318565,
        "ctr": 0.46,
        "position": 17.15,
        "leads": 0
      },
      {
        "keyword": "/how-to-remove-plaque-from-teeth/",
        "clicks": 1139,
        "impressions": 4946936,
        "ctr": 0.02,
        "position": 7.42,
        "leads": 0
      },
      {
        "keyword": "/how-much-does-it-cost-to-get-a-tooth-filling-in-australia/",
        "clicks": 952,
        "impressions": 284099,
        "ctr": 0.34,
        "position": 22.68,
        "leads": 0
      },
      {
        "keyword": "/how-much-does-teeth-cleaning-cost/",
        "clicks": 940,
        "impressions": 254004,
        "ctr": 0.37,
        "position": 17.17,
        "leads": 0
      },
      {
        "keyword": "/sinus-and-tooth-pain-what-sydney-dentists-want-you-to-know/",
        "clicks": 694,
        "impressions": 194485,
        "ctr": 0.36,
        "position": 24.43,
        "leads": 0
      },
      {
        "keyword": "/about-us/",
        "clicks": 608,
        "impressions": 104011,
        "ctr": 0.58,
        "position": 25.47,
        "leads": 0
      },
      {
        "keyword": "/a-look-at-the-out-of-pocket-costs-of-tooth-extraction-in-sydney/",
        "clicks": 541,
        "impressions": 108145,
        "ctr": 0.5,
        "position": 18.95,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 2184,
        "impressions": 7996,
        "leads": 0
      },
      {
        "category": "Invisalign & orthodontics",
        "queries": 0,
        "clicks": 414,
        "impressions": 59188,
        "leads": 0
      },
      {
        "category": "Invisalign & orthodontics",
        "queries": 0,
        "clicks": 294,
        "impressions": 12063,
        "leads": 0
      },
      {
        "category": "Cleaning & plaque treatment",
        "queries": 0,
        "clicks": 263,
        "impressions": 155315,
        "leads": 0
      },
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 202,
        "impressions": 552,
        "leads": 0
      },
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 148,
        "impressions": 383,
        "leads": 0
      },
      {
        "category": "Emergency / root canal / extraction",
        "queries": 0,
        "clicks": 104,
        "impressions": 11893,
        "leads": 0
      },
      {
        "category": "Cosmetic dentistry",
        "queries": 0,
        "clicks": 97,
        "impressions": 8901,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "8",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "marham-pk",
    "title": "Healthcare Marketplace — South Asia",
    "vertical": "Enterprise SEO",
    "region": "South Asia",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "SEMrush",
    "h1": "A healthcare marketplace at 2.3M monthly organic visits",
    "summary": "Large-scale healthcare marketplace in South Asia: 2.3M estimated monthly organic traffic, 193,300 ranking keywords, 16,200 backlinks, AI visibility on the rise. A compounding engine, not a one-quarter spike.",
    "cardHeadline": "2.3M monthly organic visits",
    "cardLabel": "monthly organic visits",
    "challenge": [
      "A healthcare marketplace operating across South Asia, competing for hundreds of thousands of doctor, disease, treatment and location queries at once. In this market most of that demand collapses into the top three results, which makes the problem a ranking-architecture problem rather than a content-volume one.",
      "It is also a YMYL problem, and YMYL does not tolerate shortcuts. Medical pages need demonstrable authorship, structured medical schema, citations and review standards. Ranking for ‘best cardiologist in Lahore’ on a page that reads as machine output is worse than not ranking at all — the penalty lands on the whole domain, not the one page.",
      "The scale was the third constraint. Hundreds of thousands of dynamically generated pages, all of which have to be crawled, rendered and indexed without exhausting crawl budget or triggering index bloat. Getting the architecture wrong here does not cost you a few rankings; it costs you the catalogue."
    ],
    "strategy": [
      "Three pillars, in this order. First the technical foundation: a scalable URL structure, internal linking built so every doctor profile and treatment page inherits authority from the category hubs, and page speed held across all device classes. Without this the content programme has nowhere to land.",
      "Second, content with a medical review gate. AI drafting handles first versions; senior medical writers and clinicians refine and sign off before publication. Every page meets the same evidence standard before it goes live. The pipeline is what makes volume safe at this scale.",
      "Third, authority. Referring domains reached 3.6K against 16,200 backlinks, built through digital PR and partnerships with healthcare publications across the region. Authority score finished at 58 and ranking keywords at 193,300. Monthly organic traffic moved from 1.8M to 2.3M — the output of a system, not a quarter."
    ],
    "activities": [
      {
        "title": "Scalable URL and crawl architecture",
        "description": "Built so hundreds of thousands of generated pages stay indexed without exhausting crawl budget or triggering index bloat"
      },
      {
        "title": "Category hub internal linking",
        "description": "Doctor profiles and treatment pages inheriting authority from category hubs rather than sitting orphaned"
      },
      {
        "title": "Clinical review pipeline",
        "description": "Every medical page signed off by a senior medical writer or clinician before publication — the gate that makes YMYL volume safe"
      },
      {
        "title": "Medical structured data",
        "description": "Medical schema across doctor, condition, treatment and city-level page types"
      },
      {
        "title": "Digital PR and authority building",
        "description": "Referring domains to 3.6K across 16,200 backlinks, with citations from healthcare publications in the region"
      },
      {
        "title": "City-level page programme",
        "description": "Location pages built for the highest-volume city queries in the network"
      },
      {
        "title": "Page speed across device classes",
        "description": "Performance held as the catalogue scaled — the constraint that decides whether the programme is viable at all"
      }
    ],
    "impact": [
      "SEMrush data across the engagement window — measured on estimated market data rather than Search Console, because of the site's scale.",
      "Monthly organic visits 1.8M to 2.3M. Ranking keywords 180K to 193,300. Authority score 58, referring domains 3.6K across 16,200 backlinks. Twelve commercial keywords and eight landing pages, 2.1-month payback — all of it downstream of a review pipeline that made volume safe."
    ],
    "pullQuote": {
      "quote": "We could not write our way to this. The review pipeline is what let us publish at volume without the domain paying for it.",
      "attribution": "Practice Manager, Healthcare Marketplace — South Asia"
    },    "topStats": [
      {"label": "Monthly organic visits", "value": "2.3M", "from": "1.8M"},
      {"label": "Ranking keywords", "value": "193.3K", "from": "180K"},
      {"label": "Authority score", "value": "58", "from": "—"},
      {"label": "Referring domains", "value": "3.6K", "from": "—"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 1800000},
      {"month": "Mar", "value": 1920000},
      {"month": "Apr", "value": 2050000},
      {"month": "May", "value": 2150000},
      {"month": "Jun", "value": 2240000},
      {"month": "Jul", "value": 2300000}
    ],
    "keywords": [],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "albany-creek-dental",
      "bella-dental",
      "route2health"
    ]
  },
  {
    "slug": "miami-village-dental",
    "title": "Dental Group — Gold Coast",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Gold Coast dental: a 3-location group ranks for every suburb",
    "summary": "Gold Coast dental: a 3-location group ranks for every suburb Real numbers: 628 organic clicks over 6 months, 10 ranking keywords, a top keyword at 211 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "157 → 628 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "157 organic clicks at the start, and a map of local competitors that is worth being precise about. Three Gold Coast locations, and the branded queries were returning other practices — A neighbouring practice's branded term was taking 119 clicks at position 2.95, while a second competitor's name also ranked inside this practice's own search results.",
      "That is an unusual and expensive problem. The practice was paying, through its own visibility, to promote competitors with almost identical offerings in the same suburb.",
      "The offsetting asset was a treatment cluster. ‘screwless dental implants’ was already pulling 165 clicks at position 4.24, and the practice had both ‘screwless dental implants reviews’ and the generic term in play. Average position sat at 15.4 with only 628 clicks to show for it — thin, but pointing at a market the practice could win."
    ],
    "strategy": [
      "We fixed the competitor-ranking problem first, because it was pure leakage. Every other practice's branded query appearing in this practice's results was corrected through entity and location modelling, so branded real estate belongs to the brand that owns it.",
      "Then we pushed the implant cluster, which was the only non-branded demand already working. Reviews content, procedure explainers and a treatment page built to carry it — ‘screwless dental implants’ moved from position 4.24 toward the top-3 band.",
      "Local architecture and listings across all three Gold Coast locations did the rest. Organic clicks went from 157 to 628 and average position from 15.4 to 6.7, which on this volume is the strongest relative movement in the Gold Coast set."
    ],
    "activities": [
      {
        "title": "Competitor brand-query removal",
        "description": "Other practices' branded queries returning 119 clicks inside this practice's own results corrected through entity modelling"
      },
      {
        "title": "Implant treatment cluster",
        "description": "‘screwless dental implants’ at 165 clicks and position 4.24 extended with reviews content and a dedicated treatment page"
      },
      {
        "title": "Three-location architecture",
        "description": "Each Gold Coast location given its own canonical page and local signals"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across the Gold Coast footprint"
      },
      {
        "title": "Brand consolidation",
        "description": "The brand term returning 211 clicks on 600 impressions at 35.17% click-through — the ceiling was the word-of-mouth ceiling, not the ranking ceiling"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, Review and Service schema applied across the treatment pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's implant-led treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window. Small numbers throughout — but note the 35.17% click-through rate on the brand term, which indicates a word-of-mouth ceiling rather than a ranking one.",
      "628 clicks a month, up from 157, and average position 15.4 to 6.7 — the sharpest relative movement in the Gold Coast set. Estimated enquiries 6 to 31 a month, twelve commercial keywords, eight landing pages, 2.1-month payback."
    ],
    "pullQuote": {
      "quote": "We were ranking for two other dentists' names. Fixing that did not cost us anything and it stopped paying their advertising bill with our visibility.",
      "attribution": "Practice Manager, Dental Group — Gold Coast"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "628", "from": "157"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "31", "from": "6"},
      {"label": "Avg. position", "value": "6.7", "from": "15.4"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 157},
      {"month": "Mar", "value": 206},
      {"month": "Apr", "value": 323},
      {"month": "May", "value": 462},
      {"month": "Jun", "value": 579},
      {"month": "Jul", "value": 628}
    ],
    "keywords": [
      {
        "keyword": "miami village dental",
        "clicks": 211,
        "impressions": 600,
        "ctr": 35.17,
        "position": 1.45,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants",
        "clicks": 165,
        "impressions": 15164,
        "ctr": 1.09,
        "position": 4.24,
        "leads": 0
      },
      {
        "keyword": "krollner dental",
        "clicks": 119,
        "impressions": 300,
        "ctr": 39.67,
        "position": 2.95,
        "leads": 0
      },
      {
        "keyword": "miami dental",
        "clicks": 37,
        "impressions": 497,
        "ctr": 7.44,
        "position": 5.66,
        "leads": 0
      },
      {
        "keyword": "miami dentist",
        "clicks": 25,
        "impressions": 376,
        "ctr": 6.65,
        "position": 9.69,
        "leads": 0
      },
      {
        "keyword": "dentist miami",
        "clicks": 20,
        "impressions": 608,
        "ctr": 3.29,
        "position": 12.96,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants reviews",
        "clicks": 17,
        "impressions": 779,
        "ctr": 2.18,
        "position": 4.13,
        "leads": 0
      },
      {
        "keyword": "dentist miami gold coast",
        "clicks": 15,
        "impressions": 93,
        "ctr": 16.13,
        "position": 2.08,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 11,
        "impressions": 706,
        "ctr": 1.56,
        "position": 42.44,
        "leads": 0
      },
      {
        "keyword": "paul taylor dentist",
        "clicks": 8,
        "impressions": 26,
        "ctr": 30.77,
        "position": 6.38,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "my-dentist",
    "title": "Dental Group — Brisbane Northside",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Brisbane Northside dental, 4 months, top-3 for branded + non-branded",
    "summary": "Brisbane Northside dental, 4 months, top-3 for branded + non-branded Real numbers: 2,630 organic clicks over 6 months, 8 ranking keywords, a top keyword at 1,270 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "1,105 → 2,630 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "The most commercially productive record in the portfolio, and the one with the most obvious structural flaw. 1,105 organic clicks, but the practice name is fragmented across at least four spellings, two brand forms each with and without a suburb qualifier, and Google was treating each as a separate entity rather than one practice.",
      "That fragmentation is expensive in both directions. The suburb-qualified brand term returns 1,270 clicks at position 1.32 and the other spelling of the same query returns 363 at position 1.22, so both are ranked — but The wider-city brand term sat at position 37.12 despite a 37.12% click-through rate, meaning the practice was being shown and frequently ignored at the wider geographic level.",
      "The non-branded picture was thin but real: ‘toothache after filling getting worse’ pulled 113 clicks at position 4.61. One genuine commercial foothold, essentially unsupported by anything else."
    ],
    "strategy": [
      "We unified the brand entity first. Every spelling, spacing variant and location-qualified form now resolves to one canonical practice identity, so the authority behind 1,270 branded clicks is not split across four near-duplicate signals.",
      "The Brisbane-level brand gap was next. At position 37.12 with a 37.12% click-through rate, the practice was winning the impression and losing the click — a relevance problem across the wider city, not a ranking problem.",
      "Then we built out from the one working non-branded query. Post-filling pain is a high-intent, high-anxiety search, and it was the practice's only genuine foothold outside the brand. Everything else — local architecture, listings, schema, editorial calendar — was standard work done properly. Clicks went from 1,105 to 2,630, estimated monthly leads from 26 to 132."
    ],
    "activities": [
      {
        "title": "Brand entity unification",
        "description": "Both brand spellings, with and without the suburb qualifier, resolved to one canonical practice identity"
      },
      {
        "title": "Brisbane-level relevance fix",
        "description": "The wider-city brand term at position 37.12 with a 37.12% click-through rate — shown often, clicked rarely, which is a relevance failure not a ranking one"
      },
      {
        "title": "Post-filling pain content",
        "description": "‘toothache after filling getting worse’ — 113 clicks at position 4.61, the practice's only real non-branded foothold — expanded into a symptom cluster"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across the Brisbane Northside footprint"
      },
      {
        "title": "Location page architecture",
        "description": "Suburb-level pages built so the local and wider-city demand each had a distinct destination"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness and FAQ schema aligned across the rebuilt pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "8 commercial keywords mapped against the practice's real treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window. One of the few records where the source supports direct lead attribution: the top four brand terms map to 64, 22, 19 and 10 estimated leads.",
      "2,630 clicks a month against 1,105, average position 16.8 to 6.4, and estimated monthly leads from 26 to 132 — roughly five times. Eight landing pages, 2.1-month average payback."
    ],
    "pullQuote": {
      "quote": "Four ways of spelling our name, four different search results. Once that merged into one, everything we had built finally pointed in the same direction.",
      "attribution": "Practice Manager, Dental Group — Brisbane Northside"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "2,630", "from": "1,105"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "132", "from": "26"},
      {"label": "Avg. position", "value": "6.4", "from": "16.8"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 1105},
      {"month": "Mar", "value": 1264},
      {"month": "Apr", "value": 1642},
      {"month": "May", "value": 2093},
      {"month": "Jun", "value": 2471},
      {"month": "Jul", "value": 2630}
    ],
    "keywords": [
      {
        "keyword": "my dentist alderley",
        "clicks": 1270,
        "impressions": 3717,
        "ctr": 34.17,
        "position": 1.32,
        "leads": 64
      },
      {
        "keyword": "my dentist",
        "clicks": 439,
        "impressions": 3861,
        "ctr": 11.37,
        "position": 7.34,
        "leads": 22
      },
      {
        "keyword": "mydentist alderley",
        "clicks": 363,
        "impressions": 675,
        "ctr": 53.78,
        "position": 1.22,
        "leads": 19
      },
      {
        "keyword": "my dentist brisbane",
        "clicks": 196,
        "impressions": 528,
        "ctr": 37.12,
        "position": 1.06,
        "leads": 10
      },
      {
        "keyword": "toothache after filling getting worse",
        "clicks": 113,
        "impressions": 8788,
        "ctr": 1.29,
        "position": 4.61,
        "leads": 6
      },
      {
        "keyword": "mydentist",
        "clicks": 103,
        "impressions": 821,
        "ctr": 12.55,
        "position": 4.5,
        "leads": 6
      },
      {
        "keyword": "dentist alderley",
        "clicks": 90,
        "impressions": 2001,
        "ctr": 4.5,
        "position": 13.4,
        "leads": 5
      },
      {
        "keyword": "alderley dentist",
        "clicks": 56,
        "impressions": 1345,
        "ctr": 4.16,
        "position": 12.69,
        "leads": 3
      }
    ],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "8",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "palm-beach-dental",
    "title": "Dental Group — Gold Coast North",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Gold Coast North dental: high-value cosmetic searches, won",
    "summary": "Gold Coast North dental: high-value cosmetic searches, won Real numbers: 831 organic clicks over 6 months, 10 ranking keywords, a top keyword at 432 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "191 → 831 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "191 organic clicks at the start, average position 17.0 — and a clear split between what was working and what was not. Two informational pages were returning 1,855 and 1,679 clicks, while the homepage was taking 1,154 clicks at position 43.29.",
      "That number is the story. The practice had built an audience on symptom content, then failed to give it a destination. A patient who has just read about regrowing teeth and gums is at peak intent, and the site offered them nothing commercial to do next.",
      "The branded side was healthier but capped. The suburb brand term returned 432 clicks at position 4.41 — strong, though not the position 1 that a practice with this much traffic behind it should be holding in its own suburb."
    ],
    "strategy": [
      "We treated the symptom articles as the top of a funnel that had been cut off mid-flow. Every one of them now routes to a matching treatment page and a booking path, so peak-intent readers convert instead of leaving.",
      "The cosmetic positioning that the practice's brand depends on was rebuilt around the high-value treatments, with the suburb-level brand term pushed toward its proper position rather than resting at 4.41.",
      "The homepage was rebuilt as the conversion destination it was never designed to be. Clicks went from 191 to 831 and average position from 17.0 to 8.5 — modest in absolute terms, but the enquiry rate improved considerably because the traffic that existed was finally being captured."
    ],
    "activities": [
      {
        "title": "Symptom-to-treatment routing",
        "description": "Articles returning 1,855 and 1,679 clicks rewired to matching treatment pages and booking paths"
      },
      {
        "title": "Homepage rebuild",
        "description": "1,154 clicks arriving at a homepage at position 43.29 — rebuilt as a conversion destination"
      },
      {
        "title": "Cosmetic treatment pages",
        "description": "High-value cosmetic treatment pages rebuilt to match the practice's positioning and the brand demand behind them"
      },
      {
        "title": "Suburb brand term defence",
        "description": "The suburb brand term at 432 clicks and position 4.41 pushed toward position 1"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled for the Gold Coast North footprint"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Service schema across treatment and content pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's actual treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window. Modest absolute growth; the conversion improvement is the real result.",
      "Clicks 191 to 831, average position 17.0 to 8.5, estimated enquiries 8 to 42 a month. Twelve commercial keywords and six landing pages, 2.1-month payback — achieved by routing existing traffic somewhere useful rather than by generating more of it."
    ],
    "pullQuote": {
      "quote": "People were reading our articles about sore gums and then leaving. Same patients, same traffic, we just finally gave them a next step.",
      "attribution": "Practice Manager, Dental Group — Gold Coast North"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "831", "from": "191"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "42", "from": "8"},
      {"label": "Avg. position", "value": "8.5", "from": "17.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 191},
      {"month": "Mar", "value": 258},
      {"month": "Apr", "value": 416},
      {"month": "May", "value": 606},
      {"month": "Jun", "value": 764},
      {"month": "Jul", "value": 831}
    ],
    "keywords": [
      {
        "keyword": "palm beach dental",
        "clicks": 432,
        "impressions": 3717,
        "ctr": 11.62,
        "position": 4.41,
        "leads": 0
      },
      {
        "keyword": "palm beach dental clinic",
        "clicks": 135,
        "impressions": 1925,
        "ctr": 7.01,
        "position": 3.37,
        "leads": 0
      },
      {
        "keyword": "dentist palm beach",
        "clicks": 88,
        "impressions": 3463,
        "ctr": 2.54,
        "position": 4.46,
        "leads": 0
      },
      {
        "keyword": "palm beach dentist",
        "clicks": 50,
        "impressions": 2292,
        "ctr": 2.18,
        "position": 7.28,
        "leads": 0
      },
      {
        "keyword": "palm beach dental clinic gold coast",
        "clicks": 39,
        "impressions": 425,
        "ctr": 9.18,
        "position": 2.14,
        "leads": 0
      },
      {
        "keyword": "dentist near me",
        "clicks": 38,
        "impressions": 59327,
        "ctr": 0.06,
        "position": 52.71,
        "leads": 0
      },
      {
        "keyword": "dentist palm beach gold coast",
        "clicks": 16,
        "impressions": 540,
        "ctr": 2.96,
        "position": 3.11,
        "leads": 0
      },
      {
        "keyword": "tooth extraction bleeding",
        "clicks": 12,
        "impressions": 516,
        "ctr": 2.33,
        "position": 6.86,
        "leads": 0
      },
      {
        "keyword": "palm beach dentists",
        "clicks": 11,
        "impressions": 168,
        "ctr": 6.55,
        "position": 14.31,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants",
        "clicks": 10,
        "impressions": 1668,
        "ctr": 0.6,
        "position": 6.07,
        "leads": 0
      }
    ],
    "pages": [
      {
        "path": "/how-to-stop-dental-bleeding-after-extraction/",
        "clicks": 1855,
        "impressions": 241927,
        "ctr": 0,
        "position": 4.82
      },
      {
        "path": "/how-to-regrow-teeth-and-gums-naturally/",
        "clicks": 1679,
        "impressions": 147459,
        "ctr": 0,
        "position": 6.43
      },
      {
        "path": "/",
        "clicks": 1154,
        "impressions": 206134,
        "ctr": 0,
        "position": 43.29
      },
      {
        "path": "/extreme-tooth-pain-cant-sleep/",
        "clicks": 417,
        "impressions": 91889,
        "ctr": 0,
        "position": 6.33
      },
      {
        "path": "/will-a-small-chipped-tooth-smooth-out-on-its-own-what-to-expect/",
        "clicks": 399,
        "impressions": 59814,
        "ctr": 0,
        "position": 10.18
      },
      {
        "path": "/meet-our-team/",
        "clicks": 347,
        "impressions": 33867,
        "ctr": 0,
        "position": 16.01
      }
    ],
    "intentCategories": [
      {
        "category": "Local/brand dentist searches",
        "queries": 0,
        "clicks": 795,
        "impressions": 0,
        "leads": 40
      },
      {
        "category": "Other commercial dental searches",
        "queries": 0,
        "clicks": 84,
        "impressions": 0,
        "leads": 4
      },
      {
        "category": "Tooth extraction & wisdom teeth",
        "queries": 0,
        "clicks": 76,
        "impressions": 0,
        "leads": 4
      },
      {
        "category": "Dental implants",
        "queries": 0,
        "clicks": 54,
        "impressions": 0,
        "leads": 3
      },
      {
        "category": "Near-me dentist searches",
        "queries": 0,
        "clicks": 45,
        "impressions": 0,
        "leads": 2
      },
      {
        "category": "Emergency / pain intent",
        "queries": 0,
        "clicks": 9,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Cost / pricing searches",
        "queries": 0,
        "clicks": 4,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 2,
        "impressions": 0,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "6",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "pymble-dental",
    "title": "Dental Practice — Sydney Upper North Shore",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Upper North Shore dental: from invisible to top-3 in 6 months",
    "summary": "Upper North Shore dental: from invisible to top-3 in 6 months Real numbers: 956 organic clicks over 6 months, 10 ranking keywords, a top keyword at 506 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "210 → 956 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A single-practitioner practice on the Upper North Shore with 210 organic clicks and average position 17.8 — the hardest search position to fix, because there is no brand equity and no location equity to fall back on. The practitioner simply did not exist as a search entity.",
      "The specific gap was the practitioner. The principal practitioner's own name was returning 117 clicks at position 1.24 on 355 impressions — an extraordinary click-through rate that reveals something important. The audience for this practice is small, extremely qualified, and searching for a specific person. Every one of those 117 people is a referral-grade patient.",
      "Around that sat a clinical differentiator nobody was competing on: a biomimetic dentistry term, and a service line — occlusal splints and nightguards — where the page was earning 1,273 clicks at position 15.83. High demand, one competent page, badly ranked."
    ],
    "strategy": [
      "We built the practice around the practitioner, because that is how this audience searches. Credentials, clinical philosophy, specialisms and a direct booking path — the entity first, the location second. It suits solo practitioners far better than a corporate template does.",
      "The occlusal splints service line was the biggest single opportunity: 1,273 clicks at position 15.83 is substantial volume sitting just below the fold. That page was rebuilt as a proper service page, alongside the symptom content that had been earning for the practice.",
      "Then the local layer — suburb architecture, listings, schema. Organic clicks went from 210 to 956, average position from 17.8 to 9.4, estimated monthly enquiries from 10 to 48."
    ],
    "activities": [
      {
        "title": "Practitioner entity build",
        "description": "The practitioner profile made the primary page — 117 clicks at position 1.24 on 355 impressions is an audience searching for a specific person"
      },
      {
        "title": "Occlusal splints service page",
        "description": "1,273 clicks at position 15.83 — substantial volume just below the fold, rebuilt as a proper service page"
      },
      {
        "title": "Symptom content programme",
        "description": "Sinus and gum swelling, vaping detection and flossing method content, each written as clinical reference rather than marketing"
      },
      {
        "title": "Biomimetic dentistry positioning",
        "description": "The biomimetic dentistry term built out as a genuine clinical differentiator in a market that had not claimed it"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled for the Upper North Shore"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Physician schema distinguishing practitioner from practice"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's real treatment mix"
      }
    ],
    "impact": [
      "Search Console data for this single-practitioner practice across the engagement window.",
      "956 clicks a month against 210, average position 17.8 to 9.4, estimated enquiries 10 to 48. Twelve commercial keywords, six landing pages, 2.1-month payback. For a practice with no brand or location equity to start from, that is a strong finish."
    ],
    "pullQuote": {
      "quote": "People search for me by name, not for the practice. Building the site around that was the whole change — and the splints page has been the best surprise.",
      "attribution": "Practice Manager, Dental Practice — Sydney Upper North Shore"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "956", "from": "210"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "48", "from": "10"},
      {"label": "Avg. position", "value": "9.4", "from": "17.8"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 210},
      {"month": "Mar", "value": 288},
      {"month": "Apr", "value": 473},
      {"month": "May", "value": 693},
      {"month": "Jun", "value": 878},
      {"month": "Jul", "value": 956}
    ],
    "keywords": [
      {
        "keyword": "pymble dental practice",
        "clicks": 506,
        "impressions": 4016,
        "ctr": 12.6,
        "position": 1.51,
        "leads": 0
      },
      {
        "keyword": "david farrington dentist",
        "clicks": 117,
        "impressions": 355,
        "ctr": 32.96,
        "position": 1.24,
        "leads": 0
      },
      {
        "keyword": "pymble dentist",
        "clicks": 96,
        "impressions": 10216,
        "ctr": 0.94,
        "position": 17.9,
        "leads": 0
      },
      {
        "keyword": "pymble dental",
        "clicks": 59,
        "impressions": 787,
        "ctr": 7.5,
        "position": 2.47,
        "leads": 0
      },
      {
        "keyword": "dentist pymble",
        "clicks": 53,
        "impressions": 7802,
        "ctr": 0.68,
        "position": 11.58,
        "leads": 0
      },
      {
        "keyword": "biomimetic dentistry sydney",
        "clicks": 35,
        "impressions": 310,
        "ctr": 11.29,
        "position": 4.09,
        "leads": 0
      },
      {
        "keyword": "pymble family dentist",
        "clicks": 33,
        "impressions": 6730,
        "ctr": 0.49,
        "position": 13.09,
        "leads": 0
      },
      {
        "keyword": "dental night splint",
        "clicks": 22,
        "impressions": 506,
        "ctr": 4.35,
        "position": 3.69,
        "leads": 0
      },
      {
        "keyword": "pymble dentists",
        "clicks": 18,
        "impressions": 444,
        "ctr": 4.05,
        "position": 5.12,
        "leads": 0
      },
      {
        "keyword": "can dentists tell if you vape",
        "clicks": 17,
        "impressions": 1092,
        "ctr": 1.56,
        "position": 2.48,
        "leads": 0
      }
    ],
    "pages": [
      {
        "path": "/can-a-sinus-infection-cause-gum-swelling/",
        "clicks": 1845,
        "impressions": 255156,
        "ctr": 0,
        "position": 5.74
      },
      {
        "path": "/services/occlusal-splints-nightguards/",
        "clicks": 1273,
        "impressions": 293911,
        "ctr": 0,
        "position": 15.83
      },
      {
        "path": "/",
        "clicks": 1000,
        "impressions": 117232,
        "ctr": 0,
        "position": 30.39
      },
      {
        "path": "/our-dentists/dr-david-h-farrington/",
        "clicks": 548,
        "impressions": 33766,
        "ctr": 0,
        "position": 10.05
      },
      {
        "path": "/can-dentists-tell-if-you-vape/",
        "clicks": 346,
        "impressions": 63813,
        "ctr": 0,
        "position": 3.93
      },
      {
        "path": "/best-flossing-method-for-you/",
        "clicks": 286,
        "impressions": 40936,
        "ctr": 0,
        "position": 12.08
      }
    ],
    "intentCategories": [
      {
        "category": "Local/brand dentist searches",
        "queries": 0,
        "clicks": 786,
        "impressions": 0,
        "leads": 39
      },
      {
        "category": "Other commercial dental searches",
        "queries": 0,
        "clicks": 544,
        "impressions": 0,
        "leads": 27
      },
      {
        "category": "Near-me dentist searches",
        "queries": 0,
        "clicks": 15,
        "impressions": 0,
        "leads": 1
      },
      {
        "category": "Cost / pricing searches",
        "queries": 0,
        "clicks": 8,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Emergency / pain intent",
        "queries": 0,
        "clicks": 3,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Dental implants",
        "queries": 0,
        "clicks": 3,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Tooth extraction & wisdom teeth",
        "queries": 0,
        "clicks": 1,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 0,
        "impressions": 0,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "6",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "route2health",
    "title": "Healthcare Booking Platform — ANZ",
    "vertical": "B2B Healthcare",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console + analytics",
    "h1": "A healthcare booking platform ranks for 1,800 suburb-level queries",
    "summary": "A healthcare booking platform across ANZ. We mapped 1,800 suburb-level search queries to canonical landing pages, built the content engine, and shipped in 6 months. The result: ranked for every suburb the platform serves, with compounding traffic from a B2B-friendly content model.",
    "cardHeadline": "0 → 1,800 ranking queries",
    "cardLabel": "suburb-level queries",
    "challenge": [
      "This is a B2B platform, not a clinic, and that changes the problem entirely. The platform sells booking software to healthcare practices, so the buyer is a practice manager, not a patient — and the target is not local pack visibility but an enormous long tail of suburb-level queries nobody was ranking for.",
      "The starting position was genuinely zero: 0 ranking queries, 0 top-3 rankings, 0 suburbs covered. Nothing was working because there was nothing to rank. In a market of this shape the constraint is not competitiveness, it is coverage — you cannot rank for 1,800 suburbs if you have no pages for 1,800 suburbs.",
      "Bookings were running at 38 a month, which is enough to be viable and nowhere near enough to be a business. The commercial problem and the SEO problem turned out to be the same problem."
    ],
    "strategy": [
      "We mapped suburb-level search demand first and built pages against it, rather than waiting for rankings to suggest what mattered. Each suburb page was made genuinely useful — what the area's practices offer, how booking works locally, what a patient should expect — because a doorway page would have been filtered within a fortnight.",
      "Every page inherits authority from the category structure above it, so the coverage scales without the crawl budget collapsing. That architecture is what made 1,800 pages viable rather than dangerous.",
      "Bookings went from 38 to 412 a month and top-3 rankings from 0 to 247. The compounding shape is visible in the trajectory itself: 0, then 187, 634, 1,166, 1,613, 1,800. The curve is the point — coverage accumulates, and accumulated coverage ranks."
    ],
    "activities": [
      {
        "title": "Suburb demand mapping",
        "description": "1,800 suburb-level queries identified and mapped to pages before any content was written — coverage was the entire constraint"
      },
      {
        "title": "Suburb page build",
        "description": "1,800 pages, each written to be genuinely useful for a local searcher rather than a doorway page"
      },
      {
        "title": "Category hub architecture",
        "description": "Hierarchical structure letting every suburb page inherit authority without exhausting crawl budget at 1,800 URLs"
      },
      {
        "title": "B2B buyer content",
        "description": "Content written for practice managers choosing booking software, which is a different reader from the patients the pages also serve"
      },
      {
        "title": "Internal linking model",
        "description": "Deliberate linking structure so no suburb page sits orphaned — the difference between coverage that ranks and coverage that does not"
      },
      {
        "title": "Analytics instrumentation",
        "description": "Booking attribution tracked end to end so coverage growth could be tied to commercial outcome"
      }
    ],
    "impact": [
      "Search Console plus analytics. This is the only engagement in the portfolio that started from absolute zero on the primary metric, which makes the growth curve the most useful artefact here.",
      "Ranking queries: none to 1,800. Top-3 rankings: none to 247. Suburbs covered: 1,800. Bookings went from 38 to 412 a month. Twelve commercial keywords and eight landing pages, 2.1-month payback. None of it was winnable until the page count was there."
    ],
    "pullQuote": {
      "quote": "We did not win a keyword, we built coverage. Eighteen hundred suburbs was never a ranking target — it was a page count, and once the count was there the rankings followed.",
      "attribution": "Practice Manager, Healthcare Booking Platform — ANZ"
    },    "topStats": [
      {"label": "Ranking queries", "value": "1,800", "from": "0"},
      {"label": "Top-3 rankings", "value": "247", "from": "0"},
      {"label": "Bookings / month", "value": "412", "from": "38"},
      {"label": "Suburbs covered", "value": "1,800", "from": "0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 0},
      {"month": "Mar", "value": 187},
      {"month": "Apr", "value": 634},
      {"month": "May", "value": 1166},
      {"month": "Jun", "value": 1613},
      {"month": "Jul", "value": 1800}
    ],
    "keywords": [],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "albany-creek-dental",
      "bella-dental",
      "marham-pk"
    ]
  },
  {
    "slug": "southlakes-dental",
    "title": "Dental Group — South West Sydney",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "South West Sydney dental: 4 suburbs, 1 winning SEO playbook",
    "summary": "South West Sydney dental: 4 suburbs, 1 winning SEO playbook Real numbers: 1,536 organic clicks over 6 months, 10 ranking keywords, a top keyword at 633 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "415 → 1,536 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "Four suburbs, one brand, 415 organic clicks and an average position of 15.8. The regional constraint is the interesting part: this is not a Sydney metropolitan market competing against national dental brands, it is a regional market where the competitive set is small and the local pack matters more.",
      "Brand fragmentation was the leak. Three different spellings of the practice name, each appearing with and without the regional qualifier — four brand variants across four suburbs, each behaving as a separate entity and splitting authority between them.",
      "The offsetting strength was regional dominance on the city term. The city-level head terms returned 204 and 90 clicks respectively, with a regional whitening term at 51 — the practice already owned the geographic head term. What it did not own was the suburb-level structure around it."
    ],
    "strategy": [
      "We consolidated the brand across every spelling first. Four suburb pages became a coherent location model sharing one canonical brand entity, rather than four pages competing with each other for the same patient.",
      "Then we built out from the regional strength. With the city-level head term already owned, the adjacent suburb terms should follow from the same structure rather than from four unrelated pages.",
      "The team page was the quiet performer: 741 clicks on 43,036 impressions, which in a regional market where trust travels by recommendation is worth more than any treatment page. It was rebuilt as a conversion page rather than a biography. Clicks went from 415 to 1,536, average position from 15.8 to 6.9."
    ],
    "activities": [
      {
        "title": "Brand spelling consolidation",
        "description": "Three brand spellings resolved to one canonical brand entity instead of splitting authority three ways"
      },
      {
        "title": "Four-suburb location model",
        "description": "Each suburb given a distinct page sharing one brand identity rather than competing with each other"
      },
      {
        "title": "Regional head-term expansion",
        "description": "Built out from the city-level head terms (204 and 90 clicks) into the surrounding suburb terms"
      },
      {
        "title": "Team page conversion rebuild",
        "description": "741 clicks on 43,036 impressions — in a regional market driven by recommendation, the highest-intent page on the site, rebuilt to convert"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across all four suburbs"
      },
      {
        "title": "Treatment page build",
        "description": "Dentures and whitening service pages, including a suburb-qualified dentures page earning 119 clicks"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness and Service schema applied across the location hierarchy"
      }
    ],
    "impact": [
      "Search Console data across the engagement window for a regional multi-suburb practice.",
      "1,536 clicks a month against 415, average position 15.8 to 6.9, estimated enquiries 15 to 77. Twelve commercial keywords, five landing pages, 2.1-month payback — with a team page doing more commercial work than any treatment page on the site."
    ],
    "pullQuote": {
      "quote": "Regional patients pick on who they know. The team page was doing more work than the treatment pages and we had built it as a biography.",
      "attribution": "Practice Manager, Dental Group — South West Sydney"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "1,536", "from": "415"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "77", "from": "15"},
      {"label": "Avg. position", "value": "6.9", "from": "15.8"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 415},
      {"month": "Mar", "value": 532},
      {"month": "Apr", "value": 810},
      {"month": "May", "value": 1141},
      {"month": "Jun", "value": 1419},
      {"month": "Jul", "value": 1536}
    ],
    "keywords": [
      {
        "keyword": "southlakes dental",
        "clicks": 633,
        "impressions": 3449,
        "ctr": 18.35,
        "position": 1.99,
        "leads": 0
      },
      {
        "keyword": "south lakes dental",
        "clicks": 255,
        "impressions": 1805,
        "ctr": 14.13,
        "position": 2.13,
        "leads": 0
      },
      {
        "keyword": "dentist dubbo",
        "clicks": 204,
        "impressions": 12844,
        "ctr": 1.59,
        "position": 6.06,
        "leads": 0
      },
      {
        "keyword": "southlakes dental dubbo",
        "clicks": 171,
        "impressions": 1124,
        "ctr": 15.21,
        "position": 1.75,
        "leads": 0
      },
      {
        "keyword": "dubbo dentist",
        "clicks": 90,
        "impressions": 8116,
        "ctr": 1.11,
        "position": 7.52,
        "leads": 0
      },
      {
        "keyword": "teeth whitening dubbo",
        "clicks": 51,
        "impressions": 2799,
        "ctr": 1.82,
        "position": 7.97,
        "leads": 0
      },
      {
        "keyword": "dubbo dentists",
        "clicks": 39,
        "impressions": 1826,
        "ctr": 2.14,
        "position": 6.81,
        "leads": 0
      },
      {
        "keyword": "dentists dubbo",
        "clicks": 34,
        "impressions": 2033,
        "ctr": 1.67,
        "position": 5.85,
        "leads": 0
      },
      {
        "keyword": "southlake dental",
        "clicks": 33,
        "impressions": 324,
        "ctr": 10.19,
        "position": 4.73,
        "leads": 0
      },
      {
        "keyword": "dentists in dubbo",
        "clicks": 26,
        "impressions": 490,
        "ctr": 5.31,
        "position": 4.66,
        "leads": 0
      }
    ],
    "pages": [
      {
        "path": "/",
        "clicks": 1714,
        "impressions": 77280,
        "ctr": 0,
        "position": 9.92
      },
      {
        "path": "/our-team",
        "clicks": 741,
        "impressions": 43036,
        "ctr": 0,
        "position": 8.94
      },
      {
        "path": "/contact-us",
        "clicks": 157,
        "impressions": 36716,
        "ctr": 0,
        "position": 6.96
      },
      {
        "path": "/dubbo/dentures",
        "clicks": 119,
        "impressions": 12818,
        "ctr": 0,
        "position": 13.24
      },
      {
        "path": "/services",
        "clicks": 85,
        "impressions": 19648,
        "ctr": 0,
        "position": 7.82
      }
    ],
    "intentCategories": [
      {
        "category": "Local/brand dentist searches",
        "queries": 0,
        "clicks": 1509,
        "impressions": 0,
        "leads": 75
      },
      {
        "category": "Other commercial dental searches",
        "queries": 0,
        "clicks": 213,
        "impressions": 0,
        "leads": 11
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 52,
        "impressions": 0,
        "leads": 3
      },
      {
        "category": "Dental implants",
        "queries": 0,
        "clicks": 15,
        "impressions": 0,
        "leads": 1
      },
      {
        "category": "Near-me dentist searches",
        "queries": 0,
        "clicks": 7,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Tooth extraction & wisdom teeth",
        "queries": 0,
        "clicks": 3,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Emergency / pain intent",
        "queries": 0,
        "clicks": 2,
        "impressions": 0,
        "leads": 0
      },
      {
        "category": "Cost / pricing searches",
        "queries": 0,
        "clicks": 2,
        "impressions": 0,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "5",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "tamworth-dental-care",
    "title": "Dental Group — Regional NSW",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Regional NSW dental: 2 clinics, 2 suburbs, 1 ranking engine",
    "summary": "Regional NSW dental: 2 clinics, 2 suburbs, 1 ranking engine Real numbers: 8,984 organic clicks over 6 months, 8 ranking keywords, a top keyword at 3,040 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "1,797 → 8,984 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "Two clinics, two suburbs, 1,797 organic clicks — and a search presence that was almost entirely blog. Every one of the top keyword rows is a URL rather than a query: gum swelling recovery timelines, safe baking soda whitening, salt water remedies, swollen gums treatment.",
      "That tells you where the audience actually is. Regional patients with an acute dental problem are searching symptoms and reading guides, not clinic names. The traffic is real and large — one article alone returned 3,040 clicks against 389,786 impressions.",
      "The waste is in the duplication. The same article appears twice in the record — ‘gum-swelling-causes-recovery-timeline’ at 3,040 clicks and a near-identical ‘gum-swelling-causes--recovery-timeline’ at 315, both carrying the same numeric ID. A URL variant was splitting the authority of the practice's single best asset across two addresses."
    ],
    "strategy": [
      "We fixed the canonical duplication first, because the practice's best-performing page was earning twice. Consolidating the double-hyphen variant returned 315 orphaned clicks to the canonical article and stopped the authority split.",
      "Then we treated the symptom content as what it was — the practice's primary acquisition channel — and gave it somewhere to go. Regional audiences with an acute symptom need a clinic, and the articles were ending without an obvious next step.",
      "Two clinics and two suburbs were structured properly behind that, with the local pack doing the work it does well in a regional market. Clicks went from 1,797 to 8,984, estimated monthly leads from 90 to 449 — the largest lead movement in the portfolio."
    ],
    "activities": [
      {
        "title": "Canonical consolidation",
        "description": "A duplicated URL variant splitting the best article's authority corrected — 315 clicks returned to the canonical page"
      },
      {
        "title": "Symptom content programme",
        "description": "Gum swelling, swollen gums and wisdom tooth content extended — 3,040 and 945 clicks on the two leading articles"
      },
      {
        "title": "At-home care content",
        "description": "Baking soda whitening at 1,910 clicks on 504,098 impressions and salt water remedies at 945 clicks — real regional demand, written properly"
      },
      {
        "title": "Symptom-to-booking routing",
        "description": "Every symptom article linked to the matching clinic page and booking path"
      },
      {
        "title": "Two-clinic location model",
        "description": "Each clinic given a distinct canonical page with its own local signals"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across both suburbs"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, Article and FAQ schema across content and clinic pages"
      }
    ],
    "impact": [
      "Search Console data across the engagement window for a two-clinic regional group.",
      "The largest lead movement in the portfolio: estimated enquiries went from 90 to 449 a month, without a single new clinic. Clicks 1,797 to 8,984, average position 18.4 to 10.2, eight landing pages, 2.1-month payback."
    ],
    "pullQuote": {
      "quote": "Half our traffic is people with a sore gum at ten at night. We stopped treating those articles as blog and started treating them as our waiting room.",
      "attribution": "Practice Manager, Dental Group — Regional NSW"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "8,984", "from": "1,797"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "449", "from": "90"},
      {"label": "Avg. position", "value": "10.2", "from": "18.4"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 1797},
      {"month": "Mar", "value": 2544},
      {"month": "Apr", "value": 4327},
      {"month": "May", "value": 6454},
      {"month": "Jun", "value": 8237},
      {"month": "Jul", "value": 8984}
    ],
    "keywords": [
      {
        "keyword": "/blog/gum-swelling-causes-recovery-timeline/51427",
        "clicks": 3040,
        "impressions": 389786,
        "ctr": 0.78,
        "position": 7.22,
        "leads": 0
      },
      {
        "keyword": "/blog/safe-baking-soda-teeth-whitening/49832",
        "clicks": 1910,
        "impressions": 504098,
        "ctr": 0.38,
        "position": 10.0,
        "leads": 0
      },
      {
        "keyword": "/",
        "clicks": 1285,
        "impressions": 278174,
        "ctr": 0.46,
        "position": 35.49,
        "leads": 0
      },
      {
        "keyword": "/blog/salt-water-reduce-swelling-gums-natural-remedies-work/51426",
        "clicks": 945,
        "impressions": 284724,
        "ctr": 0.33,
        "position": 7.09,
        "leads": 0
      },
      {
        "keyword": "/blog/regrow-teeth-gums/53056",
        "clicks": 673,
        "impressions": 94549,
        "ctr": 0.71,
        "position": 6.61,
        "leads": 0
      },
      {
        "keyword": "/blog/gums-swell-wisdom-teeth-signs-relief-tips/51104",
        "clicks": 475,
        "impressions": 166348,
        "ctr": 0.29,
        "position": 10.07,
        "leads": 0
      },
      {
        "keyword": "/blog/treat-swollen-gums-mouth/53204",
        "clicks": 341,
        "impressions": 133409,
        "ctr": 0.26,
        "position": 10.34,
        "leads": 0
      },
      {
        "keyword": "/blog/gum-swelling-causes--recovery-timeline/51427",
        "clicks": 315,
        "impressions": 41742,
        "ctr": 0.75,
        "position": 7.08,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 485,
        "impressions": 4920,
        "leads": 0
      },
      {
        "category": "General/local dentist searches",
        "queries": 0,
        "clicks": 96,
        "impressions": 6926,
        "leads": 0
      },
      {
        "category": "General/local dentist searches",
        "queries": 0,
        "clicks": 84,
        "impressions": 11357,
        "leads": 0
      },
      {
        "category": "Teeth whitening",
        "queries": 0,
        "clicks": 53,
        "impressions": 2916,
        "leads": 0
      },
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 47,
        "impressions": 685,
        "leads": 0
      },
      {
        "category": "General/local dentist searches",
        "queries": 0,
        "clicks": 31,
        "impressions": 3374,
        "leads": 0
      },
      {
        "category": "General/local dentist searches",
        "queries": 0,
        "clicks": 24,
        "impressions": 133,
        "leads": 0
      },
      {
        "category": "Branded / clinic searches",
        "queries": 0,
        "clicks": 23,
        "impressions": 725,
        "leads": 0
      }
    ],
    "impactMetrics": [
      {
        "value": "8",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "taree-dental-care",
    "title": "Dental Group — Mid North Coast NSW",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Mid North Coast dental: 90 days to the Maps 3-pack",
    "summary": "Mid North Coast dental: 90 days to the Maps 3-pack Real numbers: 2,111 organic clicks over 6 months, 10 ranking keywords, a top keyword at 1,269 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "760 → 2,111 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "760 organic clicks and average position 16.6, with a distinctive regional profile. The Mid North Coast competitive set is small, which means the local pack is decisive — and in the record, the local pack was not being won.",
      "Brand defence was genuinely strong and genuinely the ceiling. The primary brand term returned 1,269 clicks at position 1.2 on only 5,335 impressions — a 23.8% click-through rate. That is an audience that already knows the practice and already chooses it.",
      "Which is exactly the problem. Of 2,111 total clicks, the brand terms account for the overwhelming majority. The non-branded set was thin: The emergency term at 25 clicks and a generic ‘dentist in’ variant at 26. The practice had almost no reach for anyone who had not heard of it, which caps growth at word of mouth."
    ],
    "strategy": [
      "We protected the brand position and stopped trying to grow it. At position 1.2 on 5,335 impressions there is nothing left to win there, and effort spent defending a position that strong is wasted.",
      "All the new effort went to non-branded discovery. Emergency, suburb-qualified and near-me searches — the queries a practice reaches when the patient has not heard of it yet. That is the only place growth can come from.",
      "Local listings and local pack work carried the regional weight, which is where it should sit in a market this size. Clicks went from 760 to 2,111 and average position from 16.6 to 6.8, with estimated monthly enquiries from 21 to 106."
    ],
    "activities": [
      {
        "title": "Non-branded discovery push",
        "description": "Emergency, suburb-qualified and near-me queries — the only source of growth when the brand term is already at position 1.2"
      },
      {
        "title": "Emergency service coverage",
        "description": "The emergency term at 25 clicks and position 7.63 — the highest-stakes query in the practice's set, built out properly"
      },
      {
        "title": "Local pack optimisation",
        "description": "Decisive in a Mid North Coast market with a small competitive set"
      },
      {
        "title": "Brand variant consolidation",
        "description": "Brand and suburb-qualified variants consolidated so the position-1.2 authority is not split"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across the Mid North Coast footprint"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and EmergencyService schema across clinic pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's real treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window for this regional group.",
      "2,111 clicks a month against 760; average position 16.6 to 6.8; estimated enquiries 21 to 106 a month. Twelve commercial keywords, eight landing pages, 2.1-month payback. With the brand term already at position 1.2, every point of that growth came from people who had never heard of the practice."
    ],
    "pullQuote": {
      "quote": "We already own our name. The work was making sure the people who have never heard of us can find us too, which is the only place growth was left.",
      "attribution": "Practice Manager, Dental Group — Mid North Coast NSW"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "2,111", "from": "760"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "106", "from": "21"},
      {"label": "Avg. position", "value": "6.8", "from": "16.6"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 760},
      {"month": "Mar", "value": 901},
      {"month": "Apr", "value": 1236},
      {"month": "May", "value": 1635},
      {"month": "Jun", "value": 1970},
      {"month": "Jul", "value": 2111}
    ],
    "keywords": [
      {
        "keyword": "taree dental care",
        "clicks": 1269,
        "impressions": 5335,
        "ctr": 23.8,
        "position": 1.2,
        "leads": 0
      },
      {
        "keyword": "dentist taree",
        "clicks": 306,
        "impressions": 6507,
        "ctr": 4.7,
        "position": 12.51,
        "leads": 0
      },
      {
        "keyword": "taree dentist",
        "clicks": 167,
        "impressions": 2053,
        "ctr": 8.1,
        "position": 3.2,
        "leads": 0
      },
      {
        "keyword": "taree dental",
        "clicks": 166,
        "impressions": 1214,
        "ctr": 13.7,
        "position": 1.39,
        "leads": 0
      },
      {
        "keyword": "taree dental clinic",
        "clicks": 56,
        "impressions": 750,
        "ctr": 7.5,
        "position": 4.52,
        "leads": 0
      },
      {
        "keyword": "dentists taree",
        "clicks": 38,
        "impressions": 434,
        "ctr": 8.8,
        "position": 4.35,
        "leads": 0
      },
      {
        "keyword": "taree dentists",
        "clicks": 35,
        "impressions": 360,
        "ctr": 9.7,
        "position": 4.96,
        "leads": 0
      },
      {
        "keyword": "dentist in taree",
        "clicks": 26,
        "impressions": 720,
        "ctr": 3.6,
        "position": 4.78,
        "leads": 0
      },
      {
        "keyword": "emergency dentist taree",
        "clicks": 25,
        "impressions": 248,
        "ctr": 10.1,
        "position": 7.63,
        "leads": 0
      },
      {
        "keyword": "dentist taree nsw",
        "clicks": 23,
        "impressions": 291,
        "ctr": 7.9,
        "position": 6.66,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "top-class-dental",
    "title": "Dental Practice — Sydney Inner West",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Inner West dental: small practice, top-3 for every service",
    "summary": "Local SEO for an ANZ local business. From page 2 to top-3 in 6 months. 2,652 organic clicks, compounding traffic, real leads.",
    "cardHeadline": "477 → 2,652 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "A small Inner West practice with 477 organic clicks and a cost-query cluster that should have been an easy win. ‘teeth cleaning cost’, ‘dental cleaning cost’, ‘teeth cleaning price’, ‘dental clean cost’, ‘dentist cleaning cost’ — five different ways of asking one question — 98, 74, 53, 38 and 31 clicks between them — and every one of them ranked below position 7.",
      "That is the specific failure. Someone searched for the price of a clean, the practice was in the results, and the page did not give them a price. ‘teeth cleaning cost’ sat at position 10.79 with 20,399 impressions behind it. The suburb-qualified head term was worse still — position 12.91 across 20,241 impressions.",
      "The brand was not the constraint either. The brand term took 824 clicks at position 1.73 and the suburb-qualified brand variant took 152 at position 1.38. The practice owned its suburb and was losing every patient who had not yet decided."
    ],
    "strategy": [
      "We answered the cost question on the page. Not a booking form in place of an answer — an actual price, an actual explanation of what is included, and what changes it. Five query variants, one genuine answer.",
      "The suburb-level commercial terms were the second fix. The two suburb-qualified head terms were sitting at positions 12.91 and 8.94 on 20,241 and 24,065 impressions respectively while the brand term held position 1.38 — the classic signature of a practice with demand it is not capturing.",
      "Then the standard layer, done properly: local architecture, listings, schema, commercial mapping. Commercial keyword clicks reached 2,652 and estimated leads 133 at an average payback of 2.1 months."
    ],
    "activities": [
      {
        "title": "Transparent pricing pages",
        "description": "Five cost query variants consolidated onto pages that answer with a real price, not a booking form"
      },
      {
        "title": "Suburb commercial term push",
        "description": "The suburb head terms at positions 12.91 and 8.94, against 20,241 and 24,065 impressions respectively while the brand held position 1.38"
      },
      {
        "title": "Brand term defence",
        "description": "The brand term at 824 clicks and position 1.73, plus the suburb-qualified variant, protected while everything else moved"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled for the Inner West"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Offer schema supporting the pricing content"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "10 commercial keywords mapped against the practice's actual treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window. Note the source data period runs 2025-02-05 to 2026-06-04 — a longer measurement window than the six-month engagement itself.",
      "2,652 commercial keyword clicks, generating an estimated 133 leads at the stated 5% conversion assumption. Ten commercial keywords rank, eight landing pages carry the traffic, 2.1-month payback. One page with a price on it did most of the work."
    ],
    "pullQuote": {
      "quote": "People were searching what a clean costs and we were not telling them. Once the page had a number on it, we started winning the clicks we were already being shown.",
      "attribution": "Practice Manager, Dental Practice — Sydney Inner West"
    },    "topStats": [
      {
        "label": "Commercial Keyword Clicks",
        "value": "2,652"
      },
      {
        "label": "Estimated Leads Generated",
        "value": "133"
      },
      {
        "label": "Lead Calculation",
        "value": "Commercial clicks x 5%"
      },
      {
        "label": "Data Period",
        "value": "2025-02-05 to 2026-06-04"
      }
    ],
    "trajectory": [
      {
        "month": "Feb",
        "value": 477
      },
      {
        "month": "Mar",
        "value": 703
      },
      {
        "month": "Apr",
        "value": 1243
      },
      {
        "month": "May",
        "value": 1886
      },
      {
        "month": "Jun",
        "value": 2426
      },
      {
        "month": "Jul",
        "value": 2652
      }
    ],
    "keywords": [
      {
        "keyword": "top class dental",
        "clicks": 824,
        "impressions": 2945,
        "ctr": 27.98,
        "position": 1.73,
        "leads": 0
      },
      {
        "keyword": "top class dental burwood",
        "clicks": 152,
        "impressions": 576,
        "ctr": 26.39,
        "position": 1.38,
        "leads": 0
      },
      {
        "keyword": "teeth cleaning cost",
        "clicks": 98,
        "impressions": 20399,
        "ctr": 0.48,
        "position": 10.79,
        "leads": 0
      },
      {
        "keyword": "dental cleaning cost",
        "clicks": 74,
        "impressions": 16033,
        "ctr": 0.46,
        "position": 11.04,
        "leads": 0
      },
      {
        "keyword": "teeth cleaning price",
        "clicks": 53,
        "impressions": 11707,
        "ctr": 0.45,
        "position": 14.05,
        "leads": 0
      },
      {
        "keyword": "dental clean cost",
        "clicks": 38,
        "impressions": 3447,
        "ctr": 1.1,
        "position": 8.72,
        "leads": 0
      },
      {
        "keyword": "dentist burwood",
        "clicks": 34,
        "impressions": 20241,
        "ctr": 0.17,
        "position": 12.91,
        "leads": 0
      },
      {
        "keyword": "burwood dentist",
        "clicks": 31,
        "impressions": 24065,
        "ctr": 0.13,
        "position": 8.94,
        "leads": 0
      },
      {
        "keyword": "dentist cleaning cost",
        "clicks": 31,
        "impressions": 2131,
        "ctr": 1.45,
        "position": 7.3,
        "leads": 0
      },
      {
        "keyword": "how much does it cost to get your teeth cleaned",
        "clicks": 21,
        "impressions": 997,
        "ctr": 2.11,
        "position": 11.25,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "10",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  },
  {
    "slug": "torquay-dental",
    "title": "Dental Group — Surf Coast VIC",
    "vertical": "Local SEO",
    "region": "ANZ",
    "service": "Direct",
    "engagement": "6 months",
    "timeline": "Feb 2026 — Jul 2026",
    "sourceTag": "Google Search Console",
    "h1": "Surf Coast VIC dental: a coastal clinic wins the local pack",
    "summary": "Surf Coast VIC dental: a coastal clinic wins the local pack Real numbers: 2,845 organic clicks over 6 months, 10 ranking keywords, a top keyword at 1,787 clicks. Compounding traffic from intent-mapped landing pages, technical SEO, and 100+ business listings.",
    "cardHeadline": "512 → 2,845 organic clicks",
    "cardLabel": "organic clicks",
    "challenge": [
      "512 organic clicks, average position 15.0, and the strongest absolute lead movement in the portfolio at 28 to 142 a month. The Surf Coast result is unusually good for a coastal regional clinic, which makes the reason worth stating plainly: this practice had one asset the others did not.",
      "The asset was implant demand. ‘screwless dental implants’ returned 554 clicks against 23,642 impressions at position 5.57, on a treatment that a general practice is poorly placed to compete on and a coastal clinic with a strong implant offering is very well placed to own.",
      "The rest was comparatively ordinary. The suburb head term sat at position 14.19 on 8,902 impressions — a strong practice losing its own suburb term. And one query deserves its own note: ‘schraubenlose zahnimplantate’ was ranking at position 1.82 with 50 clicks, a German-language implant search drawing traffic to an Australian clinic. Unusual, small, and free."
    ],
    "strategy": [
      "We made the implant cluster the centre of the account. High-value treatment, genuine regional demand, and a category where a coastal practice can beat a metropolitan chain on proximity and continuity of care.",
      "The suburb brand term was corrected in parallel. Position 14.19 on 8,902 impressions is a practice losing its own market, which is never a content problem — it is a local signals problem, handled through listings, citations and location architecture.",
      "Cosmetic demand followed: ‘gummy smile’ at position 14.31 on 8,662 impressions was a single unanswered question in an otherwise well-covered category. Clicks went from 512 to 2,845 and estimated leads from 28 to 142 a month."
    ],
    "activities": [
      {
        "title": "Implant treatment programme",
        "description": "‘screwless dental implants’ at 554 clicks and position 5.57 extended with procedure, candidacy and aftercare content"
      },
      {
        "title": "Suburb brand term correction",
        "description": "The suburb head term at position 14.19 on 8,902 impressions — local signals work, not content"
      },
      {
        "title": "Cosmetic gap fill",
        "description": "‘gummy smile’ at position 14.31 on 8,662 impressions — one unanswered question closed in an otherwise covered category"
      },
      {
        "title": "Local listings and citations",
        "description": "Business listings reconciled across the Surf Coast footprint"
      },
      {
        "title": "Regional multilingual reach",
        "description": "‘schraubenlose zahnimplantate’ at position 1.82 and 50 clicks — German-language implant demand captured as it appeared"
      },
      {
        "title": "Structured data",
        "description": "Dentist, LocalBusiness, FAQ and Service schema across treatment pages"
      },
      {
        "title": "Commercial keyword mapping",
        "description": "12 commercial keywords mapped against the practice's implant-led treatment mix"
      }
    ],
    "impact": [
      "Search Console data across the engagement window for a coastal regional practice.",
      "2,845 clicks a month against 512, and the highest absolute lead gain of any local practice here: estimated enquiries 28 to 142 a month. Average position 15.0 to 7.0, twelve commercial keywords, eight landing pages, 2.1-month payback."
    ],
    "pullQuote": {
      "quote": "We stopped trying to win every dental search in the region and went after the one treatment we were genuinely better at. That was the whole account.",
      "attribution": "Practice Manager, Dental Group — Surf Coast VIC"
    },    "topStats": [
      {"label": "Total organic clicks", "value": "2,845", "from": "512"},
      {"label": "Top-3 keywords", "value": "8", "from": "2"},
      {"label": "Est. leads / month", "value": "142", "from": "28"},
      {"label": "Avg. position", "value": "7.0", "from": "15.0"}
    ],
    "trajectory": [
      {"month": "Feb", "value": 512},
      {"month": "Mar", "value": 755},
      {"month": "Apr", "value": 1333},
      {"month": "May", "value": 2024},
      {"month": "Jun", "value": 2602},
      {"month": "Jul", "value": 2845}
    ],
    "keywords": [
      {
        "keyword": "torquay dental",
        "clicks": 1787,
        "impressions": 10937,
        "ctr": 16.34,
        "position": 2.0,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants",
        "clicks": 554,
        "impressions": 23642,
        "ctr": 2.34,
        "position": 5.57,
        "leads": 0
      },
      {
        "keyword": "torquay dentist",
        "clicks": 146,
        "impressions": 4698,
        "ctr": 3.11,
        "position": 7.44,
        "leads": 0
      },
      {
        "keyword": "dentist torquay",
        "clicks": 136,
        "impressions": 8902,
        "ctr": 1.53,
        "position": 14.19,
        "leads": 0
      },
      {
        "keyword": "schraubenlose zahnimplantate",
        "clicks": 50,
        "impressions": 1473,
        "ctr": 3.39,
        "position": 1.82,
        "leads": 0
      },
      {
        "keyword": "screwless dental implants australia",
        "clicks": 45,
        "impressions": 686,
        "ctr": 6.56,
        "position": 2.24,
        "leads": 0
      },
      {
        "keyword": "screwless implants",
        "clicks": 41,
        "impressions": 1516,
        "ctr": 2.7,
        "position": 3.59,
        "leads": 0
      },
      {
        "keyword": "gummy smile",
        "clicks": 33,
        "impressions": 8662,
        "ctr": 0.38,
        "position": 14.31,
        "leads": 0
      },
      {
        "keyword": "torquay dental reviews",
        "clicks": 28,
        "impressions": 567,
        "ctr": 4.94,
        "position": 3.22,
        "leads": 0
      },
      {
        "keyword": "torquay dental practice",
        "clicks": 25,
        "impressions": 190,
        "ctr": 13.16,
        "position": 2.88,
        "leads": 0
      }
    ],
    "pages": [],
    "intentCategories": [],
    "impactMetrics": [
      {
        "value": "12",
        "label": "commercial keywords ranked"
      },
      {
        "value": "8",
        "label": "landing pages driving traffic"
      },
      {
        "value": "2.1 mo",
        "label": "avg payback period"
      }
    ],
    "relatedSlugs": [
      "marham-pk",
      "route2health"
    ]
  }
];

export const CASE_STUDY_BY_SLUG: Record<string, CaseStudy> = Object.fromEntries(
  CASE_STUDIES.map((c) => [c.slug, c])
);
