import type { Audience, Service } from "./firm-data";

export const SERVICE_GROUPS = [
  {
    id: "individuals",
    title: "For individuals",
    lede: "Personal tax, planning, and the financial administration of a household.",
  },
  {
    id: "business",
    title: "For businesses",
    lede: "Accounting, payroll, reporting, and the decisions that sit with the owner.",
  },
  {
    id: "tax",
    title: "Tax",
    lede: "Preparation, planning, and resolution. Filing still waits on a written engagement and your authorization.",
  },
  {
    id: "accounting",
    title: "Accounting and assurance",
    lede: "Books, reports, and — when the engagement calls for it — compilations, reviews, and audits.",
  },
  {
    id: "quickbooks",
    title: "QuickBooks",
    lede: "Setup, training, and repair of the file the business actually keeps.",
  },
] as const;

const GROUP_OF: Record<string, string> = {
  "tax-planning": "tax",
  "tax-preparation": "tax",
  "accounting-financial-reporting": "accounting",
  "business-advisory": "business",
  bookkeeping: "accounting",
  "business-consulting": "business",
  "audit-assurance": "accounting",
};

export function groupOf(slug: string) {
  return GROUP_OF[slug] ?? "business";
}

export const FEATURED_SERVICES = [
  "tax-preparation",
  "tax-planning",
  "bookkeeping",
  "payroll",
  "accounting-financial-reporting",
  "business-advisory",
] as const;

type Offer = {
  slug: string;
  title: string;
  nav: string;
  group: string;
  excerpt: string;
  headline: string;
  lede: string;
  problems: string[];
  includes: string[];
  outside: string[];
  related: string[];
  faq: [string, string];
  sections?: { title: string; text: string }[];
};

function offer(item: Offer): Service {
  return {
    slug: item.slug,
    title: item.title,
    nav: item.nav,
    excerpt: item.excerpt,
    headline: item.headline,
    lede: item.lede,
    group: item.group,
    problems: item.problems,
    who: [
      "Clients of the Willow Grove practice, and people coming to the firm for the first time.",
      "Anyone who will agree the scope in writing before documents move.",
    ],
    includes: item.includes,
    approach: [
      "The service is named in an engagement letter before work begins.",
      "We do not promise a refund, a savings figure, or a result.",
      "New matters stay outside the letter until they are agreed.",
    ],
    youProvide: [
      "The entities, the years, and the question, stated plainly.",
      "Records through the channel the engagement names. Not the public form.",
    ],
    outside: item.outside,
    faqs: [{ q: item.faq[0], a: item.faq[1] }],
    related: item.related,
    sections: item.sections,
  };
}

