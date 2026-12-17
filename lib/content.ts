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

  {
    slug: "normal-wear-and-tear-security-deposit",
    title: "Can my landlord keep the deposit for normal wear and tear?",
    description: "No. In New York and New Jersey a landlord may deduct only for damage beyond ordinary wear and tear, unpaid rent and a few listed costs. What counts as wear and tear, what counts as damage, and how to push back on a padded deduction list.",
    date: "2026-12-10", state: "NY & NJ", minutes: 4,
    body: [
      { p: ["The most common deposit fight is not about whether the landlord can deduct, but what for. Both states draw the same line: the tenant pays for damage, the landlord absorbs the ordinary ageing of the apartment."] },
      { h: "What the landlord cannot charge you for", ul: ["Faded or scuffed paint, small nail or picture-hook holes.", "Carpet worn in walkways, minor marks on floors.", "Loose grout, worn caulk, a sticking door.", "Appliances that simply got old.", "Routine cleaning or repainting between tenants in the ordinary course."] },
      { h: "What the landlord can charge you for", ul: ["Large holes in walls, burns, pet stains, broken fixtures.", "Unpaid rent or utilities you agreed to pay.", "Removing furniture or trash you left behind.", "Repairs that go beyond what a normal tenancy causes."] },
      { h: "The New York rule", p: ["General Obligations Law section 7-108 limits deductions to nonpayment of rent, nonpayment of utility charges the lease makes you responsible for, damage beyond normal wear and tear, and the cost of moving and storing things you left. Anything else on the list is not a lawful deduction, and the landlord has to send the itemized statement within 14 days or lose the right to keep any of it."] },
      { h: "The New Jersey rule", p: ["The Security Deposit Act allows deductions for charges the landlord may lawfully claim under the lease, typically unpaid rent and damage beyond ordinary wear and tear, each listed on the itemized statement sent within 30 days. A landlord who pads the list risks a judgment for double the amount wrongly kept."] },
      { h: "How to push back", p: ["Ask for receipts or invoices for each item. Compare the charge to the age of the item: a 10-year-old carpet has little value left, so charging a full replacement is not reasonable. Send your objection in writing, by email and certified mail, with your move-out photos. If the landlord does not correct it, a demand letter from an attorney usually does."] },
    ],
  },
  {
    slug: "landlord-says-i-owe-more-than-the-deposit",
    title: "Landlord says I owe more than the deposit. What now?",
    description: "When a landlord keeps the whole deposit and sends a bill on top, the rules do not change: the deductions still have to be lawful, itemized and proven. What to check and how to respond.",
    date: "2026-12-05", state: "NY & NJ", minutes: 4,
    body: [
      { p: ["A bill for more than the deposit is meant to end the conversation. It usually should start one. The landlord still has to prove every dollar, and in both states the deadline and itemization rules apply to the deposit regardless of the size of the claim."] },
      { h: "First, check the basics", ul: ["Did the itemized statement arrive on time (14 days in New York, 30 days in New Jersey)? If not, the landlord has already lost the right to keep the deposit in New York, and faces double damages in New Jersey.", "Is each item a lawful deduction, or is it wear and tear dressed up as damage?", "Are there invoices, or just round numbers?", "Does the bill include rent for months after you left? The landlord has a duty to try to re-rent (New York Real Property Law section 227-e; New Jersey case law) and cannot simply charge you the balance of the lease."] },
      { h: "Respond in writing", p: ["Dispute the items you disagree with, one by one, and attach your evidence: move-out photos, the walk-through notes, texts with the landlord. Say plainly that you do not agree to the charges and that you expect the deposit returned. Keep a copy and send it by certified mail as well as email."] },
      { h: "Do not pay to make it go away", p: ["Paying the extra amount is often treated as agreeing with the whole list. If the landlord sues, you can raise your defenses and your own claim for the deposit in the same case. If the landlord does not sue, the bill is only a letter."] },
      { h: "When to get help", p: ["If the deposit is more than a few hundred dollars, or the landlord's list is clearly inflated, have an attorney send a demand that cites the statute. Landlords who send big bills often drop them once a law firm asks for the invoices."] },
    ],
  },
  {
    slug: "new-york-security-deposit-interest",
    title: "Security deposit interest in New York: are you owed money?",
    description: "In New York buildings with six or more units the deposit must sit in an interest-bearing account and the interest belongs to the tenant, less a 1% fee. How it works and how to ask for it.",
    date: "2026-11-28", state: "NY", minutes: 3,
    body: [
      { p: ["New York treats your deposit as your money held in trust, not the landlord's. General Obligations Law section 7-103 says it cannot be mixed with the landlord's own funds, and in larger buildings it has to earn interest for you."] },
      { h: "Who gets interest", ul: ["Buildings with six or more units: the deposit must be in an interest-bearing account at a New York bank, at the prevailing rate.", "The landlord may keep one percent of the deposit per year as an administrative fee; the rest of the interest is yours.", "You can choose to receive the interest yearly, have it applied to rent, or get it when you move out.", "Smaller buildings: interest is not required, but the deposit still cannot be commingled and must be returned in full."] },
      { h: "The landlord must tell you where it is", p: ["Within a reasonable time after you pay, the landlord must give you written notice of the bank's name and address and the amount deposited. If you never got that notice, ask for it in writing."] },
      { h: "What it is worth", p: ["On a typical New York City deposit the interest is modest, but it adds up over a multi-year tenancy, and a landlord who ignored the rule has often ignored the 14-day return rule too. Ask for the account statement when you ask for the deposit back; a demand letter can include both."] },
    ],
  },
  {
    slug: "new-jersey-deposit-notice-30-days",
    title: "My New Jersey landlord never told me where the deposit is kept",
    description: "New Jersey landlords must notify tenants in writing, within 30 days of receiving the deposit, of the bank, account type, interest rate and amount. If they never did, the Security Deposit Act gives you a remedy during the tenancy.",
    date: "2026-11-21", state: "NJ", minutes: 3,
    body: [
      { p: ["New Jersey's deposit law protects you from day one, not only at move-out. N.J.S.A. 46:8-19 requires the landlord to put the deposit in a separate interest-bearing account at a New Jersey bank and to tell you about it in writing."] },
      { h: "The notice you should have received", ul: ["The name and address of the bank or investment company.", "The type of account and the current interest rate.", "The amount deposited.", "Sent within 30 days of the landlord receiving your deposit, and again each year with the interest, or on any change of bank."] },
      { h: "If you never got it", p: ["Send the landlord a written notice that the deposit notice is missing. If the landlord does not comply within 30 days of your letter, the Act lets you give written notice that the deposit, plus 7% annual interest, is to be applied to your rent, and the landlord may not collect another deposit from you for the rest of the tenancy. Keep copies of both letters."] },
      { h: "Exceptions", p: ["Owner-occupied buildings with no more than two units are exempt unless you ask in writing for the Act to apply. The 30-day return rule and the itemized statement still apply to most tenancies."] },
      { h: "Why it matters at move-out", p: ["A landlord who never set up the account rarely returns the deposit on time either. The missing notice is strong evidence in a deposit claim and belongs in the demand letter."] },
    ],
  },
  {
    slug: "moved-out-early-security-deposit",
    title: "I moved out before the lease ended. Do I lose my deposit?",
    description: "Leaving early does not forfeit a security deposit by itself. The landlord may deduct rent actually owed, has a duty to try to re-rent, and still must send an itemized statement on time.",
    date: "2026-11-14", state: "NY & NJ", minutes: 4,
    body: [
      { p: ["Tenants who break a lease often assume the deposit is gone. It is not automatic. The deposit can be applied to rent you genuinely owe, but the landlord has to account for it, and cannot charge you for months the apartment was re-rented or could have been."] },
      { h: "The landlord's duty to re-rent", p: ["In New York, Real Property Law section 227-e (since 2019) requires a residential landlord to take reasonable steps to re-rent after a tenant leaves early; the tenant owes rent only until a new tenant starts or should have started. New Jersey courts have required the same since Sommer v. Kridel (1977). A landlord who leaves the apartment empty and bills you for the full term is not following the law."] },
      { h: "What you still owe", ul: ["Rent for the months before the apartment was re-rented, if the landlord made reasonable efforts.", "Reasonable costs of re-renting if the lease provides for them.", "Damage beyond ordinary wear and tear, as always."] },
      { h: "What you are still owed", ul: ["An itemized statement within the statutory deadline (14 days New York, 30 days New Jersey).", "The balance of the deposit after lawful deductions.", "In New York, the whole deposit if the statement never came on time."] },
      { h: "Protect yourself when leaving", p: ["Give written notice with your move-out date and forwarding address, return the keys with a receipt, take photos, and ask in writing when the apartment was re-rented. If the landlord keeps everything without an accounting, that is a claim."] },
    ],
  },
  {
    slug: "how-to-document-move-out-deposit",
    title: "How to document your move-out so you get the deposit back",
    description: "A deposit claim is won on evidence. A short move-out routine for New York and New Jersey tenants: the walk-through, photos, keys, forwarding address and the letters that start the clock.",
    date: "2026-11-07", state: "NY & NJ", minutes: 4,
    body: [
      { p: ["Landlords rarely argue with dated photos. Twenty minutes on the last day saves months of back-and-forth later. Here is the routine."] },
      { h: "Before you leave", ul: ["New York: the landlord must offer a walk-through inspection one to two weeks before you move out and give you a written list of what would be deducted, so you can fix it. Ask for it in writing if it is not offered.", "Clean, patch small nail holes, remove everything that is yours.", "Give written notice of your move-out date and your forwarding address. In New Jersey the landlord's 30 days run from the end of the tenancy; in New York the 14 days run from when you vacate."] },
      { h: "On the last day", ul: ["Photograph and video every room, inside closets and appliances, with the date showing. Email the files to yourself so the timestamp is preserved.", "Photograph the meter readings and the empty apartment with the door number visible.", "Return all keys and get a written or texted receipt, or photograph them on the counter with the time."] },
      { h: "After you leave", ul: ["Count the deadline and put it in your calendar.", "If nothing arrives, send a short written request for the deposit and the itemized statement, by email and certified mail.", "Keep every message from the landlord in one folder."] },
      { h: "If the deadline passes", p: ["You now have the facts a demand letter needs: the move-out date, the deadline, proof of condition and proof the landlord was asked. That is usually enough to get paid without court."] },
    ],
  },
  {
    slug: "nyc-small-claims-court-security-deposit",
    title: "Small claims court for a security deposit in New York City: how it works",
    description: "New York City Civil Court's small claims part hears deposit cases up to $10,000 without a lawyer. Filing, what to bring, what the judge can award, and when a demand letter is the better first step.",
    date: "2026-10-31", state: "NY", minutes: 4,
    body: [
      { p: ["If a New York landlord ignores a demand, small claims court is built for exactly this kind of case: a fixed amount, clear dates and a statute on your side."] },
      { h: "The basics", ul: ["Claims up to $10,000 in New York City (lower limits in some other courts in the state).", "File in the county where the landlord lives or does business; the fee is about $15 to $20.", "Evening sessions are available in the city, and you do not need a lawyer.", "The court mails the landlord notice of the hearing."] },
      { h: "What to bring", ul: ["Lease, proof of deposit payment, move-out date and key receipt.", "Your photos and video, printed or on a device.", "Your written requests for the deposit and any reply, with the certified mail receipts.", "A one-page timeline: paid deposit, moved out, 14 days passed, no statement, requests sent."] },
      { h: "What the judge can award", p: ["The deposit itself, and under General Obligations Law section 7-108 up to twice the deposit in punitive damages if the court finds the landlord willfully violated the statute, plus interest and costs. Judgments can be enforced against the landlord's bank account or property."] },
      { h: "Demand letter first", p: ["Most landlords pay when a law firm's letter cites the statute and sets a deadline, which is faster than a court date months away. Aravana Law's retainer covers the demand and negotiation; if the landlord still refuses, the attorney explains the court option and you decide."] },
    ],
  },
  {
    slug: "demand-letter-vs-suing-landlord-deposit",
    title: "Demand letter or lawsuit: which comes first for a withheld deposit?",
    description: "Why a formal demand letter citing the statute is almost always the first step in a New York or New Jersey deposit dispute, what it should contain, and when to move to court.",
    date: "2026-10-24", state: "NY & NJ", minutes: 3,
    body: [
      { p: ["You can sue a landlord for a deposit without any letter first. In practice a good demand letter resolves most cases faster and cheaper, and it makes the court case stronger if one is needed."] },
      { h: "What a demand letter does", ul: ["Shows the landlord that someone who knows the statute is now involved.", "States the exact amount, the deadline that was missed and the law that applies (GOL 7-108 in New York; N.J.S.A. 46:8-21.1 in New Jersey).", "Spells out the exposure: forfeiture and punitive damages in New York, double damages plus attorney's fees in New Jersey.", "Sets a date to pay and where to send the money.", "Creates a record that you tried to resolve it, which judges notice."] },
      { h: "What it should contain", ul: ["Your name, the address, the lease dates and the move-out date.", "The deposit amount and any interest owed.", "The statutory deadline and the fact that no itemized statement arrived (or that the deductions are improper, item by item).", "A response deadline of about 10 business days.", "Sent by certified mail, return receipt, with a copy by email."] },
      { h: "When to go to court", p: ["If the deadline passes with no payment or a refusal, the next step is small claims (New York) or the Special Civil Part (New Jersey). The letter and its receipt become exhibits. Aravana Law sends the demand on the firm's letterhead and handles the landlord's response; the retainer explains what happens if a lawsuit is needed."] },
    ],
  },
  {
    slug: "roommates-security-deposit-split",
    title: "Roommates and the security deposit: who gets it back?",
    description: "When several tenants sign one lease the deposit is owed to the tenants together. How landlords usually return it, how roommates settle it among themselves, and what to do when one roommate left early.",
    date: "2026-10-17", state: "NY & NJ", minutes: 3,
    body: [
      { p: ["Shared apartments produce shared deposits, and the law looks at the lease, not at who paid what to whom."] },
      { h: "How the landlord sees it", ul: ["One lease, several tenants: the deposit is one sum held for all of them, and the itemized statement and refund go to the tenants named on the lease, often as one check or one transfer.", "Separate leases for separate rooms: each tenant has their own deposit and their own claim.", "A roommate who was never on the lease has no claim against the landlord; their claim is against the roommate they paid."] },
      { h: "Settling it among yourselves", p: ["Agree in writing, ideally when you move in, who paid what share and how the refund will be split. At move-out, agree on who receives the landlord's payment and when they pass on each share. Keep the landlord's itemized statement so everyone sees the same numbers."] },
      { h: "When a roommate left early", p: ["If the lease continued with the remaining tenants, the deposit usually stays with the landlord until the lease ends; the departing roommate is paid out by the people who stayed or by the replacement roommate, not by the landlord. Put that in writing too."] },
      { h: "Bringing a claim", p: ["A demand letter can be sent on behalf of all tenants on the lease. If only one roommate wants to pursue it, the attorney will explain how the recovery is handled for the group."] },
    ],
  },
  {
    slug: "building-sold-who-owes-security-deposit",
    title: "The building was sold. Who owes my security deposit now?",
    description: "When a rental building changes hands in New York or New Jersey, the seller must transfer the deposits to the buyer and notify tenants, and the new owner becomes responsible. What the law requires and what to ask for.",
    date: "2026-10-10", state: "NY & NJ", minutes: 3,
    body: [
      { p: ["A sale does not make your deposit disappear. Both states have rules that move the obligation to the new owner and require the tenants to be told."] },
      { h: "New York", p: ["General Obligations Law section 7-105 requires the seller to transfer the deposits to the new owner within five days of the sale and to notify each tenant by registered or certified mail of the transfer and the new owner's name and address. Once the deposits are transferred, the new owner holds them under the same rules. A seller who fails to transfer or return them can face penalties, and a buyer who received the deposits or knew about them is responsible to the tenant."] },
      { h: "New Jersey", p: ["Under N.J.S.A. 46:8-20 and 46:8-21, the seller must turn the deposits over to the buyer and notify the tenants within five days, and the buyer then holds them under the Security Deposit Act. If the money was never turned over, the tenant may still look to the new owner, who in turn has a claim against the seller."] },
      { h: "What to do when you hear about a sale", ul: ["Ask the new owner in writing to confirm they received your deposit, the amount and the bank where it is held.", "Keep the original lease and your proof of payment; the new owner may not have good records.", "If you move out after the sale, send the deposit request to the new owner, with a copy to the old one if the transfer was never confirmed."] },
      { h: "If both owners point at each other", p: ["That is common and it is not your problem to sort out. A demand letter addressed to both, citing the transfer statute, usually produces the payment from whoever is holding the money."] },
    ],
  },
];

// newest first everywhere (home shows the first three)
ARTICLES.sort((a, b) => b.date.localeCompare(a.date));

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug);
