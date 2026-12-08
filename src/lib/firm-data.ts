import { CATALOG_SERVICES, INDUSTRIES } from "./catalog";

export type Settings = {
  legalName: string;
  tradeName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  hours: string;
  portalUrl: string;
  bookingUrl: string;
  siteOrigin: string;
  founderNote: string;
  publishedServices: string[];
  acquisitionPublished: boolean;
};

export const DEFAULT_SETTINGS: Settings = {
  legalName: "Oberg & Co. Corp.",
  tradeName: "Oberg & Co.",
  email: "bill.oberg@obergcpa.com",
  phone: "215-657-0200",
  street: "319 Easton Rd",
  city: "Willow Grove",
  region: "PA",
  postalCode: "19090",
  hours: "",
  portalUrl: "https://www.securefirmportal.com/Account/Register/26093",
  bookingUrl: "",
  siteOrigin: "https://www.obergcpa.com",
  founderNote: "",
  publishedServices: [
    "tax-planning",
    "tax-preparation",
    "accounting-financial-reporting",
    "business-advisory",
    "bookkeeping",
    "business-consulting",
  ],
  acquisitionPublished: true,
};

export const FIRM = {
  descriptor: "Certified Public Accountants",
  tagline: "Rooted in Relationships. Built for What’s Next.",
  position: "Big-firm experience. Personal attention. Independent perspective.",
  hero: "Experience You Can Trust. Advice You Can Act On.",
};

