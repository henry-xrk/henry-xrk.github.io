import profilePhoto from "../assets/about/rongkai-xu.jpg"
import impactAgent from "../assets/impact/impact-agent.jpg"
import impactDashboard from "../assets/impact/impact-dashboard.jpg"
import impactExtraction from "../assets/impact/impact-extraction.jpg"
import type { Chart, ChartId } from "./showdown"

export type ProjectVisual = "contract" | "admin" | "impact" | "showdown" | "none"

export type CaseSection = {
  heading: string
  paragraphs: string[]
}

export type Evidence = {
  label: string
  value?: string
  text: string
}

export type Finding = {
  id: string
  title: string
  chart: ChartId
  caption: string
  detail?: string
}

export type Project = {
  id: string
  index: string
  title: string
  type: string
  companyUrl?: string
  repoUrl?: string
  summary: string
  tags: string[]
  emphasis: "lead" | "standard"
  featured: boolean
  visual: ProjectVisual
  shortTitle: string
  opening: string
  evidence?: Evidence[]
  sections: CaseSection[]
  role: string
  technical: string
  demoNote?: string
  result?: string
  findings?: Finding[]
  screens?: Array<{ title: string; note?: string; chart: Chart }>
  metrics?: Array<{ value: string; label: string }>
}

export const profile = {
  name: "Rongkai Xu",
  mark: "RX",
  role: "Business Intelligence Analyst",
  headline: "I build data products with the people who use them.",
  introduction:
    "At Samvid I work with clients’ legal teams on the contract tools they use: reuse a reviewed clause, match a partner’s agreements, and see which renewals need attention. I also analyze retail inventory, and I deployed the internal portal our team opens when a service slows down.",
  introductionShort:
    "At Samvid I build contract tools with legal teams, and the internal portal our team uses when a service slows down.",
  location: "San Francisco Bay Area",
}

export const contactLinks = {
  github: "https://github.com/henry-xrk",
  email: "rongkaixu918@gmail.com",
  linkedin: "https://www.linkedin.com/in/rongkai-henry-xu/",
  resume: "/Rongkai_Xu_Resume.pdf",
}

export const samvidUrl = "https://www.samvid.ai/"

export const signal = {
  summary: "From an unstructured record to a view people can use.",
  restingDetail: "Extraction, matching, and a result someone can review.",
  stages: [
    {
      id: "raw" as const,
      index: "01",
      label: "Raw record",
      detail: "An unstructured document, before its contents are separated into fields.",
    },
    {
      id: "fields" as const,
      index: "02",
      label: "Fields",
      detail: "The pieces a workflow can store, search, and review.",
    },
    {
      id: "matched" as const,
      index: "03",
      label: "Matched entity",
      detail: "Duplicate party records brought toward a single match.",
    },
    {
      id: "usable" as const,
      index: "04",
      label: "Usable view",
      detail: "A clear result someone can review and use.",
    },
  ],
}

