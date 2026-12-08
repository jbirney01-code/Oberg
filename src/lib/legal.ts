export type LegalDoc = {
  path: string;
  title: string;
  description: string;
  kicker: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const DRAFT =
  "This page is an initial draft for review by qualified Pennsylvania counsel and by the firm’s professional-liability or compliance advisors. It is not a representation that the website or the firm is compliant with every applicable rule. Details that were not supplied — including a firm license number — are omitted rather than invented.";

export const LEGAL: LegalDoc[] = [
  {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description: "How Oberg & Co. handles information collected through this website.",
    kicker: "Draft for counsel review",
    sections: [
      { heading: "Status of this policy", paragraphs: [DRAFT, "Effective date: a final effective date will be inserted when this draft is approved. Until then, the practices below describe how this website is actually built."] },
      {
        heading: "Who this policy covers",
        paragraphs: [
          "This policy describes the public website of Oberg & Co. (the trade name used with the Heritage Circle lockup). The legal entity is expected to be Oberg & Co. Corp., subject to confirmation of the registered name. It does not describe the privacy practices of a client portal, a bank, or any other site we link to.",
          "Questions about this policy may be sent to bill.oberg@obergcpa.com or by mail to 319 Easton Rd, Willow Grove, PA 19090, until a different privacy contact is designated.",
        ],
      },
      {
        heading: "Information you submit",
        paragraphs: [
          "The contact form asks for your name, company if you have one, email address, telephone number, the type of inquiry, how you prefer to be contacted, and a short description of your needs. It also records that you acknowledged the privacy policy and that a form submission does not create an accountant-client relationship.",
          "Do not submit Social Security numbers, employer identification numbers, bank account numbers, tax returns, or other sensitive financial records through the form. If a message appears to contain a Social Security number, it is refused. The form is a way to request a conversation, not a way to transmit a file.",
        ],
      },
      {
        heading: "Information collected automatically",
        paragraphs: [
          "Like most websites, the host may process an IP address, browser type, and similar technical data in server logs in order to deliver the pages and to protect the form from abuse. This site does not install advertising cookies or a third-party analytics product. If that changes, this policy and the cookie notice will be updated first, and consent will be requested where it is required.",
          "If you sign in to the firm desk, the authentication system may store a session cookie or, in some embedded previews, a session token, so that an authorized person stays signed in. That is an essential function of the desk, not a marketing tool.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "Inquiry information is used to respond to you, to decide whether the firm can accept an engagement, and to keep an ordinary record of that correspondence. It is not used to build a marketing profile, and it is not sold.",
          "Firm-desk sign-in information is used only to control access to inquiries and to the editable practice details.",
        ],
      },
      {
        heading: "How information is shared",
        paragraphs: [
          "Inquiry records are visible to people the firm has authorized on the firm desk. They may also be stored by the hosting and database providers that operate this website, solely so the site can function. We do not authorize those providers to use inquiry content for their own marketing.",
          "We may disclose information if a law, a professional standard, or a legal process requires it, or if disclosure is needed to protect the firm, a client, or the public from harm. A professional engagement, once accepted, is governed by its own confidentiality terms, which are stricter than this website policy and are not created by it.",
        ],
      },
      {
        heading: "Storage, security, and retention",
        paragraphs: [
          "When the site is served over HTTPS, information you submit is encrypted in transit. Stored records are kept in the site database, which is not a public page. We do not claim that storage is immune from unauthorized access, that every backup is encrypted, or that records are automatically deleted on a fixed date.",
          "A formal retention schedule has not been adopted. Inquiry records are kept long enough to respond and to maintain an ordinary business record of the contact, and then for any longer period a professional or legal requirement imposes. A specific period will be added here after counsel review. You may ask us to correct a contact record you submitted; whether a record can be deleted depends on whether we still need it.",
        ],
      },
      {
        heading: "Accounting and tax information",
        paragraphs: [
          "Information you eventually provide under an engagement — returns, workpapers, identification — is confidential professional information. It is not collected by this marketing site. It should move only through a method the firm designates, typically a client portal operated by a specialist provider. That provider’s terms will govern the portal. This website does not store those files.",
        ],
      },
      {
        heading: "Children",
        paragraphs: ["This website is not directed to children under 13, and we do not knowingly collect their personal information."],
      },
      {
        heading: "Your choices and other sites",
        paragraphs: [
          "You may decline optional cookies by not using a future analytics tool we have not installed. You may ask questions or request a correction using the contact details above. Links to the Pennsylvania State Board of Accountancy, the IRS, or any other site leave this policy behind.",
          "If this policy changes, the revised draft or the approved version will be posted on this page with an updated status note.",
        ],
      },
    ],
  },
  {
    path: "/terms-of-use",
    title: "Terms of Use",
    description: "The terms that apply to use of the Oberg & Co. website.",
    kicker: "Draft for counsel review",
    sections: [
      { heading: "Status of these terms", paragraphs: [DRAFT] },
      {
        heading: "Acceptance",
        paragraphs: [
          "By using this website you agree to these terms. If you do not agree, please do not use the site. We may update the terms by posting a new version. Professional services are not governed by these website terms. They are governed only by an engagement agreement the firm has accepted and you have signed.",
        ],
      },
      {
        heading: "Permitted use",
        paragraphs: [
          "You may use the site to learn about the practice, read educational articles, and request a consultation. You may not misuse the form, attempt to break into the firm desk, scrape the site in a way that degrades it, or present our materials as your own.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Heritage Circle name, logo, and the text of this website belong to the firm or are used with permission. You may share a link to an article. You may not copy the site design, logo, or articles for a commercial use without written consent. Trademarks of other firms, including KPMG, remain their owners’. Mention of prior employment is biographical and is not a suggestion of a current affiliation.",
        ],
      },
      {
        heading: "No professional relationship",
        paragraphs: [
          "Reading this website, creating a bookmark, or submitting the contact form does not make you a client. It does not create an accountant-client relationship, a fiduciary duty, or an obligation to monitor your affairs. A relationship begins only when the firm accepts an engagement and the applicable agreement is executed.",
          "Do not send confidential information through the form in the hope that sending it creates a duty. It does not, and the form is the wrong channel.",
        ],
      },
      {
        heading: "Educational information",
        paragraphs: [
          "Articles and service descriptions are general. They are not individualized tax, accounting, legal, or investment advice, and they are not a recommendation to take a position on a return. Tax law changes. Nothing here states a current rate, a current deadline, or a result you should expect.",
        ],
      },
      {
        heading: "Availability, links, and liability",
        paragraphs: [
          "The site is provided as available. We may change or withdraw pages, including unpublished practice areas, without notice. Links to other sites are for convenience. We do not control them.",
          "To the extent the law allows, the firm is not liable for damages arising only from your use of the public website, including reliance on a general article. This limitation does not apply where the law does not allow it to apply, and it does not limit duties that exist only under a signed engagement. You agree to indemnify the firm against claims arising from your misuse of the site or from confidential data you chose to submit through the public form, again only to the extent the law allows that agreement.",
          "These terms are drafted with the Commonwealth of Pennsylvania in mind. A final governing-law and venue clause should be settled by counsel before publication is treated as complete. We have not selected an exclusive court in this draft.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions about these terms: bill.oberg@obergcpa.com, or Oberg & Co., 319 Easton Rd, Willow Grove, PA 19090."],
      },
    ],
  },
  {
    path: "/professional-disclaimer",
    title: "Professional Disclaimer",
    description: "Important limits on what this website is, and what it is not.",
    kicker: "Please read this",
    sections: [
      {
        heading: "General information",
        paragraphs: [
          "Website content is provided for general informational and educational purposes. It should not be construed as individualized accounting, tax, legal, investment, or financial advice. You should not act on an article, a headline, or a service description without advice that is based on your own facts.",
        ],
      },
      {
        heading: "No professional relationship",
        paragraphs: [
          "Viewing this website, submitting a general inquiry, or communicating through the website does not establish an accountant-client relationship. A professional relationship is established only through the firm’s acceptance of an engagement and execution of the applicable engagement agreement.",
        ],
      },
      {
        heading: "Tax information",
        paragraphs: [
          "Tax laws and regulations change. General information on this website may not reflect the latest legal or regulatory developments, and it deliberately avoids quoting rates and deadlines that would go stale. Obtain advice for your own circumstances before you file, pay, or take a position.",
        ],
      },
      {
        heading: "No guarantee of results",
        paragraphs: [
          "Bill Oberg’s experience, including his years at KPMG and the engagements he led there, does not guarantee any financial, tax, audit, or business outcome for a client of Oberg & Co. Past roles at another firm are not a statement of that firm’s current relationship with him, and they are not a promise that similar work will be accepted here.",
        ],
      },
      {
        heading: "Engagement scope and licensing",
        paragraphs: [
          "The specific services, responsibilities, deliverables, and limitations of professional services are governed by the applicable engagement agreement. Practice areas described on this site are not a menu that obliges the firm to accept every request.",
          "The firm does not publish a CPA-firm license number because one has not been supplied for this website. Audit and other attest services are not offered unless the firm separately confirms that it is authorized and equipped to provide them. Individual licensure in Pennsylvania is not treated as permission to advertise every public-accounting service.",
          "The Pennsylvania State Board of Accountancy regulates certified public accountants and firms. IRS Circular 230 governs practice before the Internal Revenue Service. Nothing on this website is a claim of special governmental status.",
        ],
      },
    ],
  },
  {
    path: "/accessibility",
    title: "Accessibility Statement",
    description: "Oberg & Co.’s aim for an accessible website, and how to report a barrier.",
    kicker: "WCAG 2.2 AA is the target",
    sections: [
      {
        heading: "Our aim",
        paragraphs: [
          "Oberg & Co. wants this website to be usable by the widest practical range of visitors, including people with disabilities. The design and build target is the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. This statement is not a claim that an independent audit has certified full conformance. No such audit has been completed.",
        ],
      },
      {
        heading: "What we paid attention to",
        paragraphs: [
          "Pages use headings in order, skip to content, and buttons and links that can be reached by keyboard. Focus is visible. Form fields have labels. The mobile navigation can be closed with the Escape key. Meaningful photographs of Bill Oberg have text alternatives. Color is navy, brass, ivory, and charcoal, chosen for a document-like contrast rather than decoration. Type is set in a readable size and can be enlarged by the browser. Layouts reflow on a phone without a horizontal scrollbar as a design requirement.",
          "If we publish documents later, we will provide an accessible format or an alternate on request. We do not currently offer a library of downloadable PDFs as client deliverables on this site.",
        ],
      },
      {
        heading: "Report a barrier",
        paragraphs: [
          "If you cannot use a page, email bill.oberg@obergcpa.com with the page address and what you were trying to do. You may also call 215-657-0200. We will look at the barrier and respond with a practical alternative for the information you needed. Please do not include confidential tax records in an accessibility report.",
        ],
      },
    ],
  },
  {
    path: "/cookie-policy",
    title: "Cookie Policy",
    description: "What this website does, and does not, store in cookies.",
    kicker: "No advertising cookies are installed",
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "The public pages do not set analytics cookies or marketing cookies. There is no cookie banner, because there is no nonessential tracker to accept or refuse. If we add one later, we will ask first where the law requires it, and we will update this page.",
        ],
      },
      {
        heading: "Essential cookies",
        paragraphs: [
          "If you sign in to the firm desk, the authentication provider may set a session cookie so the sign-in persists. In some embedded previews, a session token is stored by the browser for the same reason. These are essential to the desk. They are not used to advertise to you. Visitors who never open the firm desk are not asked to sign in.",
        ],
      },
      {
        heading: "What we do not use",
        paragraphs: [
          "We do not use advertising cookies, social pixels, or a third-party analytics suite on this site. We do not claim “we use cookies” as a generic legal habit when the public site does not.",
          "Your browser can block cookies. Blocking essential sign-in cookies will only affect the firm desk, not the public pages.",
        ],
      },
    ],
  },
  {
    path: "/security",
    title: "Client Communication & Security",
    description: "How to send confidential documents, and how to treat unexpected messages.",
    kicker: "No channel is absolutely secure",
    sections: [
      {
        heading: "Use the channel we designate",
        paragraphs: [
          "Confidential tax returns, identification, bank records, and similar documents should move through the firm’s approved client portal, once that portal address is published on the Existing Clients page, or through another method named in your engagement. They should not be attached to the public contact form and should not be sent to a general email address unless the firm has expressly told you that a specific message is acceptable.",
        ],
      },
      {
        heading: "This website is not the file room",
        paragraphs: [
          "The website stores consultation requests for the firm to read. It is not a system for holding tax returns or financial statements. Do not create your own login expectation here. There is no client password on this site.",
        ],
      },
      {
        heading: "Recognizing the firm",
        paragraphs: [
          "Official contact details published on this site are the Willow Grove address, 215-657-0200, and bill.oberg@obergcpa.com, unless the firm desk is later updated and the public pages change with it. Be cautious of messages that use a similar name, pressure you to pay or to send identification immediately, or arrive from an unexpected domain.",
          "If a message seems wrong, do not click through and do not send documents. Call the office number you already have, not the number in the suspicious message, and tell us. We would rather confirm a false alarm than miss a real one.",
        ],
      },
      {
        heading: "What we do not promise",
        paragraphs: [
          "No website, email system, or portal is absolutely secure. We use ordinary professional care, including HTTPS when the site is served that way, and we choose channels that are appropriate for the sensitivity of the information. We do not promise that a transmission cannot be intercepted or that a provider cannot have an incident.",
        ],
      },
    ],
  },
];

export function getLegal(path: string) {
  return LEGAL.find((d) => d.path === path) ?? null;
}