export function phoneHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits.startsWith("+") ? digits : `+1${digits}`}` : "";
}

export function addressLines(s: Settings) {
  const locality = [s.city, [s.region, s.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  return [s.street, locality].filter(Boolean);
}

export type Service = {
  slug: string;
  title: string;
  nav: string;
  excerpt: string;
  headline: string;
  lede: string;
  problems: string[];
  who: string[];
  includes: string[];
  approach: string[];
  youProvide: string[];
  outside: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  attest?: boolean;
  group?: string;
  sections?: { title: string; text: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "tax-planning",
    title: "Tax Planning",
    nav: "Tax Planning",
    excerpt: "Thoughtful planning around timing, structure, and obligations — before the return is due.",
    headline: "Tax planning is a conversation, not a season.",
    lede: "Tax rules change, and a decision made for an operating reason can carry a tax consequence the rest of the year. Oberg & Co. approaches tax planning as an ongoing professional conversation: understand the facts, identify the questions that matter, and document what the engagement will and will not cover.",
    problems: [
      "Decisions are being made without a clear view of how they may affect the year’s tax position.",
      "Estimated payments, owner compensation, or entity choices feel reactive rather than deliberate.",
      "A growing business has outgrown an informal approach to records that support tax positions.",
    ],
    who: [
      "Owners who want a CPA involved before year-end, not only at filing time.",
      "Families with more than one source of income who want the facts organized.",
      "Professional practices weighing how the business and the owners interact.",
    ],
    includes: [
      "A fact-finding discussion of income, entity, and major expected transactions.",
      "Identification of planning questions that deserve attention during the year.",
      "Coordination with return preparation when that work is separately engaged.",
      "Written scope, so planning advice is not confused with a filed return.",
    ],
    approach: [
      "We start with the facts you can support, not with a generic checklist of ideas.",
      "We separate planning questions from compliance work and say which engagement covers which.",
      "We do not predict a refund, a savings figure, or an outcome.",
    ],
    youProvide: [
      "A plain description of income, entities, and the decisions still open.",
      "Enough prior context to see what changed — not a document dump on the public form.",
      "Answers when a planning question depends on a fact only you know.",
    ],
    outside: [
      "Preparation or filing of a return, unless that work is separately engaged.",
      "A promised savings figure, refund, or result.",
      "Representation before a tax authority.",
    ],
    faqs: [
      {
        q: "Is tax planning the same as preparing the return?",
        a: "No. Planning is a forward-looking discussion of your facts. Preparation is the work of assembling and filing a return under its own engagement. One does not automatically include the other.",
      },
      {
        q: "Will you tell me exactly what I will save?",
        a: "No. Professional planning can clarify options and obligations. It cannot guarantee a tax result.",
      },
    ],
    related: ["tax-preparation", "business-advisory"],
  },
  {
    slug: "tax-preparation",
    title: "Tax Preparation",
    nav: "Tax Preparation",
    excerpt: "Careful preparation of returns grounded in complete information and a defined scope.",
    headline: "A return is only as sound as the information behind it.",
    lede: "Preparation is a compliance engagement. It depends on records you provide, questions we ask, and a written understanding of which returns are included. Oberg & Co. does not treat a website inquiry as a request to file, and we do not accept returns, identification numbers, or source documents through the public contact form.",
    problems: [
      "Organizing a year of activity into a return someone else can stand behind.",
      "Knowing which forms apply when a business, a household, or both are involved.",
      "Replacing a last-minute scramble with a documented information request.",
    ],
    who: [
      "Individuals and families who want a CPA to prepare agreed returns.",
      "Owners who need business and personal filings coordinated, when both are in scope.",
      "Clients changing firms who need a clean start, not an assumption that last year’s file transferred.",
    ],
    includes: [
      "An engagement letter naming the returns and the year.",
      "An information request, and follow-up where items are missing.",
      "Preparation based on the information provided, with questions where something does not tie.",
      "Delivery of the completed return for review before filing, as the engagement specifies.",
    ],
    approach: [
      "We confirm we are the right fit before we ask for source documents.",
      "We tell you how to send confidential records. Email to a general inbox is not that method.",
      "Positions are based on the facts provided. We do not invent numbers to complete a form.",
    ],
    youProvide: [
      "The information the engagement asks for, sent through the channel it names.",
      "Follow-up when something does not tie.",
      "Review of the draft, and written authorization before anything is filed.",
    ],
    outside: [
      "Tax planning, unless a separate engagement covers it.",
      "Bookkeeping reconstruction, payroll, or notices, unless the letter says so.",
      "A return assembled from documents attached to the public website form.",
    ],
    faqs: [
      {
        q: "Can I attach my return to the contact form?",
        a: "No. Please do not send Social Security numbers, bank details, or tax documents through the public form. We will explain a proper channel once an engagement is accepted.",
      },
      {
        q: "Do you represent clients before the IRS?",
        a: "Representation is a separate matter. This website does not offer tax controversy or representation services. If that work is requested, it is discussed on its own and accepted only if the firm agrees in writing.",
      },
    ],
    related: ["tax-planning", "bookkeeping"],
  },
  {
    slug: "accounting-financial-reporting",
    title: "Accounting & Financial Reporting",
    nav: "Financial Reporting",
    excerpt: "Financial information that is organized well enough to support oversight and decisions.",
    headline: "Clear reporting starts with records that can be trusted.",
    lede: "Owners make better decisions when the numbers are timely, consistent, and explained. Oberg & Co. helps clients think about the accounting information they rely on: what it is meant to show, where it is weak, and what a reporting engagement should include.",
    problems: [
      "Monthly results arrive too late, or no one is sure which version is current.",
      "The balance sheet has not been reconciled to the bank or to what the owner knows is true.",
      "A lender, a buyer, or a partner has asked for information the books cannot yet support.",
    ],
    who: [
      "Owners who review results themselves and want them to mean something.",
      "Businesses preparing for a bank conversation or an internal review.",
      "Teams that have bookkeeping in place and need a more disciplined close.",
    ],
    includes: [
      "Discussion of the reports you actually use and the ones you are missing.",
      "Attention to close routines, reconciliations, and account consistency.",
      "A defined deliverable — review of information, assistance with reporting, or advice — not an open-ended promise.",
      "Clear separation between management reporting and any attest report, which this page does not offer.",
    ],
    approach: [
      "We look at the process, not only the last statement.",
      "We say when the records are not ready for the question being asked.",
      "We do not present compiled, reviewed, or audited financial statements unless a separate, authorized engagement says so.",
    ],
    youProvide: [
      "Access to the records and reports the engagement names.",
      "A description of who reads the package and what they think it is.",
      "Time for the accounts that are unreconciled to be identified honestly.",
    ],
    outside: [
      "An audit, review, compilation, or other attest report.",
      "A lender package the records cannot support.",
      "Payroll, bill pay, or tax filing, unless separately engaged.",
    ],
    faqs: [
      {
        q: "Is this an audit of my financial statements?",
        a: "No. Accounting and reporting assistance is not an audit, review, or other attest service. Those engagements have their own standards and are not offered on this page.",
      },
    ],
    related: ["bookkeeping", "business-advisory"],
  },
  {
    slug: "business-advisory",
    title: "Business Advisory",
    nav: "Business Advisory",
    excerpt: "A practical sounding board for financial decisions, grounded in accounting experience.",
    headline: "Advice is useful when it starts from how the business actually works.",
    lede: "Advisory work at Oberg & Co. is a professional conversation about performance, cash, and decisions — not a slogan about growth. Bill Oberg’s background is in complex accounting and audit leadership. The practice brings that discipline to owners who want direct access to an experienced CPA.",
    problems: [
      "A decision about hiring, pricing, or a new location is being made on incomplete numbers.",
      "Cash feels tighter than the income statement suggests, and the reason is unclear.",
      "The owner is the only person who understands the finances, and that is becoming a risk.",
    ],
    who: [
      "Owners who want a CPA they can call, not a rotation of unfamiliar staff.",
      "Established businesses facing a specific question, not a standing retainer by default.",
      "Professional firms that need financial oversight discussed in plain language.",
    ],
    includes: [
      "A scoped discussion of the decision or the performance question.",
      "Review of the information that exists, and a list of what is missing.",
      "Observations and questions for management — not a guarantee of a business result.",
      "A recommendation on whether a separate compliance or reporting engagement is needed.",
    ],
    approach: [
      "We decline work that sits outside what the firm is prepared to perform.",
      "We keep advice tied to the facts of the engagement, not to a template.",
      "We do not take a success fee or promise an outcome.",
    ],
    youProvide: [
      "The decision or the performance question, stated specifically.",
      "The reports you already use, and access to what sits behind them.",
      "The people who will actually make the decision.",
    ],
    outside: [
      "Authority to run the business, or a fee tied to a result.",
      "Investment management, legal advice, or a valuation opinion.",
      "A standing retainer, unless one is written and accepted.",
    ],
    faqs: [
      {
        q: "Do you replace my management team?",
        a: "No. Advisory work supports the people who run the business. Decisions remain theirs.",
      },
    ],
    related: ["accounting-financial-reporting", "business-consulting"],
  },
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    nav: "Audit & Assurance",
    excerpt: "Audits, reviews, and compilations for businesses that need a CPA’s report. Accepted only under a written attest engagement.",
    headline: "Audits, reviews, and compilations.",
    lede: "The Willow Grove practice prepares audited, reviewed, and compiled financial statements when a client needs a report someone else will rely on. The level of service depends on who will read the statements and how much assurance they need. An individual biography is not the engagement. Each report is accepted separately, in writing, and only when the firm is authorized and independent for that work.",
    problems: [
      "A company needs to understand what an audit requires before it asks anyone to perform one.",
      "Management wants a candid view of whether its records could support an assurance engagement.",
      "A board or owner is comparing the difference between internal reporting and an external attest report.",
    ],
    who: [
      "Organizations exploring whether an audit, review, or other assurance service is even the right request.",
      "Clients who want to speak with a CPA who has led complex audit work, before any engagement is proposed.",
    ],
    includes: [
      "A conversation about whether a compilation, a review, or an audit is the report you actually need.",
      "Compiled financial statements when the engagement is to present management’s information without assurance.",
      "Reviewed or audited statements when the letter calls for that level of work, performed under the applicable standards.",
    ],
    approach: [
      "Pennsylvania regulates firms that perform attest work. Acceptance of a report is not automatic.",
      "No peer-review result and no firm license number are printed here, because they were not supplied for publication.",
      "A prior firm’s report, or a prior employer’s audit, is not continued by this page.",
    ],
    youProvide: [
      "Who would use a report, and what question they are trying to answer.",
      "An honest description of the state of the records.",
    ],
    outside: [
      "Any attest report, until the firm confirms it is authorized and accepts the work.",
      "Reliance on prior employment at another firm as if it were a current engagement.",
    ],
    faqs: [
      {
        q: "Can you audit my company because Bill was a KPMG partner?",
        a: "Not by biography. Prior experience does not transfer another firm’s engagements. Oberg & Co. accepts an audit, review, or compilation only in a separate engagement, when the firm is authorized and independent for that client.",
      },
    ],
    related: ["accounting-financial-reporting", "business-consulting"],
    attest: true,
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping & Accounting Support",
    nav: "Bookkeeping",
    excerpt: "Ongoing recordkeeping, reconciliations, and support — when that work is expressly engaged.",
    headline: "Good books are a habit, not a rescue at year-end.",
    lede: "Bookkeeping is the routine that makes later reporting and tax work possible. When Oberg & Co. accepts accounting support, the engagement names the accounts, the cadence, and the deliverables. It does not silently include payroll tax filings, bill pay, or a year-end return.",
    problems: [
      "Transactions sit uncategorized until someone needs a number.",
      "Bank accounts are not reconciled, so the cash balance is a guess.",
      "A tax preparer is being asked to reconstruct a year from a shoebox of statements.",
    ],
    who: [
      "Owners who want a consistent close and are willing to share source documents on a schedule.",
      "Businesses that have outgrown a purely personal spreadsheet.",
      "Clients who already have a bookkeeper and want a CPA’s oversight of the process, scoped separately.",
    ],
    includes: [
      "Recording agreed transactions from records you provide.",
      "Bank and credit-card reconciliations on the cadence in the engagement.",
      "Routine reports so you can see what was posted.",
      "A handoff list when information is missing — we do not invent entries.",
    ],
    approach: [
      "We define what “monthly” means: which day, which accounts, which reports.",
      "Payroll, sales tax, and bill payment are not assumed. They are included only if the letter says so.",
      "Support stops when the engagement ends. It does not roll on silently.",
    ],
    youProvide: [
      "Source documents on the schedule the engagement sets.",
      "Access to the accounting file and the accounts in scope.",
      "A prompt answer when an item cannot be posted from the papers alone.",
    ],
    outside: [
      "Payroll, sales tax, and bill payment, unless the letter names them.",
      "The annual tax return.",
      "Entries invented to make a month look finished.",
    ],
    faqs: [
      {
        q: "Do you do payroll?",
        a: "Payroll is a separate engagement. It is not included in bookkeeping unless the letter says so.",
      },
    ],
    related: ["accounting-financial-reporting", "tax-preparation"],
  },
  {
    slug: "business-consulting",
    title: "Business & Financial Consulting",
    nav: "Consulting",
    excerpt: "Focused financial analysis when a specific business question needs an experienced CPA.",
    headline: "Some questions deserve a defined project, not a standing subscription.",
    lede: "Consulting engagements are built around a question: a pricing concern, a cash shortfall, a partnership discussion, the financial side of a change in the business. Oberg & Co. scopes the analysis, the information required, and the form of the response. The work product is professional analysis, not a promise that the business will improve.",
    problems: [
      "Leadership disagrees about what the numbers are saying.",
      "A transaction or a new initiative needs a financial frame before it proceeds.",
      "Historical results are available, but no one has time to interpret them.",
    ],
    who: [
      "Owners and management teams with a defined question and access to the underlying records.",
      "Professional practices considering how the economics of the firm are changing.",
      "Businesses that want an independent view, separate from the people who keep the daily books.",
    ],
    includes: [
      "A written question and a written scope.",
      "Analysis of the information provided, with the limitations stated.",
      "A discussion of what the analysis does and does not support.",
      "Suggestions for recordkeeping or reporting if the data was not sufficient.",
    ],
    approach: [
      "We would rather narrow the question than deliver a vague report.",
      "We identify assumptions. We do not hide them.",
      "Consulting is not investment advice, legal advice, or an audit opinion.",
    ],
    youProvide: [
      "The question in writing, and the period it covers.",
      "The records the analysis depends on, with their limitations.",
      "The assumptions you want tested, rather than left implicit.",
    ],
    outside: [
      "A valuation, a fairness opinion, or legal advice.",
      "Investment advice or an audit opinion.",
      "A recommendation that outruns the information provided.",
    ],
    faqs: [
      {
        q: "Will you tell us whether to buy or sell a business?",
        a: "We can frame the financial information around a decision you are considering. A valuation, if one is appropriate, is a separate engagement. We do not give legal advice or a fairness opinion on this page.",
      },
    ],
    related: ["business-advisory", "accounting-financial-reporting"],
  },
  ...CATALOG_SERVICES,
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug) ?? null;
}

export type Audience = {
  slug: string;
  title: string;
  summary: string;
  headline: string;
  paragraphs: string[];
  matters: string[];
  kind?: "industry";
};

export const AUDIENCES: Audience[] = [
  {
    slug: "business-owners",
    title: "Business Owners",
    summary: "Accounting, reporting, tax obligations, and decisions that sit with the owner.",
    headline: "The owner is often the person who has to live with the number.",
    paragraphs: [
      "Many of the questions that reach a CPA firm start with an owner: Is this result real? What do I owe? Can I take that distribution? What will the bank ask for next?",
      "Oberg & Co. is built for those conversations. You work with an experienced CPA, not a queue. The scope of any work — a return, a reporting rhythm, a specific analysis — is written down before it begins.",
    ],
    matters: [
      "Understanding results well enough to make the next decision.",
      "Keeping business and personal obligations from blurring together.",
      "Preparing information a lender or a partner may ask to see.",
    ],
  },
  {
    slug: "entrepreneurs",
    title: "Entrepreneurs & Startups",
    summary: "Financial organization and a sound accounting foundation while the business is still taking shape.",
    headline: "Early habits are cheaper than a reconstruction later.",
    paragraphs: [
      "A new company does not need a thick manual. It does need a way to know what cash came in, what was spent, and which records will matter when a return is due.",
      "We talk with founders about entity questions, books that can be trusted, and the difference between a planning conversation and a compliance engagement. We do not present ourselves as a startup studio, and we do not take equity for services.",
    ],
    matters: [
      "Setting up records that a later close can rely on.",
      "Separating the founder’s money from the company’s.",
      "Knowing which professional is responsible for which filing.",
    ],
  },
  {
    slug: "professional-firms",
    title: "Professional Service Firms",
    summary: "Financial oversight for practices whose product is the work of their people.",
    headline: "A professional firm’s economics are easy to feel and harder to see.",
    paragraphs: [
      "Practices often know who is busy and who is not, and still struggle to connect that to cash, partner draws, and the tax position of the owners.",
      "Oberg & Co. works with professional firms that want reporting and tax questions handled with the same care they give their own clients. Industry specialties are not claimed beyond the experience described in Bill Oberg’s biography.",
    ],
    matters: [
      "Owner compensation and the relationship between the firm and its principals.",
      "Reporting that partners can read without a translation.",
      "A compliance calendar that is not stored in one person’s inbox.",
    ],
  },
  {
    slug: "established-businesses",
    title: "Established Businesses",
    summary: "Reporting, process, and compliance for companies that have already found their footing.",
    headline: "Established does not mean the accounting should stay informal.",
    paragraphs: [
      "Companies that have operated for years sometimes still close the books the way they did when the staff was smaller. The questions get larger anyway: financing, a key hire, a partner entering or leaving, a year that does not look like the last one.",
      "We help management see whether the reporting process still fits, and we take on defined engagements where it does not. We do not assume that a long operating history means the records are ready for an outside user.",
    ],
    matters: [
      "A close that produces one set of numbers.",
      "Tax and reporting work that talk to each other.",
      "An independent view when the internal team is stretched.",
    ],
  },
  {
    slug: "individuals-families",
    title: "Individuals & Families",
    summary: "Personal tax preparation and planning, handled with discretion.",
    headline: "A household’s tax life is still a professional engagement.",
    paragraphs: [
      "Individuals come to the firm with a return to prepare, a year that changed, or a question about what to do before the year is over. The tone is personal. The standard is the same one we use with a business: complete information, a defined scope, and no relationship until an engagement is accepted.",
      "We do not offer investment management, legal advice, or a family-office platform. Personal financial questions that are really tax or reporting questions are welcome. Others are referred onward when that is the honest answer.",
    ],
    matters: [
      "Preparation of agreed individual returns.",
      "Planning conversations when income or family circumstances change.",
      "Coordination with a closely held business when both are in scope.",
    ],
  },
  ...INDUSTRIES.map((industry) => ({ ...industry, kind: "industry" as const })),
];

export function getAudience(slug: string) {
  return AUDIENCES.find((a) => a.slug === slug) ?? null;
}

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
};

export const ARTICLE_CATEGORIES = [
  "Tax Planning",
  "Tax Compliance",
  "Business Accounting",
  "Financial Reporting",
  "Business Advisory",
  "Small Business Guidance",
];

export const ARTICLES: Article[] = [
  {
    slug: "why-tax-planning-should-happen-throughout-the-year",
    title: "Why Tax Planning Should Happen Throughout the Year",
    category: "Tax Planning",
    date: "2026-12-01",
    excerpt: "A return records a year that has already happened. Many of the choices that shaped it were made earlier.",
    paragraphs: [
      "Tax compliance has a calendar. Planning has a different one. By the time a return is assembled, many of the facts — a bonus, a distribution, a purchase, a hire — are already fixed. The useful conversations often happen when a decision is still a decision.",
      "That does not mean a business needs a monthly tax theory. It means someone who understands the owner’s facts should hear about the events that usually matter: a change in profit, a new entity, equipment, a partner coming or going, a household change that will show up on a personal return. None of those is automatically a planning opportunity. Each is a reason to ask whether the current approach still fits.",
      "Owners sometimes treat planning as a hunt for a technique. A more durable approach is plainer. Keep records that can support the positions you expect to take. Know which estimated payments are based on last year and which are based on this year. Separate a question about the business from a question about the shareholder. Write down what your preparer is and is not responsible for.",
      "There is a discipline to what planning is not. It is not a projection of a refund. It is not a promise that a deduction will be allowed. It is not a substitute for reading the engagement that says who is preparing which return. General articles, including this one, are not advice for any person’s facts.",
      "A practical rhythm for many closely held businesses is three touches in a year: a conversation when the year is still young enough to change, a check when results are no longer a guess, and a clean information handoff when it is time to prepare the return. The middle one is the one most often skipped, and it is where surprises usually announce themselves.",
      "If you are evaluating whether Oberg & Co. should be part of that rhythm, start with a consultation. Tell us what changed. We will tell you whether it sounds like a planning conversation, a compliance engagement, or something the firm does not do.",
    ],
  },
  {
    slug: "importance-of-accurate-financial-reporting",
    title: "Understanding the Importance of Accurate Financial Reporting",
    category: "Financial Reporting",
    date: "2026-12-01",
    excerpt: "A report is useful when someone can tell what it includes, what it leaves out, and whether the balances were tied out.",
    paragraphs: [
      "Financial reporting is often described as a product: a profit and loss, a balance sheet, a package for the bank. The product is only as good as the close behind it. If cash has not been reconciled, if two people are posting to the same account with different intentions, or if last month’s adjusting entries were never made, the report is a draft wearing a final label.",
      "Accuracy here does not mean precision to the dollar for its own sake. It means the statement does the job its reader thinks it does. An owner reading cash needs the operating account to match the bank. A lender reading receivables needs to know whether old invoices are still in the number. A partner reading profit needs to know whether owner expenses were kept out of it.",
      "A useful reporting habit is short. Decide what “closed” means. Reconcile the accounts that move. Review a short list of balances that historically go stale. Date the package so nobody forwards an earlier version by accident. When something is estimated, say so on the face of the discussion, not in a memory.",
      "There is a difference between management reporting and a report issued under attestation standards. Internal statements can be enormously useful and still not be an audit, a review, or a compilation. Readers outside the company — banks, buyers, sureties — may need something the internal package is not. Confusing the two creates problems that take longer to unwind than the close itself.",
      "If the books are behind, the honest first step is not a more elaborate dashboard. It is a list of what is unreconciled and a plan to bring a defined set of accounts current. Oberg & Co. can talk through that plan. An engagement, if one follows, will say exactly which reports are included.",
    ],
  },
  {
    slug: "accounting-considerations-for-growing-businesses",
    title: "Common Accounting Considerations for Growing Businesses",
    category: "Business Accounting",
    date: "2026-12-01",
    excerpt: "Growth adds transactions, people, and obligations. The accounting has to keep the same pace on purpose.",
    paragraphs: [
      "Growth feels like more revenue. In the accounting records it is also more vendors, more payroll facts, more sales-tax questions, and more ways for a deposit to be recorded twice. The companies that stay intelligible are usually the ones that add a control at the same time they add a person.",
      "A few considerations show up repeatedly. Cash and profit diverge, because growth consumes inventory, receivables, or equipment before it shows up as comfort in the bank. The owner’s personal card becomes a second set of books. Job or project profitability is discussed constantly and tracked nowhere. The first outside financing asks for a history the software cannot produce without reconstruction.",
      "None of that requires a large finance department. It requires a chart of accounts someone can explain, a rule for what the owner may pay personally, and a monthly moment when the bank is agreed to the ledger. It also requires clarity about who files what. A bookkeeper, a payroll service, and a CPA can all be “doing the accounting” and still leave a return, a notice, or a reconciliation with no owner.",
      "Entity structure is often revisited at this stage. That conversation has legal, tax, and administrative parts. A CPA can speak to the accounting and tax questions that are inside an engagement. The legal form of the company is a question for counsel. Treating a brief website article as the reason to convert an entity is a mistake.",
      "If growth has made the old process feel improvised, bring the specific friction to a consultation: late closes, unclear cash, or a report no one trusts. We would rather scope a repair than offer a general transformation.",
    ],
  },
  {
    slug: "preparing-for-year-end-financial-reporting",
    title: "Preparing Your Business for Year-End Financial Reporting",
    category: "Financial Reporting",
    date: "2026-12-01",
    excerpt: "Year-end is easier when it is a checklist of open items, not a reconstruction of twelve months.",
    paragraphs: [
      "Year-end reporting goes badly for a predictable reason: the items that needed a document in March are still open in January. A calmer close is mostly a matter of collecting those items while people still remember them.",
      "Start with the accounts that affect more than one report. Reconcile cash through the last day of the year. List receivables that are old enough to question, and decide — with support — whether they are still collectible. Match loans to statements, including the split between principal and interest if the business has been posting only the payment. Tie payroll reports to the ledger so wages and the liabilities agree.",
      "Inventory and work in progress deserve their own pass if they are material. A count that happens weeks later, without a bridge, is a guess. Fixed assets need a look at what was bought, what was disposed of, and whether items below the company’s capitalization practice were recorded as assets anyway.",
      "Then look at the equity and the related parties. Owner draws, expenses paid on personal cards, and amounts due to or from a related company are where year-end packages quietly become unreliable. They are also where a tax return later has to take a position. Leaving them unlabeled forces the preparer to guess, which is not a position.",
      "This article does not list filing deadlines or tax rates. Those change, and a general page should not be where you look them up. Use the year-end list as a way to see whether your records are ready for whatever engagement you actually sign — management reporting, a tax return, or something an outside user has requested. If you want help sorting the list, that is a reasonable subject for a first conversation.",
    ],
  },
  {
    slug: "evaluating-your-accounting-relationship",
    title: "What to Consider When Evaluating Your Accounting Relationship",
    category: "Business Advisory",
    date: "2026-12-01",
    excerpt: "Changing firms, or staying, should be a decision about scope, access, and fit — not a mood.",
    paragraphs: [
      "People look for a new CPA for ordinary reasons. A business got more complicated. Responses slowed. The person they trusted retired or sold the practice. Fees were never explained. Or the work was fine, and they simply want to know whether it is still the right shape.",
      "A useful evaluation asks a few concrete questions. Who actually does the work, and who is accountable for it? What is in the engagement, and what have you been assuming was included? How do confidential documents move? When something is late or missing, do you hear about it before a notice does? Do you understand the fee, including what creates additional work?",
      "Fit matters as much as résumé. A firm can be capable and still be the wrong size for the way you want to communicate. The reverse is also true: personal attention does not replace the experience a particular question requires. Ask how the firm will handle a matter it should not accept. The answer should be specific, not flattering.",
      "If you are leaving another firm, ask what transfers and what does not. A sale of a practice, a new engagement letter, or a change of preparer does not automatically move every file, every employee relationship, or every open notice. You should know where last year’s workpapers live and who is responsible for the returns still in process.",
      "Oberg & Co. was established following the December 1, 2026 acquisition of Narcisi & Company, P.C. Clients of that firm, and clients of any other firm, are invited to a direct conversation. Nothing on this website creates a relationship or continues a prior one. If you want to talk about fit, use the consultation form. Leave the source documents off it.",
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug) ?? null;
}

export const APPROACH = [
  {
    title: "Initial conversation",
    text: "We learn about you, the business or household, and what prompted the call. This is a discussion, not an acceptance of work.",
  },
  {
    title: "Understanding the engagement",
    text: "We identify the accounting or tax questions and whether they sit inside services the firm is prepared to perform.",
  },
  {
    title: "Engagement proposal",
    text: "We define scope, responsibilities, deliverables, timing, fees, and what is excluded. Nothing begins on a handshake with a website.",
  },
  {
    title: "Onboarding",
    text: "We agree how we will communicate, which documents are needed, and the secure way those documents should move.",
  },
  {
    title: "Professional service",
    text: "We do the work that was agreed and raise matters that belong in that engagement. New matters are scoped separately.",
  },
  {
    title: "Ongoing relationship",
    text: "Where it makes sense, we stay in touch. Continuing work is its own engagement, not an automatic renewal.",
  },
];

export const DIFFERENTIATORS = [
  {
    title: "Extensive experience",
    text: "Twenty-five years in public accounting, including leadership of complex audit engagements and large professional teams at KPMG.",
  },
  {
    title: "Direct access",
    text: "Clients work with the firm. An introduction is not the last time the practice is involved.",
  },
  {
    title: "Thoughtful perspective",
    text: "Financial questions are approached with care and professional judgment. Experience is not offered as a guarantee of a result.",
  },
  {
    title: "Relationship-driven service",
    text: "The work starts with an understanding of your facts. Scope is written down. The relationship is only as broad as the engagements you actually accept.",
  },
];

export const VALUES = [
  { title: "Integrity", text: "Say what the work is, and do that work." },
  { title: "Precision", text: "Care about the detail that changes the meaning of a number." },
  { title: "Partnership", text: "Stay accessible to the clients who have engaged the firm." },
  { title: "Clarity", text: "Prefer a plain explanation to a performance of expertise." },
  { title: "Progress", text: "Improve the information people use, without pretending every client needs the same system." },
];


export const PRACTICE_FACTS = [
  { title: "Certified public accountants" },
  { title: "Pennsylvania firm" },
  { title: "Written engagements" },
  { title: "Willow Grove" },
];

export const START_PATHS = [
  {
    title: "A new question",
    text: "Describe the work in a few sentences. Leave returns and identification numbers off the form.",
    to: "/contact",
    hash: "consult",
  },
  {
    title: "Changing accountants",
    text: "A prior firm’s file does not move itself. See what a new engagement continues, and what it does not.",
    to: "/our-approach",
    hash: "changing-firms",
  },
  {
    title: "Already a client",
    text: "Documents belong in the firm’s portal once you have access — not on this public website.",
    to: "/clients",
  },
] as const;

export const STARTING_QUESTIONS = [
  {
    slug: "tax-preparation",
    label: "A return needs preparing",
    text: "Which returns, which year, and whether the records are ready to support them.",
  },
  {
    slug: "tax-planning",
    label: "A decision is still open",
    text: "Talk through the facts before they are locked into a filed return.",
  },
  {
    slug: "bookkeeping",
    label: "The books are behind",
    text: "A defined catch-up or a monthly close, not a reconstruction no one scoped.",
  },
  {
    slug: "business-advisory",
    label: "Cash and profit do not agree",
    text: "A scoped look at what the numbers are saying, and what they cannot say yet.",
  },
] as const;

export const AFTER_INQUIRY = [
  {
    title: "The firm reads it",
    text: "Inquiries come to the practice, not a call center. Do not include Social Security numbers, employer identification numbers, or tax documents.",
  },
  {
    title: "A reply is only a conversation",
    text: "If the note describes something the firm can discuss, we follow up. The form does not reserve a time and does not create a client relationship. A specific response time is not promised here.",
  },
  {
    title: "Work starts in writing",
    text: "If there is a fit, you receive an engagement naming the work, the period, the fee arrangement, and what is outside the scope. Nothing is filed until that letter is accepted and, for a return, until you authorize filing.",
  },
];

export const RESPONSIBILITIES = {
  yours: [
    "Describe the entities, the years, and the question accurately.",
    "Send records only through the channel the engagement names.",
    "Review drafts, and authorize filing when the work is a return.",
    "Say when the facts change.",
  ],
  ours: [
    "Tell you whether the firm can accept the work.",
    "Put scope, timing, fees, and exclusions in writing before work begins.",
    "Ask when information is missing, rather than fill the gap.",
    "Keep a new matter out of an old engagement until it is agreed.",
  ],
};

export const SEPARATE_ENGAGEMENTS = [
  "Payroll and payroll-tax filings",
  "Sales-tax filings",
  "Representation before the IRS or a state authority",
  "Audits, reviews, compilations, and other attest reports",
  "Valuations, legal advice, and investment advice",
];

export const FIT = {
  suited: [
    "You want the firm involved in the work, not a name that disappears after the introduction.",
    "You will agree scope and fees in writing before confidential documents move.",
    "You can provide records that support the question, once a proper channel is open.",
    "You would rather hear a decline than an acceptance the firm should not make.",
  ],
  notSuited: [
    "You want a retail tax counter that prepares a return from a walk-in visit.",
    "You want a promised refund, or a fee calculated as a percentage of tax reduced.",
    "You need an audit or other attest report. That service is not offered on this site.",
    "You want investment management, legal counsel, or a valuation opinion.",
    "You expect the public contact form to accept returns or identification numbers.",
  ],
};

export const CHANGING_FIRMS = [
  "People change accountants for ordinary reasons. The business got more complicated, responses slowed, a practice was sold, or they want a different kind of access. Looking is reasonable. A website does not complete the change.",
  "Tell us what is still open — a return in process, a notice, a monthly close — and what is simply history. Keep copies of returns you filed. Workpapers prepared by a prior firm are often that firm’s property; we will not pretend they arrived with you.",
  "We do not contact a prior accountant without your written authorization. Nothing is accepted, and nothing is filed, until a new engagement is signed. If you were a client of Narcisi & Company, P.C., the December 1, 2026 acquisition did not by itself transfer every file, employee, or open item.",
];

export const CLIENT_EXCHANGE = {
  doThis: [
    "Use the client portal after the firm has given you access to it.",
    "Call the office if you are not sure which channel is current.",
    "Say if you were with Narcisi & Company, so we can check what continues under a current engagement.",
  ],
  avoid: [
    "Do not email Social Security numbers, bank details, or returns to a general inbox.",
    "Do not put source documents on the public contact form.",
    "Do not assume a prior firm’s portal login works on this website.",
  ],
};

export const FAQS: { q: string; a: string; topic: string }[] = [
  {
    topic: "The firm",
    q: "What types of clients does Oberg & Co. serve?",
    a: "The practice is built for business owners, established companies, professional firms, entrepreneurs who need an accounting foundation, and individuals and families with personal tax needs. Special industry claims are not made beyond the experience described in Bill Oberg’s biography. A conversation is how we decide whether there is a fit.",
  },
  {
    topic: "Services",
    q: "What services does the firm provide?",
    a: "The services page lists the firm’s individual, business, tax, accounting, assurance, payroll, and QuickBooks work. Each item is provided only under a written engagement. An attest report is accepted only when the firm is authorized and independent for that client.",
  },
  {
    topic: "Starting",
    q: "How do I schedule an initial consultation?",
    a: "Use Schedule a Consultation. If a booking link has been connected, it will open. Otherwise the contact form is the way to request a conversation. Submitting the form does not create an accountant-client relationship and does not reserve a time.",
  },
  {
    topic: "Starting",
    q: "What should I prepare before meeting with the firm?",
    a: "A short description of the question, the entity or household involved, and any deadline you already know about. Please do not bring Social Security numbers, full tax returns, or bank details to the first website form. If we need documents, we will ask for them through an appropriate channel after we have agreed there is a reason to proceed.",
  },
  {
    topic: "Services",
    q: "Does the firm provide ongoing accounting services?",
    a: "It can, when a bookkeeping, reporting, or advisory engagement is accepted in writing. Ongoing work is not included merely because you had a consultation or because you were a client of a predecessor firm.",
  },
  {
    topic: "Services",
    q: "Does the firm provide tax preparation?",
    a: "Tax preparation is a practice area the firm is prepared to discuss and, where there is a fit, to perform under an engagement letter naming the returns. The website is not a filing. Representation before a tax authority is not offered here.",
  },
  {
    topic: "Fees",
    q: "How are professional fees determined?",
    a: "Fees depend on the scope, the condition of the records, and the time the work reasonably requires. They are discussed in the engagement proposal. This website does not publish a rate card or a fixed price, because those would imply a scope that has not been agreed.",
  },
  {
    topic: "Working together",
    q: "Can I work with the firm remotely?",
    a: "Yes. The office is in Willow Grove, Pennsylvania, and many conversations and document exchanges can happen remotely. Remote work does not change the need for a written engagement or for a secure way to send confidential records.",
  },
  {
    topic: "Working together",
    q: "How are confidential documents exchanged?",
    a: "Through the firm’s designated client portal once that portal is connected, or through another method the firm specifies in writing. Do not email tax returns, identification, or bank information to a general address, and do not upload them to the public contact form.",
  },
  {
    topic: "Starting",
    q: "What happens after I engage the firm?",
    a: "Onboarding covers communication, the document list, and timing. The firm then performs the agreed work and raises matters that belong in that scope. Additional services are proposed separately rather than absorbed quietly.",
  },
  {
    topic: "Clients",
    q: "Can existing clients access their documents online?",
    a: "When a client-portal address has been entered in the firm desk, the Existing Clients page links to it. Until that address is confirmed, there is no login on this website and no documents are stored here. Call or email the office and we will tell you the current method.",
  },
  {
    topic: "The firm",
    q: "How can I contact the firm?",
    a: "By telephone at 215-657-0200, by email at bill.oberg@obergcpa.com, or by the contact form. The office address on our stationery is 319 Easton Rd, Willow Grove, PA 19090. Please keep confidential tax records off the public form.",
  },
  {
    topic: "The firm",
    q: "Who is the firm not a fit for?",
    a: "People who want a walk-in tax counter, a promised refund, a contingency fee based on tax savings, an audit report, or investment, legal, or valuation advice. The public form is also the wrong place for anyone who needs to send a return today. Fit is confirmed in conversation, and the firm declines work it should not accept.",
  },
  {
    topic: "Starting",
    q: "I am thinking about leaving my current accountant. What actually transfers?",
    a: "Your new relationship does not start until Oberg & Co. accepts it in writing. Bring a list of what is unfinished. Keep copies of returns you filed. A prior firm’s workpapers often stay with that firm. We will not call them unless you authorize it. Clients of Narcisi & Company, P.C. should not assume every file moved on December 1, 2026.",
  },
  {
    topic: "Fees",
    q: "Why doesn’t the website list prices?",
    a: "A published price would imply a scope that has not been agreed. After a conversation, a written engagement states the fee arrangement, what is included, and what would be quoted separately. The firm does not take a fee calculated as a percentage of tax saved.",
  },
  {
    topic: "Working together",
    q: "Will you file a return before I have reviewed it?",
    a: "No. When preparation is engaged, the draft comes to you for review. Filing waits on the authorization the engagement requires. An inquiry is not that authorization.",
  },
];

export const LAUNCH_CHECKLIST: { item: string; state: string; detail: string }[] = [
  {
    item: "Registered legal name",
    state: "Needs confirmation",
    detail: "Biography and brand materials use Oberg & Co. Corp. Counsel should confirm the exact registered name, corporate designation, and any Pennsylvania business-name disclosure before this is treated as final.",
  },
  {
    item: "Trade name and lockup",
    state: "Brand asset supplied",
    detail: "Public name follows the Heritage Circle lockup: Oberg & Co., Certified Public Accountants. The earlier working spelling O’Berg is not used on the site.",
  },
  {
    item: "Pennsylvania firm license",
    state: "Not supplied",
    detail: "No firm license or registration number is printed. An individual CPA license does not, by itself, establish every firm-level authorization. Confirm with the State Board of Accountancy before any attest offer.",
  },
  {
    item: "Bill Oberg’s CPA license",
    state: "Described, number unpublished",
    detail: "The site says he is a CPA licensed in Pennsylvania. The license number was not supplied for publication and should be verified before any advertising that requires it.",
  },
  {
    item: "Office, phone, and email",
    state: "From stationery — confirm",
    detail: "319 Easton Rd, Willow Grove, PA 19090 · 215-657-0200 · bill.oberg@obergcpa.com · www.obergcpa.com. These come from the supplied letterhead and card. Confirm they are the public office details.",
  },
  {
    item: "Services actually offered",
    state: "Carried from the Willow Grove practice",
    detail: "Individual, business, tax, accounting, assurance, payroll, QuickBooks, and the industry pages from the Narcisi site are published in the new design. Each still requires a written engagement. Tax rates and due-date tables were not copied, because they go stale.",
  },
  {
    item: "Audit and assurance",
    state: "Listed, still conditioned",
    detail: "Audits, reviews, and compilations are on the services page because the predecessor firm offered them. A report is still accepted only when the firm is authorized and independent. No firm license number is printed.",
  },
  {
    item: "Client portal",
    state: "Predecessor portal linked",
    detail: "Existing clients are sent to the secure firm portal published on narcisicpa.com. Confirm the address still belongs to this practice before launch.",
  },
  {
    item: "Consultation booking",
    state: "Contact form is the fallback",
    detail: "No fake open appointments. Add a booking URL when a provider is chosen; until then every consultation button uses the contact form.",
  },
  {
    item: "Narcisi & Company transition",
    state: "Careful wording is live",
    detail: "The December 1, 2026 acquisition is stated. The copy does not say that every client, employee, or engagement transferred. Confirm this is the announcement you want.",
  },
  {
    item: "Privacy, hosting, analytics, forms",
    state: "Matches the build",
    detail: "No advertising or analytics cookies are installed. Inquiries are stored for the firm desk and are not emailed until a mail provider is connected. Legal pages are drafts for Pennsylvania counsel.",
  },
  {
    item: "Portrait and photography",
    state: "From the brand guidelines",
    detail: "Bill’s photographs are the images supplied in Concept 1. Confirm he approves them for the public site. His appearance was not altered.",
  },
];

DEFAULT_SETTINGS.publishedServices = SERVICES.map((service) => service.slug);

export const OFFICE_FAX = "215-657-8767";