export const projects: Project[] = [
  {
    id: "contract-intelligence",
    index: "01",
    title: "Contract Intelligence & Partner 360",
    type: "Professional work · Samvid",
    companyUrl: samvidUrl,
    summary:
      "I built tools that let legal teams reuse reviewed clauses, compare agreements, and see which partners have renewals due in the next 90 days.",
    tags: ["TypeScript", "Next.js", "SQL", "AWS"],
    emphasis: "lead",
    featured: true,
    visual: "contract",
    shortTitle: "Contract Intelligence",
    opening:
      "A lawyer on a client’s legal team is getting a partner agreement ready for renewal. They want to start from a reviewed clause, compare that partner’s agreements, and see whether the renewal falls in the next 90 days.",
    evidence: [
      {
        label: "Partner-name matching",
        text: "I linked variations of a partner’s name so legal teams could review its agreements together.",
      },
      {
        label: "Extraction time",
        value: "~30 min → under 3 min",
        text: "A colleague and I parallelized contract extraction.",
      },
    ],
    sections: [
      {
        heading: "A renewal, from the legal user’s side",
        paragraphs: [
          "I worked primarily with clients’ legal teams. With other clients, I also worked with sales and finance, and I reported progress to the CEO.",
          "The user can reuse a reviewed clause, compare the agreements now gathered under one partner, and see which renewals need someone in the next 90 days. Where a contract and an invoice do not match, the tool marks the difference so a person can check whether it could indicate revenue leakage.",
        ],
      },
    ],
    result: "~30 min → under 3 min to extract a contract, with a colleague.",
    role: "I took the contract features from the client’s requirement through design, implementation, testing, and delivery.",
    demoNote:
      "Illustrative demo with synthetic names. It walks through extraction, two spellings resolving to one partner, and the 90-day renewal filter. It is not a client document.",
    technical:
      "The review views are TypeScript and Next.js. Contract and partner records live in PostgreSQL, and the renewal and partner queries are SQL. Document processing runs on AWS, outside the page request, so someone can leave an upload and come back to the result.",
  },
  {
    id: "scu-showdown",
    index: "02",
    title: "SCU Analytics Showdown · Second Place",
    type: "Team analytics competition · Santa Clara University",
    summary:
      "Where should a team assign follow-up staff? My four-person team used SQL and Tableau to distinguish the places with the most overdue clients from those with weaker payment performance.",
    tags: ["SQL", "PostgreSQL", "Tableau"],
    emphasis: "standard",
    featured: true,
    visual: "showdown",
    shortTitle: "SCU Showdown",
    opening:
      "The dataset was 24 PostgreSQL tables of client payments. The presentation had to tell faculty and industry judges where a team should send people, and where payment performance was weak enough to investigate. I led our four-person team, contributed SQL, reviewed the Tableau work, and gave the presentation. We placed second. The charts are the team’s.",
    sections: [
      {
        heading: "Counts and rates",
        paragraphs: [
          "The village chart counts overdue clients. I would use it to assign follow-up staff, because it shows where the people are. The zone chart shows payment success rate. I would use it to choose a region for further investigation, because a lower rate is a different problem from a long list of clients.",
        ],
      },
      {
        heading: "My contribution",
        paragraphs: [
          "I led the team, wrote part of the SQL, reviewed the analysis across our workstreams, and turned it into the recommendations we presented. The Tableau views are work the team produced together. My part of the presentation was making clear which chart supported which decision.",
        ],
      },
    ],
    role: "Team lead on a four-person Santa Clara University competition team. Second place, 2025.",
    technical: "SQL and PostgreSQL for the analysis, and Tableau for the charts we presented.",
    findings: [
      {
        id: "villages",
        title: "Overdue clients by village",
        chart: "villages",
        caption: "Villages with the most overdue clients are the first places to allocate follow-up staff.",
        detail:
          "The length of each bar is a count of overdue clients, not a late-payment rate. A smaller village can have a higher rate and still look quiet here.",
      },
      {
        id: "zones",
        title: "Payment success rate by zone",
        chart: "zone",
        caption:
          "This chart shows the payment success rate for each zone. Alta Guajira’s 72.25% sits about 9 points below Sierra Nevada’s 81.03%. That lower rate is a reason to investigate the zone further. It answers a different question from the village chart, which ranks places by how many clients are late.",
      },
      {
        id: "activation",
        title: "Active and inactive clients",
        chart: "activation",
        caption:
          "This chart splits the full client set into active and inactive. About 39% were inactive, which sizes a segment to review. It is not a village count and it is not a zone success rate.",
      },
    ],
  },
  {
    id: "admin-portal",
    index: "03",
    title: "Samvid Admin Portal",
    type: "Internal platform · Samvid",
    companyUrl: samvidUrl,
    summary:
      "I built and deployed Samvid’s internal monitoring portal. When a service slowed down, our team could compare its response time with its own baseline and open the logs for that interval.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "AWS", "CloudWatch"],
    emphasis: "standard",
    featured: true,
    visual: "admin",
    shortTitle: "Admin Portal",
    opening:
      "Someone on our team sees that a service has slowed down and needs a place to start. Before this portal, the dependency map, the latency, the errors, and the logs lived in separate views. I built a path that starts at the alert and opens those records for the service in question. I deployed it internally. The people who use it are on our team.",
    sections: [
      {
        heading: "The investigation path",
        paragraphs: [
          "The overview shows the service and what it depends on. From a slow service you open how long it is taking, the errors, and the logs, then check whether the alert history is the same incident. The console covers the test and production environments the team already runs.",
        ],
      },
      {
        heading: "A baseline per function",
        paragraphs: [
          "A contract extraction and a health check can both be healthy and still take very different amounts of time. I set each function’s baseline from its own recent history. Slower than usual then means slower than that function, which is the comparison that tells the team where to look.",
        ],
      },
      {
        heading: "One incident",
        paragraphs: [
          "The same outage can produce a slightly different log line on every check. I keep those checks on one incident and let the team pause a repeated notification, so the history they open is the incident itself.",
        ],
      },
    ],
    role: "I was the main developer, from the interface and the data behind it through internal deployment.",
    demoNote:
      "Illustrative diagram with synthetic service names. It shows the path from a slow service to the alert. It is not a screenshot of the internal portal.",
    technical:
      "The console is Next.js, with PostgreSQL for the records it keeps and CloudWatch for logs and latency. I deployed it internally on AWS. Redis caches repeated health and log reads. A later configurable service registry stayed on a test branch, so it is not part of the portal I describe as deployed.",
  },
  {
    id: "armanino",
    index: "04",
    title: "ESG disclosure research",
    type: "Graduate practicum · Armanino",
    summary:
      "I led the technical build for a four-person practicum that let reviewers compare automotive ESG disclosures and trace each answer to the passage it came from.",
    tags: ["Python", "Streamlit", "OpenAI", "Pinecone"],
    emphasis: "standard",
    featured: false,
    visual: "none",
    shortTitle: "ESG research",
    opening:
      "Armanino wanted reviewers to compare what automakers disclosed in sustainability reports and to open the passage behind an answer. I led technical implementation for our four-person practicum. My work was the application framework, the prompts, and the APIs that connected retrieval to the page.",
    sections: [
      {
        heading: "What we delivered",
        paragraphs: [
          "We indexed 10+ automotive ESG reports. A question retrieved passages, grouped them by source, and then drafted a comparison the reviewer could check. We evaluated that workflow on 20+ questions from the sponsor and compared retrieval-augmented answers with a baseline. I also brought conflicting disclosures, and the limits of the workflow, back to the sponsor.",
        ],
      },
    ],
    role: "Technical lead on a four-person graduate practicum, January–June 2025.",
    technical:
      "Python and Streamlit for the application, OpenAI for the model calls, and Pinecone for retrieval. This is where my hands-on Python and retrieval-augmented generation work sits. It is a different project from the pitch-deck tool below.",
  },
  {
    id: "impact-analysis",
    index: "05",
    title: "Impact Analysis Tool",
    type: "Course final project · Santa Clara University",
    repoUrl: "https://github.com/henry-xrk/ISBA2411_NLP_Final_Project",
    summary:
      "A course prototype that reads social-enterprise pitch decks, pulls out the mission and problem, and places the team’s impact scores beside the source deck.",
    tags: ["Python", "Streamlit", "OpenAI", "PostgreSQL", "pgvector"],
    emphasis: "standard",
    featured: false,
    visual: "impact",
    shortTitle: "Impact Analysis",
    opening:
      "Four of us built a local prototype that reads a social-enterprise pitch deck, pulls out the mission and problem, and puts the team’s impact scores beside the source. This is not the Armanino practicum: the input here is a pitch deck, not a corporate ESG report. I set up the repository and the document store, connected field extraction, and brought the scores into search and Q&A. Teammates led the scoring rubrics, the vector index, and parts of the interface.",
    sections: [
      {
        heading: "What you can inspect",
        paragraphs: [
          "Someone can upload decks, read the extracted mission, problem, and company description, and ask a question across the set. The scores come from the team’s own rubric prompts. They were not independently validated, so the useful check is the source deck beside the score.",
        ],
      },
    ],
    role: "One of four students. I set up the repository and core pipeline. Teammates led the rubrics, vector indexing, and parts of the interface.",
    technical:
      "Python and Streamlit. OpenAI models handle field extraction and rubric-based scoring. Semantic search uses PostgreSQL with pgvector, run locally with Docker Compose. The stack is not the Pinecone workflow from the Armanino practicum.",
    screens: [
      {
        title: "Dashboard",
        note: "Scores come from the tool’s own rubric prompts on sample decks. They were not independently validated.",
        chart: {
          src: impactDashboard,
          width: 1600,
          height: 833,
          alt: "Impact Analysis Tool dashboard with a search box and a table of three uploaded decks, each with overall, magnitude, effectiveness, and efficiency scores.",
        },
      },
      {
        title: "Extracted fields for one deck",
        chart: {
          src: impactExtraction,
          width: 1600,
          height: 974,
          alt: "Document view for one pitch deck showing its overall score and extracted company description, mission statement, and problem statement.",
        },
      },
      {
        title: "Analysis Agent",
        note: "Questions run across the indexed decks, with semantic search turned on.",
        chart: {
          src: impactAgent,
          width: 1600,
          height: 870,
          alt: "Analysis Agent screen with document and model selectors, a semantic search toggle, and quick prompt buttons for asking questions across decks.",
        },
      },
    ],
  },
]