export const CATALOG_SERVICES: Service[] = [
  offer({
    slug: "personal-financial-planning",
    title: "Personal Financial Planning",
    nav: "Personal Planning",
    group: "individuals",
    excerpt: "A clear picture of cash, tax, and the decisions a household is actually facing.",
    headline: "A household plan starts with the facts, not a product.",
    lede: "Personal financial planning at the firm is a structured look at income, tax, and the obligations already on the table. It is a planning engagement. It is not a brokerage account, and it is not a promise that wealth will grow.",
    problems: [
      "Income, tax, and spending are discussed separately and never reconciled.",
      "A household is making a large decision without knowing the tax consequence.",
    ],
    includes: [
      "An inventory of the financial facts you choose to share.",
      "Attention to the tax questions those facts raise.",
      "A written scope, so planning is not confused with a filed return or an investment account.",
    ],
    outside: [
      "Custody of assets, or the sale of securities and insurance.",
      "A statement that the firm is a registered investment adviser. It is not made here.",
    ],
    related: ["retirement-planning", "tax-planning"],
    faq: [
      "Will you manage my investments?",
      "No. Planning here is tax and financial organization. Investment management stays with a properly registered adviser unless a later engagement says otherwise, and this page does not create one.",
    ],
  }),
  offer({
    slug: "retirement-planning",
    title: "Retirement Planning",
    nav: "Retirement",
    group: "individuals",
    excerpt: "The tax side of retirement contributions, distributions, and timing.",
    headline: "Retirement planning, from the tax side.",
    lede: "The firm helps clients understand how contributions, distributions, and the timing of income show up on a return. The engagement is about those rules and your facts. It is not a forecast of investment performance.",
    problems: [
      "A distribution is coming, and nobody has looked at the tax year it will land in.",
      "Owner retirement and the company’s cash are being treated as the same decision.",
    ],
    includes: [
      "A review of the retirement question you actually have.",
      "Coordination with return preparation when that work is separately engaged.",
      "A plain statement of what the analysis does not cover.",
    ],
    outside: ["Investment-product selection.", "A projection of portfolio results."],
    related: ["personal-financial-planning", "tax-planning"],
    faq: [
      "Is this the same as preparing my return?",
      "No. Planning looks forward. Preparation files a return under its own engagement.",
    ],
  }),
  offer({
    slug: "estate-planning",
    title: "Estate Planning",
    nav: "Estate Planning",
    group: "individuals",
    excerpt: "Tax and accounting questions around gifts, estates, and what you intend to leave.",
    headline: "The tax questions in an estate plan. The documents belong to counsel.",
    lede: "Estate work at the firm is the accounting and tax side of gifts, estates, and beneficiary choices. Wills, trusts, and titles are prepared by an attorney. We do not pretend a CPA engagement is a law practice.",
    problems: [
      "A family is discussing a gift or a transfer without knowing the reporting that follows.",
      "Records for an estate are scattered across accounts.",
    ],
    includes: [
      "Discussion of the tax questions in the plan you and your attorney are considering.",
      "Help organizing the financial information an estate administration needs.",
      "Coordination with estate and trust returns when those returns are engaged.",
    ],
    outside: ["Drafting of wills, trusts, or deeds.", "Legal advice."],
    related: ["estate-trust-tax", "elder-care"],
    faq: [
      "Can you write the will?",
      "No. Counsel writes the documents. We address the tax and accounting questions those documents create.",
    ],
  }),
  offer({
    slug: "elder-care",
    title: "Elder Care",
    nav: "Elder Care",
    group: "individuals",
    excerpt: "Financial and tax help for families looking after an older person’s affairs.",
    headline: "Careful help with the financial side of caring for someone.",
    lede: "Elder care services are for families who need the bills, the income, and the tax filings of an older person brought into order. The work is practical and discreet. It is not medical care, and it is not a guardianship.",
    problems: [
      "Mail, accounts, and tax papers are no longer in one place.",
      "A family member is signing returns without a clear record of authority.",
    ],
    includes: [
      "Help identifying the financial information that has to be gathered.",
      "Preparation of agreed returns when that engagement is accepted.",
      "A defined list of what the firm will and will not take on.",
    ],
    outside: ["Medical, legal, or caregiving services.", "Authority the family has not actually given."],
    related: ["estate-planning", "tax-preparation"],
    faq: [
      "Do you become the person’s representative automatically?",
      "No. Any authority has to exist outside this website, and the engagement says what the firm is allowed to do.",
    ],
  }),
  offer({
    slug: "wealth-management",
    title: "Wealth Management",
    nav: "Wealth",
    group: "individuals",
    excerpt: "An integrated look at income, tax, and what a family intends to keep or distribute.",
    headline: "Wealth questions, answered as an accounting firm.",
    lede: "Clients use this engagement to see how income, tax, and distributions fit together. The firm does not custody assets and does not sell investments from this page. Where an investment adviser is involved, we coordinate the tax facts. We do not replace that adviser.",
    problems: [
      "A family cannot see how much of its income is spoken for by tax and spending.",
      "Distributions are being made without a record of why.",
    ],
    includes: [
      "A map of the income and tax facts you provide.",
      "Attention to what is available to distribute, and what has to stay reserved.",
      "Coordination with your other advisers when you ask for it in writing.",
    ],
    outside: [
      "Sale of securities, insurance, or other financial products.",
      "A claim that the firm is a registered investment adviser.",
    ],
    related: ["personal-financial-planning", "estate-planning"],
    faq: [
      "Is this investment advice?",
      "No. It is an accounting and tax engagement about the facts of the wealth, not a recommendation to buy or sell an investment.",
    ],
  }),
  offer({
    slug: "small-business-accounting",
    title: "Small Business Accounting",
    nav: "Small Business",
    group: "business",
    excerpt: "Accounting for closely held businesses that have outgrown a purely personal set of records.",
    headline: "Small-business accounting, with a defined close.",
    lede: "The firm keeps, or oversees, the accounting of closely held businesses: the records, the close, and the reports an owner can read. The engagement says which entities and which months. It does not silently include payroll, tax filing, or an audit.",
    problems: [
      "The business and the owner still share one set of records.",
      "Nobody can say which version of the monthly numbers is current.",
    ],
    includes: [
      "Accounting for the entities and periods named in the letter.",
      "Reports the owner can use to see what was posted.",
      "A handoff when information is missing.",
    ],
    outside: ["Payroll, sales tax, and the annual return, unless the letter includes them.", "An attest report."],
    related: ["bookkeeping", "business-tax-preparation"],
    faq: [
      "Is this only for new companies?",
      "No. It is for closely held businesses whose accounting needs a firm, whether they are new or long established.",
    ],
  }),
  offer({
    slug: "payroll",
    title: "Payroll",
    nav: "Payroll",
    group: "business",
    excerpt: "Payroll processing and payroll-tax filings, when the engagement names them.",
    headline: "Payroll is its own engagement.",
    lede: "Payroll includes the pay run and the payroll-tax filings the letter specifies. It is not assumed because the firm also keeps the books. Amounts, calendars, and who approves a paycheck are written down before the first run.",
    problems: [
      "Pay is being calculated in a hurry, and the tax deposits are an afterthought.",
      "The payroll records and the general ledger do not agree.",
    ],
    includes: [
      "Processing of agreed payrolls from information you approve.",
      "Payroll-tax filings named in the engagement.",
      "A reconciliation back to the books when bookkeeping is also engaged.",
    ],
    outside: ["Pay that nobody has approved.", "Income-tax preparation, unless separately engaged."],
    related: ["bookkeeping", "tax-relief"],
    faq: [
      "Do you file the payroll tax returns?",
      "When the engagement says so. A bookkeeping letter alone does not include them.",
    ],
  }),
  offer({
    slug: "part-time-cfo",
    title: "Part-Time CFO Services",
    nav: "Part-Time CFO",
    group: "business",
    excerpt: "Senior financial attention for companies that do not have a full-time finance chief.",
    headline: "CFO-level attention, scoped to the company in front of us.",
    lede: "Part-time CFO work is for owners who need someone to read the numbers with them: cash, margins, the close, and the question a lender or a partner is about to ask. The firm does not take over the business. Management still decides.",
    problems: [
      "The owner is the only person who can explain the finances.",
      "A bank, a buyer, or a partner is asking questions the monthly package does not answer.",
    ],
    includes: [
      "A defined rhythm of financial review.",
      "Help preparing the information those conversations require.",
      "Advice tied to the company’s facts, not a generic growth program.",
    ],
    outside: ["Authority to bind the company.", "A fee tied to a financing or a sale."],
    related: ["business-advisory", "cash-flow"],
    faq: [
      "Will you replace my bookkeeper?",
      "Not unless that is the engagement. CFO work often sits on top of bookkeeping. It does not erase it.",
    ],
  }),
  offer({
    slug: "forensic-accounting",
    title: "Forensic Accounting",
    nav: "Forensic",
    group: "accounting",
    excerpt: "A defined examination when the records themselves are the question.",
    headline: "When the question is what the records show.",
    lede: "Forensic work is a scoped examination of transactions, accounts, or a period that is in dispute or simply unclear. The firm reports what the records support. It does not promise a courtroom result, and it does not act as your attorney.",
    problems: [
      "Money moved and the explanation does not match the documents.",
      "Two parties are reading the same books and reaching different numbers.",
    ],
    includes: [
      "An agreed question and an agreed set of records.",
      "Analysis of what those records show, with the gaps stated.",
      "A form of report named in the engagement.",
    ],
    outside: ["Legal representation.", "A conclusion the documents do not support."],
    related: ["litigation-support", "internal-controls"],
    faq: [
      "Is this an audit?",
      "No. A forensic engagement answers a specific question. An audit is a different report, under its own letter.",
    ],
  }),
  offer({
    slug: "cash-flow",
    title: "Cash Flow Management",
    nav: "Cash Flow",
    group: "business",
    excerpt: "A practical look at why cash and profit are not the same number.",
    headline: "Cash, separated from the story profit is telling.",
    lede: "Cash-flow work traces where money entered and left, and why the bank balance does not match the income statement. The result is an explanation and, where useful, a rhythm for watching cash. It is not a promise that cash will improve.",
    problems: [
      "The year looks profitable and the operating account does not.",
      "Draws, receivables, or inventory are absorbing cash nobody is tracking.",
    ],
    includes: [
      "A review of receipts, payments, and the accounts that usually explain the gap.",
      "A short picture of what is committed and what is left.",
      "Suggestions for a reporting habit if the records can support one.",
    ],
    outside: ["A loan, or a guarantee of collected cash.", "Bill payment, unless the letter includes it."],
    related: ["part-time-cfo", "bank-financing"],
    faq: [
      "Will you collect our receivables?",
      "No. We will help you see them. Collection is the company’s work unless a different engagement says otherwise.",
    ],
  }),
  offer({
    slug: "bank-financing",
    title: "Bank Financing",
    nav: "Bank Financing",
    group: "business",
    excerpt: "The financial information a lender asks for, assembled from records that can stand it.",
    headline: "What a lender will ask to see, prepared before they ask.",
    lede: "The firm helps management understand a financing request and assemble the statements, debt schedules, and explanations that usually support it. We are not a lender, and we do not tell a bank what to approve.",
    problems: [
      "A lender wants historical statements the books cannot yet produce.",
      "Debt, collateral, and cash flow are being described from memory.",
    ],
    includes: [
      "A list of the financial items a typical request will require.",
      "Help preparing those items from the records, when the records are ready.",
      "A clear statement when the records are not ready for an outside reader.",
    ],
    outside: ["A promise of credit.", "An attest report, unless that engagement is accepted."],
    related: ["accounting-financial-reporting", "cash-flow"],
    faq: [
      "Can you guarantee the loan?",
      "No. We prepare and explain financial information. The credit decision belongs to the lender.",
    ],
  }),
  offer({
    slug: "business-valuation",
    title: "Business Valuation",
    nav: "Valuation",
    group: "business",
    excerpt: "Valuation analysis when an owner needs a number with its assumptions showing.",
    headline: "A valuation is a defined analysis, not a guess at a price.",
    lede: "Valuation work examines the financial facts relevant to what a business, or an interest in it, may be worth for the purpose named in the engagement. Assumptions are stated. A formal opinion is issued only when the engagement and the qualifications of the person signing it provide for one. This page is not that opinion.",
    problems: [
      "Partners need a number before a buyout and do not agree on the earnings.",
      "A gift or an estate needs support that a rule of thumb will not provide.",
    ],
    includes: [
      "A written purpose for the analysis.",
      "Review of the financial information the conclusion would rely on.",
      "A report in the form the engagement describes, with limitations on its face.",
    ],
    outside: [
      "A fairness opinion, unless a separate engagement expressly provides for work the firm accepts.",
      "Legal advice about the transaction.",
    ],
    related: ["succession-planning", "business-consulting"],
    faq: [
      "Will the number be what a buyer pays?",
      "No. A valuation is an analysis for a stated purpose. A negotiated price is a different event.",
    ],
  }),
  offer({
    slug: "business-financial-planning",
    title: "Financial Planning for Businesses",
    nav: "Business Planning",
    group: "business",
    excerpt: "Forward-looking financial plans built from the company’s own records.",
    headline: "A business plan the numbers can support.",
    lede: "Financial planning for a business turns a goal into a set of figures: revenue, cost, cash, and the tax shape of the year. The plan is only as good as the history underneath it. We say so when the history is thin.",
    problems: [
      "A goal for the year has never been written down as numbers.",
      "Last year’s results are being used as if nothing changed.",
    ],
    includes: [
      "A planning model based on the records and the assumptions you adopt.",
      "Identification of which assumptions move the result.",
      "Coordination with tax planning when that is a separate engagement.",
    ],
    outside: ["A guarantee that the plan will be met.", "Investment advice."],
    related: ["business-advisory", "tax-planning"],
    faq: [
      "Is a plan the same as a forecast we can give the bank?",
      "Only if the engagement says the package is for that reader, and the records support it. A draft for the owner is not a financing package.",
    ],
  }),
  offer({
    slug: "succession-planning",
    title: "Succession Planning",
    nav: "Succession",
    group: "business",
    excerpt: "The financial and tax questions when ownership of a company may change hands.",
    headline: "Succession is a financial question before it is a ceremony.",
    lede: "Succession work covers the accounting and tax issues in transferring ownership: who is paid, from what, and what the returns will show. The agreements themselves are legal documents. We work beside counsel. We do not replace counsel.",
    problems: [
      "An owner wants to step back and has not priced the interest or the tax.",
      "The next generation is already working in the business and nothing is written down.",
    ],
    includes: [
      "A map of the ownership and the compensation as they stand.",
      "Discussion of the tax questions in the structures you and counsel are considering.",
      "Coordination with a valuation engagement when a number is required.",
    ],
    outside: ["Drafting of buy-sell agreements.", "A promise that family agreement will follow."],
    related: ["business-valuation", "estate-planning"],
    faq: [
      "Do you mediate family disputes?",
      "No. We keep the financial facts straight so the people who have to decide can see them.",
    ],
  }),
  offer({
    slug: "business-formation",
    title: "New Business Formation",
    nav: "Formation",
    group: "business",
    excerpt: "The accounting and tax setup of a new entity. The legal filing stays with counsel.",
    headline: "Start the records correctly. Leave the legal formation to counsel.",
    lede: "The firm helps a new business choose questions worth asking — entity tax classification, books, payroll, and who files what. Forming the legal entity is a filing counsel or a registered agent handles. We set up the accounting once the entity exists.",
    problems: [
      "A company is operating before it has a set of books.",
      "The owners disagree about who owns what, and the records say nothing.",
    ],
    includes: [
      "Discussion of the tax classification questions.",
      "A chart of accounts and a bookkeeping start when that work is engaged.",
      "A list of the filings the engagement does not include.",
    ],
    outside: ["Legal formation, registered-agent service, and contracts.", "Securities advice."],
    related: ["small-business-accounting", "tax-planning"],
    faq: [
      "Can you incorporate me?",
      "No. Counsel forms the entity. We address the accounting and the tax setup.",
    ],
  }),
  offer({
    slug: "nonprofit",
    title: "Non-Profit Organizations",
    nav: "Nonprofits",
    group: "business",
    excerpt: "Accounting, reporting, and information returns for exempt organizations.",
    headline: "Nonprofit accounting, with the restrictions still visible.",
    lede: "The firm serves nonprofit organizations that need books, board-level reporting, and the information returns the engagement names. Restricted funds are labeled as such. An exemption determination is a separate matter, and we do not describe this page as a grant of exempt status.",
    problems: [
      "Restricted gifts are sitting in the same account as operating cash.",
      "The board is approving a report that does not tie to the bank.",
    ],
    includes: [
      "Accounting and reporting for the organization and period in the letter.",
      "Preparation of agreed information returns.",
      "Attention to whether the records can support the report the board thinks it is getting.",
    ],
    outside: ["A determination of exempt status.", "Fundraising or legal governance advice."],
    related: ["accounting-financial-reporting", "tax-preparation"],
    faq: [
      "Do you file Form 990?",
      "When the engagement names that return. A bookkeeping arrangement does not include it by default.",
    ],
  }),
  offer({
    slug: "internal-controls",
    title: "Internal Controls",
    nav: "Internal Controls",
    group: "accounting",
    excerpt: "A practical look at who can move money, and who checks the work.",
    headline: "Controls a closely held business can actually live with.",
    lede: "Internal-control work asks who records, who approves, and who reconciles — and whether those are the same person. The firm recommends changes that fit the size of the staff. This is not, by itself, an audit of the financial statements.",
    problems: [
      "One person can initiate, approve, and record a payment.",
      "The bank is reconciled by the person who also writes the checks.",
    ],
    includes: [
      "A review of the procedures that touch cash and the close.",
      "Recommendations scaled to the people you actually have.",
      "A written list of what was looked at and what was not.",
    ],
    outside: ["An audit opinion on the controls or the statements, unless that attest engagement is accepted.", "Installation of software by itself."],
    related: ["forensic-accounting", "bookkeeping"],
    faq: [
      "Will this catch fraud?",
      "Better controls reduce opportunity. They are not a guarantee that nothing has happened, or that nothing will.",
    ],
  }),
  offer({
    slug: "litigation-support",
    title: "Litigation Support",
    nav: "Litigation Support",
    group: "accounting",
    excerpt: "Accounting analysis for a dispute, in support of the client and their counsel.",
    headline: "Numbers for a dispute, prepared for the people trying it.",
    lede: "Litigation support is accounting work beside a dispute: calculations, document review, and explanations counsel can use. The lawyers try the case. The firm does not appear as your advocate merely because this page exists, and any testimony is its own engagement.",
    problems: [
      "A claim depends on a number nobody has tied to the books.",
      "Counsel needs the accounting explained without a second set of records.",
    ],
    includes: [
      "Analysis of the financial question counsel identifies.",
      "Workpapers that show where a figure came from.",
      "Coordination with forensic work when the records themselves are at issue.",
    ],
    outside: ["Legal representation.", "A result in the dispute."],
    related: ["forensic-accounting", "business-valuation"],
    faq: [
      "Will you testify?",
      "Only if a separate engagement provides for it, and only on the accounting questions the firm has actually examined.",
    ],
  }),
  offer({
    slug: "business-tax-preparation",
    title: "Tax Preparation for Businesses",
    nav: "Business Tax",
    group: "tax",
    excerpt: "Business returns prepared from complete records, for the entities the letter names.",
    headline: "Business returns, entity by entity.",
    lede: "Business tax preparation covers the returns named in the engagement: the entity, the year, and the forms. It depends on books that can be tied. The firm asks when they cannot. Nothing is filed until you have reviewed the draft and authorized filing.",
    problems: [
      "The year is ready to file and the books are not.",
      "Several entities are being treated as one return.",
    ],
    includes: [
      "Preparation of the business returns the letter lists.",
      "Questions where the books and the source documents do not agree.",
      "Delivery of a draft for review before filing.",
    ],
    outside: ["Personal returns, unless those are also engaged.", "Representation in an examination, unless separately engaged."],
    related: ["tax-preparation", "tax-planning"],
    faq: [
      "Do you file before I see the return?",
      "No. You review the draft. Filing waits on the authorization the engagement requires.",
    ],
  }),
  offer({
    slug: "estate-trust-tax",
    title: "Estate and Trust Tax",
    nav: "Estates and Trusts",
    group: "tax",
    excerpt: "Fiduciary returns and the accounting that has to sit behind them.",
    headline: "Estate and trust returns require a set of books, not a shoebox.",
    lede: "The firm prepares estate and trust returns when that work is engaged, from the fiduciary’s records. The engagement names the estate or trust and the year. Legal administration of the estate remains with the fiduciary and counsel.",
    problems: [
      "An estate has income and no one has separated it from the decedent’s final year.",
      "A trust return is due and the activity was never posted.",
    ],
    includes: [
      "Preparation of the fiduciary returns named in the letter.",
      "A list of the accounts and documents the return depends on.",
      "Questions where the corpus and the income have been mixed.",
    ],
    outside: ["Serving as executor or trustee.", "Legal filings in the probate court."],
    related: ["estate-planning", "tax-preparation"],
    faq: [
      "Do you act as executor?",
      "No. We prepare the accounting and the returns the fiduciary has engaged. We do not take the legal role.",
    ],
  }),
  offer({
    slug: "cryptocurrency",
    title: "Cryptocurrency Accounting",
    nav: "Digital Assets",
    group: "tax",
    excerpt: "Records and tax reporting for digital-asset activity. Not trading advice.",
    headline: "Digital assets, treated as records that have to be supported.",
    lede: "The firm helps clients account for and report digital-asset activity from the records they can produce: what was acquired, what was disposed of, and what the engagement will actually cover. We do not recommend coins, wallets, or trades.",
    problems: [
      "Activity is spread across exchanges with no complete history.",
      "A return is being prepared as if the activity were not there.",
    ],
    includes: [
      "A review of the transaction history you can export.",
      "Identification of what is missing before a position is taken.",
      "Reporting on the returns that are in scope, once the records support it.",
    ],
    outside: ["Trading advice or custody of digital assets.", "A reconstruction that invents a cost basis."],
    related: ["tax-preparation", "tax-planning"],
    faq: [
      "Can you recover a basis I do not have?",
      "No. If the history is incomplete, the engagement will say what can be supported and what cannot.",
    ],
  }),
  offer({
    slug: "tax-relief",
    title: "Tax Relief and Representation",
    nav: "Tax Relief",
    group: "tax",
    excerpt: "Representation and resolution work for assessments, unfiled returns, and collection. No promised reduction.",
    headline: "Tax problems are a separate engagement. There is no promised deal.",
    lede: "The firm represents clients before tax authorities when that work is accepted in writing. The matters range from an examination to unfiled years and collection. A public page is not a power of attorney, and the firm does not promise that a balance will be reduced, settled, or removed.",
    problems: [
      "A notice arrived and nobody owns the response.",
      "Years were never filed, or a payroll-tax balance is in collection.",
    ],
    includes: [
      "A review of the notice or the transcript you are able to obtain.",
      "A proposed scope: which years, which agency, which kind of request.",
      "Representation only after an engagement, and only for the matters it names.",
    ],
    outside: [
      "A promised reduction, penalty waiver, or offer in compromise.",
      "Bankruptcy filings. Those are legal proceedings.",
    ],
    related: ["tax-preparation", "payroll"],
    faq: [
      "Can you make the balance go away?",
      "No. We will tell you which remedies exist for the facts. We will not advertise an outcome.",
    ],
    sections: [
      {
        title: "Examinations",
        text: "If a return is selected for examination, representation is its own engagement. The firm responds from the documents. It does not approach an examination as a negotiation with a target number.",
      },
      {
        title: "Returns that were never filed",
        text: "Unfiled years have to be prepared before most resolution options exist. Preparation of those returns is scoped separately. The public form is not the place to send them.",
      },
      {
        title: "Balances, liens, levies, and garnishments",
        text: "Collection notices, liens, levies, wage garnishments, and seizures are time-sensitive and fact-specific. The firm will not tell you from a website which one can be released. Call, then expect a written scope.",
      },
      {
        title: "Payroll tax balances",
        text: "Trust-fund taxes are treated with particular care. A payroll-tax problem is not folded into ordinary income-tax preparation.",
      },
      {
        title: "Payment plans and offers",
        text: "Installment agreements and offers in compromise are available only when the facts qualify. The firm does not advertise a settlement percentage.",
      },
      {
        title: "Innocent spouse and the administrative file",
        text: "Innocent-spouse claims and requests for an administrative file are narrow procedures. They are accepted only when the firm agrees the claim is one it should handle.",
      },
      {
        title: "Bankruptcy",
        text: "The firm can speak to the tax records a bankruptcy raises. Filing the bankruptcy is counsel’s work.",
      },
    ],
  }),
  offer({
    slug: "quickbooks",
    title: "QuickBooks",
    nav: "QuickBooks",
    group: "quickbooks",
    excerpt: "Setup, training, answers, and a tune-up of the QuickBooks file you already have.",
    headline: "QuickBooks, set up so the close is possible.",
    lede: "The firm works in QuickBooks because that is the file many clients already keep. The engagement may be a setup, a training session, a specific question, or a tune-up of a file that has drifted. Software advice is not a substitute for the bookkeeping or the return.",
    problems: [
      "The file was started from a template and the chart of accounts does not match the business.",
      "Several years of activity were entered, and the balance sheet no longer means anything.",
    ],
    includes: [
      "Setup of a company file when that is the engagement.",
      "Training for the people who will use it.",
      "A tune-up: reconciliation status, obvious posting errors, and a list of what still needs a document.",
    ],
    outside: ["A promise that the software will replace a bookkeeper.", "Support for products the engagement does not name."],
    related: ["bookkeeping", "small-business-accounting"],
    faq: [
      "Do you only work in QuickBooks?",
      "No. It is the file many clients use. The firm will say if a different record is a better fit. The engagement names the tool.",
    ],
    sections: [
      {
        title: "Why the file matters",
        text: "QuickBooks is useful when the bank is reconciled and the accounts mean one thing. A file that has never been tied out is a draft, however official the logo looks.",
      },
      {
        title: "Setup",
        text: "A setup engagement covers the entity, the chart of accounts, and the opening balances you can support. It does not rebuild a history from memory.",
      },
      {
        title: "Training",
        text: "Training is for the people who will enter and review transactions. It is scheduled, and it is not unlimited telephone support.",
      },
      {
        title: "Questions and tune-ups",
        text: "A question about a posting, or a tune-up of a file that has slipped, is scoped to that file and that period. Undoing several years of entries is a different engagement.",
      },
    ],
  }),
];

