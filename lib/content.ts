// Site content that more than one page uses: the FAQ and the resource articles.
// Plain data, so the FAQ page, the home page and the JSON-LD for search engines all read the same text.
// General information about New York and New Jersey deposit law; not legal advice (the pages say so).

export const SITE = "https://www.aravanalaw.io";
export const FIRM = "Aravana Law";
export const PHONE = "(332) 456-8567";
export const PHONE_TEL = "+13324568567";
export const EMAIL = "ara@aravanalaw.com";

export type Faq = { q: string; a: string };

export const FAQ: Faq[] = [
  { q: "How long does my landlord have to return the security deposit?",
    a: "In New York, 14 days after you move out. In New Jersey, 30 days after the lease ends and you leave (5 days if you had to leave because of fire, flood, condemnation or evacuation). The landlord must also give you an itemized list of any deductions." },
  { q: "What happens if the landlord misses the deadline?",
    a: "In New York, a landlord who does not return the deposit with an itemized statement within 14 days forfeits the right to keep any of it. In New Jersey, a tenant who has to sue for a wrongly withheld deposit can recover double the amount withheld, plus court costs and reasonable attorney's fees." },
  { q: "What can a landlord deduct from the deposit?",
    a: "Unpaid rent, damage beyond normal wear and tear, and in some cases the cost of cleaning or removing things you left behind. Ordinary wear and tear, such as small nail holes, faded paint or worn carpet, cannot be charged to you." },
  { q: "What does it cost to use Aravana Law?",
    a: "A contingency fee: a percentage of what is recovered, set out in the retainer you sign online. If nothing is recovered, you owe nothing. The amount and terms are in the agreement before you sign." },
  { q: "What exactly does the firm do for me?",
    a: "An attorney reviews your claim, prepares a formal demand letter on the firm's letterhead citing the law that applies to your deposit, and sends it to the landlord by certified mail with a deadline to pay. The firm then handles the landlord's response and any negotiation." },
  { q: "What if the landlord still refuses to pay?",
    a: "The retainer covers the demand letter and negotiation. If the landlord does not pay, the attorney explains your options, including small claims court, where the statute lets you ask for double the deposit in New Jersey and punitive damages in New York. You decide what to do next." },
  { q: "How long does the process take?",
    a: "Starting a claim takes about five minutes. The attorney usually reviews it within one business day and sends the retainer for your signature. The demand letter gives the landlord 10 business days to respond. Many landlords pay at that stage." },
  { q: "I moved out a while ago. Is it too late?",
    a: "Usually not. Claims for a withheld deposit can generally be brought for several years after the move-out, and the attorney checks the timing as part of the review. The sooner you start, the easier the evidence is to gather." },
  { q: "What documents do I need?",
    a: "Your lease, proof you paid the deposit, your move-out date, any letters or messages from the landlord about the deposit, and photos of the apartment at move-out if you have them. You can upload these on the claim form, and the attorney can start without all of them." },
  { q: "Does the landlord have to pay interest on my deposit?",
    a: "Often yes. In New York, a deposit on a building with six or more units must be kept in an interest-bearing account and the interest belongs to you, less a 1% administrative fee. In New Jersey, landlords with ten or more units must invest the deposit and pay the interest to you yearly or at the end of the lease." },
  { q: "Can the landlord keep the deposit because I left early?",
    a: "The landlord may deduct unpaid rent that you actually owe, but still has to send the itemized statement within the legal deadline. Leaving early does not let the landlord skip the accounting or keep more than what is owed." },
  { q: "Is my information safe?",
    a: "Your details go only to the law firm and are used to prepare your claim. They are not sold or shared with advertisers. The claim portal uses a one-time code sent to your phone instead of a password." },
];

// the short version on the home page
export const FAQ_HOME = [0, 1, 3, 5].map((i) => FAQ[i]);