export const recognition = [
  { title: "Second Place", event: "SCU Spring Analytics Showdown", year: "2025" },
  {
    title: "Judge",
    event: "Bay Area Data Science Competition",
    year: "2026",
    url: "https://www.linkedin.com/posts/we-just-wrapped-up-our-first-ever-av-data-ugcPost-7448433684770095104-aV1O/",
    linkLabel: "Event post",
  },
]

export const experience: Array<{
  org: string
  role: string
  when: string
  place: string
  detail: string
  url?: string
  caseId?: string
}> = [
  {
    org: "Samvid Inc.",
    role: "Business Intelligence Analyst",
    when: "July 2025–Present",
    place: "Pleasanton, California",
    detail:
      "I work directly with clients’ legal teams on contract workflows, and I deployed the internal portal our team uses to investigate service issues. I also developed student review tools and instructor course pages for the education product.",
    url: samvidUrl,
    caseId: "contract-intelligence",
  },
  {
    org: "Armanino LLP",
    role: "Applied AI Engineer, graduate practicum",
    when: "January–June 2025",
    place: "San Jose, California",
    detail:
      "Led the technical work for a four-person practicum. Reviewers could compare automotive ESG disclosures and trace an answer to its source.",
    caseId: "armanino",
  },
  {
    org: "MGM Macau",
    role: "Digital and Technology Solutions Intern",
    when: "July–August 2024",
    place: "Macao",
    detail:
      "Supported Power BI reporting and operational systems for hotel and casino teams, and handled 30+ incidents and service requests a day in a 24/7 operation. Ranked among the team’s top three performers.",
  },
  {
    org: "Shijifeiren Business Trade Co., Ltd.",
    role: "Product Manager Assistant",
    when: "May–June 2023",
    place: "Beijing, China",
    detail:
      "Analyzed QIAODAN footwear purchases, sales, and inventory for the product manager. When a shoe style was selling slowly, I first checked whether the popular sizes were in stock, then judged whether demand was weak or those sizes were missing.",
  },
]