for (const service of CATALOG_SERVICES) GROUP_OF[service.slug] = service.group ?? "business";

export const INDUSTRIES: Audience[] = [
  {
    slug: "construction",
    title: "Construction",
    summary: "Job costs, bonding packages, and the difference between a contract and the cash collected.",
    headline: "Construction companies need the job and the books to tell the same story.",
    paragraphs: [
      "Contractors often know which job is busy and still cannot see whether it made money. Percentage of completion, retainage, and equipment are where the reports usually slip.",
      "The firm works with construction companies on accounting, job reporting, payroll, and tax engagements that are written down. A bonding or bank package is prepared only when the records support what the outside reader thinks it is.",
    ],
    matters: [
      "Job-level reporting that ties to the general ledger.",
      "Payroll and certified payroll questions, when that work is engaged.",
      "Statements a surety or a lender can actually read.",
    ],
  },
  {
    slug: "dental",
    title: "Dental Practices",
    summary: "Practice accounting so the clinical work is not also the bookkeeping system.",
    headline: "A dental practice can be busy and still not know what it keeps.",
    paragraphs: [
      "Dental practices mix production, collections, associate pay, and owner expenses in ways that make an unreconciled report misleading. The firm’s work is to separate them.",
      "Engagements cover accounting, payroll, and tax for the practice and, when agreed, the owners. We do not advise on clinical matters.",
    ],
    matters: [
      "Collections versus production, stated plainly.",
      "Owner compensation and the practice return, coordinated when both are in scope.",
      "A close that does not wait for the next tax season.",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    summary: "Accounting for medical practices, without pretending to practice medicine.",
    headline: "Medical practices need financial reporting that respects how they are paid.",
    paragraphs: [
      "Healthcare practices deal with delayed collections, provider compensation, and entities that may not match the group patients see. The accounting has to follow the entities, not the logo on the door.",
      "The firm provides accounting, tax, and advisory engagements for practices. Payer contracting and clinical compliance are not this firm’s work.",
    ],
    matters: [
      "Receipts that can be tied to the bank.",
      "Compensation of providers, recorded as what it is.",
      "Reporting the owners can use between filing seasons.",
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    summary: "Cash-heavy operations, tips, and locations that should not share one unexplained account.",
    headline: "Restaurants and hospitality businesses live in the cash, not the concept.",
    paragraphs: [
      "Hospitality fails in the accounting when deposits, tips, inventory, and sales tax are allowed to blur. High volume makes a monthly tie-out more important, not less.",
      "The firm takes on accounting, payroll, and tax work for restaurants, inns, and related businesses when the engagement is specific about locations and periods.",
    ],
    matters: [
      "Daily deposits that agree to recorded sales.",
      "Payroll and tips, when payroll is engaged.",
      "Sales-tax filings only when the letter includes them.",
    ],
  },
  {
    slug: "law-firms",
    title: "Law Firms",
    summary: "Trust-account discipline, partner economics, and tax work for the firm and its owners.",
    headline: "A law firm’s books have to keep client funds obviously separate.",
    paragraphs: [
      "Law firms are professional businesses with one extra rule: client money is not the firm’s money. The accounting should make that visible without a speech.",
      "The firm provides accounting, reporting, and tax engagements for law practices. We do not practice law, and we do not manage a trust account we have not been engaged to reconcile.",
    ],
    matters: [
      "Operating activity separated from client funds.",
      "Partner compensation and draws that the tax work can follow.",
      "A report the partners can read without a translation.",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    summary: "Inventory, cost, and a close that can explain the gross margin.",
    headline: "Manufacturers need a margin they can trace to the floor.",
    paragraphs: [
      "Manufacturing accounting goes wrong when inventory is a plug and the margin is a surprise. The useful work is a close that names what was counted, what was estimated, and what is still open.",
      "Engagements cover accounting, costing questions, and tax. An inventory observation for an audit is part of an attest engagement, not of ordinary bookkeeping.",
    ],
    matters: [
      "Inventory and cost records that match the statements.",
      "Job or product margins, if the records can produce them.",
      "Tax and reporting that use the same set of numbers.",
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    summary: "Entities, rental activity, and the records a sale or a refinancing will ask for.",
    headline: "Real estate is usually a set of entities, not one checkbook.",
    paragraphs: [
      "Owners of rental property and real-estate businesses often have a separate company for each property and a personal return that has to agree with all of them. The work is keeping those layers distinct.",
      "The firm handles accounting and tax for that structure when the entities and years are named. We do not broker property, and we do not provide legal title work.",
    ],
    matters: [
      "Activity recorded to the right entity.",
      "Basis and improvements supported by documents, not recollection.",
      "Information a lender asks for, when the books are ready.",
    ],
  },
];

export const PEOPLE: { name: string; role: string; facts: string[] }[] = [
  {
    name: "Bill Oberg, CPA",
    role: "Founder and President",
    facts: [
      "Leads the firm. Twenty-five years in public accounting, including KPMG audit leadership.",
      "B.S. in Accounting, Penn State Smeal, 2002. Certified Public Accountant, Pennsylvania.",
    ],
  },
  {
    name: "Lisa Narcisi Kyne",
    role: "Principal, client care and firm management",
    facts: [
      "Responsible for client care and the management of the practice.",
      "B.S. in Accounting, Villanova University. Member of the AICPA, PICPA, FICPA, and NJSCPA. CPA in Pennsylvania and Florida.",
    ],
  },
  {
    name: "Steven D’Aquila, EA",
    role: "Enrolled agent",
    facts: [
      "More than twenty years in accounting. Enrolled to practice before the Internal Revenue Service, including representation when that work is engaged.",
      "Member of the NAEA, PSEA, and PSTAP.",
    ],
  },
  {
    name: "John T. Durkin, CPA",
    role: "Certified public accountant",
    facts: [
      "Tax work across a range of entities. Began his career in the family accounting practice.",
      "Penn State University. Member of the AICPA and PICPA.",
    ],
  },
  {
    name: "Margaretta Durkin",
    role: "Staff accountant",
    facts: [
      "More than twenty years with the practice. Tax preparation and QuickBooks work.",
      "Shippensburg University.",
    ],
  },
  {
    name: "Beverly A. Sywulak",
    role: "Administration",
    facts: [
      "More than twenty years keeping the office and client administration in order.",
      "Began with the practice under the late Laurence A. Narcisi.",
    ],
  },
];