export type Article = {
  slug: string;
  title: string;
  description: string;   // meta description and card text
  date: string;          // YYYY-MM-DD
  state: "NY" | "NJ" | "NY & NJ";
  minutes: number;
  body: { h?: string; p?: string[]; ul?: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "new-york-security-deposit-14-day-rule",
    title: "New York's 14-day rule: when your landlord must return the deposit",
    description: "Under New York General Obligations Law 7-108, a landlord has 14 days after you move out to return the security deposit with an itemized statement, or forfeit the right to keep any of it.",
    date: "2026-12-01", state: "NY", minutes: 4,
    body: [
      { p: ["Since the Housing Stability and Tenant Protection Act of 2019, New York tenants have a clear deadline on their side. General Obligations Law section 7-108 says a landlord must return the security deposit within 14 days after the tenant vacates, together with an itemized statement of any amount kept and why."] },
      { h: "What the law requires", ul: [
        "The deposit cannot be more than one month's rent.",
        "The landlord must offer you a walk-through inspection before you move out, with written notice of what would be deducted, so you have a chance to fix it.",
        "Within 14 days after you leave, the landlord must send the deposit back with an itemized statement of any deductions.",
        "If the landlord misses the 14 days, the landlord forfeits the right to keep any part of the deposit.",
      ] },
      { h: "What counts as a deduction", p: ["A landlord may deduct unpaid rent, the cost of repairing damage beyond normal wear and tear, and the cost of removing things you left behind. Normal wear and tear, such as minor scuffs, faded paint or worn flooring, is the landlord's cost of doing business and cannot be charged to you."] },
      { h: "If the landlord does not pay", p: ["A written demand citing section 7-108 is usually the first step, and many landlords pay at that point. If a court finds the landlord willfully violated the statute, it can award punitive damages of up to twice the deposit on top of the deposit itself. Claims under about $10,000 can be brought in New York City small claims court without a lawyer, though a formal demand from a law firm often resolves the matter sooner."] },
      { h: "What to keep", ul: ["Your lease and proof of the deposit payment.", "The date you handed back the keys.", "Photos or video of the apartment on the day you left.", "Every letter, email or text about the deposit."] },
    ],
  },
  {
    slug: "new-jersey-security-deposit-act-double-damages",
    title: "New Jersey's Security Deposit Act: 30 days, then double damages",
    description: "New Jersey landlords have 30 days to return a security deposit with an itemized list. A tenant who has to sue for a wrongly withheld deposit can recover double the amount plus attorney's fees under N.J.S.A. 46:8-21.1.",
    date: "2026-11-24", state: "NJ", minutes: 4,
    body: [
      { p: ["New Jersey's Security Deposit Act (N.J.S.A. 46:8-19 to 46:8-26) is one of the most tenant-friendly deposit laws in the country. It limits how much a landlord can collect, where it must be kept, and how quickly it must come back."] },
      { h: "The main rules", ul: [
        "The deposit cannot be more than one and a half months' rent.",
        "The landlord must keep it in a separate interest-bearing account at a New Jersey bank and tell you in writing where it is within 30 days of receiving it.",
        "Within 30 days after the lease ends and you move out, the landlord must return the deposit plus interest, less any lawful charges, with an itemized list of those charges sent by personal delivery, registered or certified mail.",
        "After a fire, flood, condemnation or evacuation, the deadline is 5 days.",
      ] },
      { h: "Double damages", p: ["If the landlord does not comply, you can sue, and the court must award double the amount wrongfully withheld, plus court costs. For tenants in buildings with more than one unit the court can also award reasonable attorney's fees. This is why a demand letter that cites the statute gets attention: a landlord who ignores it risks paying twice the deposit."] },
      { h: "Where to bring the claim", p: ["Deposit claims are typically brought in the Special Civil Part of the Superior Court (small claims up to $5,000, Special Civil Part up to $20,000). A demand letter from an attorney, sent by certified mail with a deadline, is usually the first step and often the last."] },
    ],
  },
  {
    slug: "landlord-kept-security-deposit-what-to-do",
    title: "Landlord kept your security deposit? A step-by-step checklist",
    description: "Six practical steps for New York and New Jersey tenants whose landlord has not returned the security deposit: gather proof, count the deadline, send a written demand and know your remedies.",
    date: "2026-11-17", state: "NY & NJ", minutes: 5,
    body: [
      { p: ["Most deposit disputes are won on paperwork, not arguments. Here is what to do, in order, if your landlord has gone quiet or sent a bill instead of a refund."] },
      { h: "1. Count the deadline", p: ["New York: 14 days after you moved out. New Jersey: 30 days after the lease ended and you left. If the deadline has passed and you have no deposit and no itemized statement, the landlord is already in violation."] },
      { h: "2. Gather your proof", ul: ["Lease and any renewal.", "Bank record, receipt or canceled check for the deposit.", "Move-out date and proof you returned the keys.", "Photos or video from move-out day.", "Any walk-through notes or inspection letter.", "All messages with the landlord about the deposit."] },
      { h: "3. Check the deductions", p: ["If the landlord sent a list, compare each item against the law. Normal wear and tear is never deductible. Repairs must be real and reasonably priced; a landlord cannot charge you for repainting a whole apartment because of a few nail holes."] },
      { h: "4. Send a written demand", p: ["A demand letter that names the statute, states the amount, sets a deadline and goes by certified mail changes the conversation. In New York it reminds the landlord that the right to keep any of the deposit was forfeited; in New Jersey it reminds them that the court will double the amount. Many landlords pay within the deadline."] },
      { h: "5. Know the remedies", p: ["New York: the full deposit, plus up to twice the deposit in punitive damages for a willful violation. New Jersey: double the amount withheld, plus court costs and often attorney's fees."] },
      { h: "6. Get help without paying upfront", p: ["Aravana Law reviews deposit claims online, signs you up with a limited-scope retainer and sends the demand letter on the firm's letterhead. The fee is a percentage of what is recovered; nothing is owed if nothing comes back."] },
    ],
  },
];

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug);