export const education = [
  {
    school: "Santa Clara University",
    credential: "M.S. in Business Analytics",
    when: "September 2024–December 2025",
  },
  {
    school: "University of Macau",
    credential: "B.S. in Business Intelligence and Data Analytics",
    when: "August 2020–June 2024",
  },
  {
    school: "Nanyang Technological University, Singapore",
    credential: "Exchange, 3D Printing and Additive Manufacturing",
    when: "July–August 2023",
  },
]

export const about: {
  heading: string
  photo?: { src: string; width: number; height: number; alt: string }
  paragraphs: string[]
} = {
  heading: "Background",
  photo: { src: profilePhoto, width: 558, height: 620, alt: "Portrait of Rongkai Xu" },
  paragraphs: [
    "I studied business analytics at Santa Clara University and business intelligence at the University of Macau.",
  ],
}

export const contact = {
  heading: "Contact",
  lede: "I’m in the San Francisco Bay Area.",
}

export function visibleContactLinks(): Array<{ href: string; label: string }> {
  const links: Array<{ href: string; label: string }> = []
  if (contactLinks.email) links.push({ href: `mailto:${contactLinks.email}`, label: "Email" })
  if (contactLinks.resume) links.push({ href: contactLinks.resume, label: "Résumé" })
  if (contactLinks.linkedin) links.push({ href: contactLinks.linkedin, label: "LinkedIn" })
  if (contactLinks.github) links.push({ href: contactLinks.github, label: "GitHub" })
  return links
}
