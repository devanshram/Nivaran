export type BlogCategory =
  | 'Health Insurance Claims'
  | 'Claim Rejection'
  | 'Know Your Rights'
  | 'Claim Process'
  | 'Cashless vs Reimbursement';

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  date: string;
  author: string;
  category: BlogCategory;
  content: string;
  readingTime: string;
  image?: string;
  imageAlt?: string;
}

export function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200;
  const noOfWords = content.split(/\s/g).length;
  const minutes = Math.ceil(noOfWords / wordsPerMinute);
  return `${minutes} min read`;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'health-insurance-claim-process-india',
    title: 'Health Insurance Claim Process in India: A Complete Guide',
    seoTitle: 'Health Insurance Claim Process in India: A Complete Step-by-Step Guide',
    description:
      'Understand how health insurance claims work in India — cashless claims, reimbursement claims, required documentation, insurer queries, and how to follow up effectively.',
    keywords: [
      'health insurance claim process India',
      'how to claim health insurance India',
      'cashless health insurance claim',
      'reimbursement health insurance claim',
      'health insurance claim documentation',
      'health insurance claim steps',
      'health insurance claim follow-up',
      'TPA health insurance India',
      'health insurance claim guide',
    ],
    date: '2024-09-15',
    author: 'Nivaran Editorial Team',
    category: 'Claim Process',
    image: '/images/hero_family.jpg',
    imageAlt: 'Family reviewing health insurance claim documents at home',
    content: `
<h2>Understanding Health Insurance Claims</h2>
<p>A health insurance claim is a formal request to your insurer to reimburse or directly pay for medical expenses covered under your policy. In India, health insurance claims are broadly of two types: cashless claims and reimbursement claims. Understanding the difference — and the process for each — can make a significant difference in how smoothly your claim is handled.</p>

<h2>Cashless Health Insurance Claims</h2>
<p>A cashless claim allows you to receive treatment at a network hospital without paying the bills yourself. Instead, the insurer or TPA (Third Party Administrator) settles the bills directly with the hospital.</p>

<h3>How the cashless process works</h3>
<p>When you are admitted to a network hospital, the hospital's insurance desk coordinates with your insurer or TPA. For planned hospitalisations, the process typically begins a few days before admission. For emergency hospitalisations, it is initiated at the time of admission.</p>
<p>The hospital submits a pre-authorisation request to the TPA with your policy details and the estimated treatment plan. The TPA reviews this and either approves, partially approves, or queries the request. If approved, treatment proceeds under cashless coverage up to the authorised amount.</p>

<h3>Common issues with cashless claims</h3>
<p>Pre-authorisation requests are sometimes denied if the hospital is not networked with your specific TPA, if the treatment type requires additional justification, or if there are documentation gaps. In these cases, you may need to switch to a reimbursement process or provide additional medical information.</p>

<h2>Reimbursement Health Insurance Claims</h2>
<p>A reimbursement claim is submitted after you have already paid the hospital bills. You pay the hospital directly and then claim the amount from the insurer. This is the standard process for non-network hospitals or when cashless is not available.</p>

<h3>Documents typically required for reimbursement claims</h3>
<p>While exact requirements vary by insurer and claim type, you will generally need to provide:</p>
<ul>
<li>Completed claim form (signed by you and the treating doctor)</li>
<li>Original hospital bills and payment receipts</li>
<li>Discharge summary</li>
<li>Doctor's prescription and investigation reports</li>
<li>Policy document copy and photo ID</li>
<li>Bank account details for reimbursement</li>
</ul>
<p>Some insurers may ask for additional documents depending on the nature of the hospitalisation. It is important to retain all originals.</p>

<h2>Insurer Queries and Deficiency Notices</h2>
<p>After submitting a claim, the insurer may raise a query or issue a deficiency notice requesting additional documents or clarification. This does not mean your claim is rejected — it means the insurer needs more information before processing it.</p>
<p>Responding to queries completely and promptly is important, as incomplete responses can delay or complicate the claim process. If you are unsure what is being asked, it is worth clarifying with the insurer or TPA before submitting a response.</p>

<h2>Claim Status and Follow-Up</h2>
<p>After submitting your claim documents, you can typically track the status through the insurer's portal, mobile app, or by contacting their customer service. If you have not received an update within the expected timeline, following up directly with the insurer or TPA is a reasonable step.</p>
<p>Insurers are generally required to process claims within specific timelines under IRDAI regulations. If a cashless claim pre-authorisation is not responded to within the specified time, or if a reimbursement claim is not settled or rejected within 30 days of receiving complete documents, you may be entitled to raise a grievance.</p>

<h2>Common Mistakes to Avoid</h2>
<p>The most frequent issues that delay or complicate health insurance claims include submitting incomplete documentation, not understanding the specific requirements of your policy (such as sub-limits or waiting periods), and not following up appropriately after submission. Reading your policy document carefully before a hospitalisation — not after — is the most effective way to avoid surprises.</p>

<h2>When to Seek Assistance</h2>
<p>Health insurance claim processes can be confusing, especially when multiple documents are involved, the insurer raises queries you are not sure how to answer, or you are managing a claim immediately after a difficult hospitalisation. Assistance services like Nivaran exist specifically to help individuals manage this process — from organising documents to coordinating with the insurer and following up until the claim is resolved.</p>
    `,
    readingTime: '7 min read',
  },
  {
    slug: 'health-insurance-claim-rejected-deducted',
    title: 'Health Insurance Claim Rejected or Deducted? Here\'s What You Can Do',
    seoTitle: 'Health Insurance Claim Rejected or Deducted? Understanding Your Options',
    description:
      'If your health insurance claim was rejected or settled for less than expected, understand the common reasons, what the insurer\'s explanation means, and the steps you can take.',
    keywords: [
      'health insurance claim rejected India',
      'health insurance claim deduction',
      'insurance claim rejection reasons',
      'health claim partial settlement',
      'insurance claim rejected what to do',
      'health insurance claim deduction review',
      'insurance claim grievance India',
      'health insurance exclusion',
      'insurer claim query response',
    ],
    date: '2024-10-01',
    author: 'Nivaran Editorial Team',
    category: 'Claim Rejection',
    image: '/images/about_consultation.jpg',
    imageAlt: 'Insurance advisor reviewing claim rejection documentation with a client',
    content: `
<h2>Understanding a Claim Rejection or Deduction</h2>
<p>Receiving a health insurance claim rejection or a settlement that is lower than expected is understandably frustrating — particularly when you have already dealt with a hospitalisation. Before deciding on the next steps, it helps to understand exactly what has happened and why.</p>

<p>A claim rejection means the insurer has declined to pay the claim. A claim deduction means the insurer has approved part of the claim but applied deductions, resulting in a settlement lower than the total billed amount. Both outcomes may feel similar, but the appropriate response depends on the specific reason stated by the insurer.</p>

<h2>Reading the Rejection or Settlement Letter</h2>
<p>The first step is to carefully read the rejection or settlement explanation letter from the insurer. This document should explain the reason for rejection or the basis for any deductions. Common reasons include policy exclusions, waiting period provisions, missing or incomplete documents, sub-limit applications, or a determination that the treatment was not covered under your policy's terms.</p>
<p>Understanding this explanation is important before taking any further action, because the appropriate response depends on the specific reason given.</p>

<h2>Common Reasons for Claim Rejection</h2>

<h3>Pre-existing condition exclusions</h3>
<p>Many health policies have waiting periods for pre-existing conditions. If a condition was present before the policy inception and the required waiting period has not been completed, the related claim may be excluded. The insurer's position on this should be explained in the rejection letter.</p>

<h3>Policy exclusions</h3>
<p>Health insurance policies contain a list of conditions, treatments, or circumstances that are not covered. These exclusions vary by policy. It is worth reviewing your policy document to check whether the treatment in question falls within any stated exclusion.</p>

<h3>Documentation issues</h3>
<p>A claim may be rejected or put on hold if the insurer considers the documentation insufficient. This may include missing doctor reports, incomplete discharge summaries, or absence of required investigation reports. In these cases, it may be possible to provide the requested documents and reopen the claim.</p>

<h3>Non-disclosure or misrepresentation</h3>
<p>If the insurer believes that relevant health information was not disclosed at the time of policy purchase, they may decline the claim on this basis. If you believe the non-disclosure allegation is incorrect, reviewing the basis for this determination is the appropriate step.</p>

<h2>Common Reasons for Claim Deductions</h2>

<h3>Room rent sub-limits</h3>
<p>Many health policies cap the room rent at a specific amount or a percentage of the sum insured. If the actual room rent exceeds this cap, the insurer may apply proportionate deductions to other related expenses as well, based on the room rent ratio. This is a common source of deductions that policyholders are often unaware of.</p>

<h3>Non-medical expenses</h3>
<p>Certain items on hospital bills — such as consumables, attendant charges, or administrative fees — may not be covered under the policy and can be deducted from the reimbursement.</p>

<h3>Sub-limits on procedures</h3>
<p>Some policies place caps on specific procedures (such as cataract surgery, maternity benefits, or specific surgeries). If the billed amount exceeds the sub-limit, only the capped amount is reimbursable.</p>

<h2>What You Can Do</h2>

<h3>Review the rejection against your policy</h3>
<p>Compare the insurer's stated reason against the relevant provisions in your policy document. If you believe the reason is inconsistent with your policy terms, that is a starting point for pursuing the matter further.</p>

<h3>Request a review or submit additional documents</h3>
<p>If the rejection or deduction was based on missing documentation or a misunderstanding, you may be able to submit the relevant documents and request a review. Contact the insurer's claims department or TPA to understand whether this is possible in your specific situation.</p>

<h3>Raise a grievance with the insurer</h3>
<p>Every insurer in India is required by IRDAI regulations to have a grievance redressal mechanism. If you believe the rejection or deduction is unjustified based on your policy terms, you can formally raise a grievance with the insurer's grievance officer.</p>

<h3>Escalate to IRDAI or the Insurance Ombudsman</h3>
<p>If you are unsatisfied with the insurer's response to your grievance, you may escalate the matter to the IRDAI's Bima Bharosa portal or the Insurance Ombudsman. The Ombudsman scheme provides a free, independent mechanism for resolving insurance disputes.</p>

<h2>An Important Note</h2>
<p>Not every claim rejection can be reversed. Whether further action is appropriate depends on your specific policy terms, the reason for rejection, and the evidence available. The steps described above are intended to help you understand the situation and explore whether any recourse is available — not to guarantee a particular outcome.</p>
    `,
    readingTime: '8 min read',
  },
  {
    slug: 'cashless-vs-reimbursement-health-insurance-claims',
    title: 'Cashless vs Reimbursement Health Insurance Claims: What\'s the Difference?',
    seoTitle: 'Cashless vs Reimbursement Health Insurance Claims: Key Differences Explained',
    description:
      'Understand the key differences between cashless and reimbursement health insurance claims in India — how each works, when to use which, and what documentation you need.',
    keywords: [
      'cashless vs reimbursement health insurance claim',
      'cashless health insurance India',
      'reimbursement health insurance claim India',
      'health insurance claim types India',
      'network hospital cashless claim',
      'health insurance claim documentation India',
      'TPA health insurance cashless',
      'health insurance reimbursement process',
      'cashless hospitalisation India',
    ],
    date: '2024-10-15',
    author: 'Nivaran Editorial Team',
    category: 'Cashless vs Reimbursement',
    image: '/images/claim_settlement_relief.jpg',
    imageAlt: 'Person reviewing health insurance claim documents and policy information',
    content: `
<h2>The Two Types of Health Insurance Claims in India</h2>
<p>When you need to use your health insurance, you will generally be dealing with one of two claim types: a cashless claim or a reimbursement claim. Understanding how each works — and when each applies — can help you navigate the process more confidently.</p>

<h2>What is a Cashless Claim?</h2>
<p>A cashless claim is one where the insurer or TPA (Third Party Administrator) settles the hospital bill directly with the hospital, so you do not need to pay upfront and then claim back the amount. The settlement happens between the hospital and the insurer, subject to your policy coverage.</p>

<h3>When is cashless available?</h3>
<p>Cashless claims are only available at hospitals that are part of your insurer's network. Your insurer maintains a list of network hospitals, which is available on their website or through their customer service team. If you are admitted to a non-network hospital, cashless is generally not available.</p>

<h3>How the cashless process works</h3>
<p>For a planned hospitalisation, you would typically notify the insurer or TPA before admission and submit the necessary details so that a pre-authorisation can be obtained. For an emergency admission, the process is initiated at the hospital's insurance desk as soon as practically possible after admission.</p>
<p>The hospital submits a pre-authorisation request to the TPA, which reviews the request and approves or queries it. Once approved, the hospital proceeds with treatment under the authorised coverage. At discharge, the settlement of covered expenses is handled between the hospital and the TPA, and you pay only the amounts that are not covered under your policy (such as co-payments, excluded items, or amounts exceeding sub-limits).</p>

<h3>Advantages of cashless claims</h3>
<p>The main advantage is that you do not need to arrange large amounts of money upfront. This is particularly helpful during medical emergencies. The documentation process is also often managed with hospital support.</p>

<h3>Limitations and common challenges</h3>
<p>The hospital must be a network hospital for your specific insurer and TPA. Pre-authorisation can sometimes be delayed or queried, which may cause uncertainty. The amount authorised may differ from the final billing. And post-discharge, there may be additional claims for expenses not covered under cashless.</p>

<h2>What is a Reimbursement Claim?</h2>
<p>A reimbursement claim is one where you pay the hospital bills yourself and then claim the amount from the insurer after discharge. This process applies when you have been treated at a non-network hospital, when cashless was not available, or when there are expenses not covered under cashless that you are claiming separately.</p>

<h3>How the reimbursement process works</h3>
<p>After discharge, you collect all original bills, receipts, and medical documents from the hospital. You then fill out the insurer's claim form and submit it along with the required documents to the insurer or TPA within the specified time limit (typically 15–30 days after discharge, though this varies by policy).</p>
<p>The insurer reviews the documents, may raise queries if additional information is needed, and then processes the claim according to your policy coverage. The approved reimbursement amount is transferred to your bank account.</p>

<h3>Documents commonly required for reimbursement</h3>
<p>While requirements vary by insurer and claim type, the following are typically needed:</p>
<ul>
<li>Completed and signed claim form</li>
<li>Original hospital bills, receipts, and pharmacy invoices</li>
<li>Discharge summary</li>
<li>Doctor's notes, prescriptions, and investigation reports</li>
<li>Pre-admission and post-discharge consultation records (if applicable)</li>
<li>Policy copy and identity proof</li>
<li>Bank account details</li>
</ul>
<p>Submitting complete and organised documentation from the start helps avoid unnecessary queries and delays.</p>

<h2>Choosing Between Cashless and Reimbursement</h2>
<p>In most cases, the choice is determined by the hospital rather than by you. If you are admitted to a network hospital, cashless is generally available and preferable if you can avoid large out-of-pocket payments upfront. If you are treated at a non-network hospital, reimbursement is the applicable route.</p>
<p>For planned procedures, it is worth checking whether your preferred hospital is networked with your insurer before admission. For emergencies, the priority is the appropriate treatment — the claim process can be navigated afterwards.</p>

<h2>Common Challenges in Both Processes</h2>
<p>Both cashless and reimbursement claims involve coordination with the insurer or TPA, and both can involve queries, documentation requirements, and follow-up. Some of the most common challenges include:</p>
<ul>
<li>Pre-authorisation delays or queries for cashless claims</li>
<li>Incomplete documentation in reimbursement submissions</li>
<li>Uncertainty about what documents are needed</li>
<li>Not understanding sub-limits, exclusions, or deductions until the settlement is received</li>
<li>Difficulty following up with the insurer or TPA during the process</li>
</ul>

<h2>How Assistance Can Help</h2>
<p>Navigating a health insurance claim — particularly at a stressful time — involves managing multiple documents, responding to insurer queries, and following up until the process concludes. Assistance services can help organise the process, clarify what is being asked, and manage the coordination so that you can focus on recovery.</p>
    `,
    readingTime: '7 min read',
  },
  // Keep existing posts
  {
    slug: 'health-insurance-claim-rejected',
    title: 'What to Do When Your Health Insurance Claim Gets Rejected',
    seoTitle: 'Health Insurance Claim Rejected? Steps to Take in India',
    description:
      'Learn the common reasons for health insurance claim rejections and the steps you can take to understand and address the situation.',
    keywords: ['health insurance claim rejection India', 'claim rejected insurance', 'insurance appeal India'],
    date: '2023-10-01',
    author: 'Nivaran Editorial Team',
    category: 'Claim Rejection',
    content: `
<h2>Understanding Why Your Claim Was Rejected</h2>
<p>Having a health insurance claim rejected when you are already dealing with a medical situation is genuinely difficult. The first step is to carefully review the rejection letter provided by the insurer, which should explain the reason for the decision.</p>

<h2>Common Reasons for Rejection</h2>
<p>Claims are rejected for various reasons including policy exclusions, waiting period provisions, missing documentation, or determination that the treatment does not fall within the covered benefits. Understanding the specific reason stated by your insurer is essential before taking any next steps.</p>

<h2>What You Can Do</h2>
<p>If you believe the rejection is inconsistent with your policy terms, you can review the relevant policy provisions, raise a grievance with the insurer's grievance cell, and if necessary, escalate to the IRDAI or Insurance Ombudsman. The appropriate steps depend on the specific circumstances of your claim.</p>
    `,
    readingTime: '4 min read',
  },
  {
    slug: 'understanding-insurance-ombudsman',
    title: 'Understanding the Insurance Ombudsman: Your Free Dispute Resolution Option',
    seoTitle: 'Insurance Ombudsman India: Free Health Insurance Dispute Resolution',
    description:
      'Discover how the Insurance Ombudsman scheme in India works and how it can help resolve health insurance disputes.',
    keywords: ['insurance ombudsman India', 'health insurance dispute India', 'IRDAI complaint process India'],
    date: '2023-09-20',
    author: 'Nivaran Editorial Team',
    category: 'Know Your Rights',
    content: `
<h2>What is the Insurance Ombudsman?</h2>
<p>The Insurance Ombudsman scheme was established by the Government of India to provide policyholders with an independent, free mechanism for resolving insurance disputes. It covers health, life, and general insurance complaints.</p>

<h2>When Can You Approach the Ombudsman?</h2>
<p>Before approaching the Ombudsman, you must first raise a formal grievance with your insurance company. If the company does not resolve your complaint within 30 days, or if you are unsatisfied with their response, you may approach the Ombudsman.</p>

<h2>The Process</h2>
<p>The Ombudsman provides a free, relatively quick alternative to court proceedings. Awards by the Ombudsman are binding on the insurer if accepted by the policyholder. The process is designed to be accessible and does not require legal representation, though assistance with documentation can be helpful.</p>
    `,
    readingTime: '4 min read',
  },
  {
    slug: 'how-short-settling-works',
    title: 'Health Insurance Claim Deductions: Understanding Short-Settlement',
    seoTitle: 'Health Insurance Claim Deductions and Short-Settlement Explained',
    description:
      'What is health insurance short-settlement? Understand why insurers apply deductions and what you can do to review your claim settlement.',
    keywords: ['health insurance deduction India', 'claim short settlement', 'insurance partial payment India'],
    date: '2023-09-10',
    author: 'Nivaran Editorial Team',
    category: 'Claim Rejection',
    content: `
<h2>What is Short-Settlement in Health Insurance?</h2>
<p>A short-settlement occurs when an insurance company approves your health insurance claim but pays less than the total claimed amount. The insurer applies deductions based on policy terms such as room rent sub-limits, non-medical expense exclusions, or co-payment clauses.</p>

<h2>Understanding the Deductions</h2>
<p>Insurers are required to explain deductions in the settlement communication. Common deductions include room rent sub-limit adjustments (which can affect related charges proportionately), exclusions for consumables or administrative charges, and co-payment deductions as specified in your policy.</p>

<h2>Reviewing Your Settlement</h2>
<p>If you receive a lower settlement than expected, review the explanation against your policy document. If you believe a deduction is inconsistent with your policy terms, you can raise a grievance with the insurer. Accepting the payment does not necessarily mean you have waived your right to dispute it, but taking prompt action is advisable.</p>
    `,
    readingTime: '4 min read',
  },
];

// Compute reading times
BLOG_POSTS.forEach((post) => {
  if (!post.readingTime) {
    post.readingTime = calculateReadingTime(post.content);
  }
});

export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.category === category);
}
