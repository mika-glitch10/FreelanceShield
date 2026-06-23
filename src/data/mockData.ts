import type { AnalysisResult, PastContract } from '../types';

export const mockDocumentText = `FREELANCE DESIGN SERVICES AGREEMENT

This Freelance Design Services Agreement ("Agreement") is entered into as of June 15, 2026 ("Effective Date"), by and between Pixel Perfect Studios LLC, a Delaware limited liability company ("Client"), and Alex Rivera, an individual freelance designer ("Freelancer").

ARTICLE 1 – SCOPE OF SERVICES

1.1 Services. Freelancer shall provide the following design services ("Services"):
(a) Brand identity system including logo design, color palette, and typography selection;
(b) Website UI/UX design for up to twelve (12) pages;
(c) Social media asset templates in ten (10) formats;
(d) Comprehensive style guide document in PDF format.

1.2 Project Timeline. Freelancer shall complete all deliverables no later than September 30, 2026. Time is of the essence.

ARTICLE 2 – COMPENSATION

2.1 Project Fee. Client shall pay Freelancer a total project fee of Eighteen Thousand Five Hundred Dollars ($18,500 USD).

2.2 Payment Terms. Client shall remit payment within sixty (60) days of invoice receipt. Invoices shall be submitted upon completion of each milestone.

ARTICLE 3 – INTELLECTUAL PROPERTY

3.1 Work for Hire. All work product created under this Agreement shall be considered a work-for-hire and all intellectual property rights, including copyrights, trademarks, and any derivative works, shall vest exclusively in the Client upon payment of all fees due hereunder.

3.2 Portfolio Rights. Freelancer shall have no right to display, publish, or reference the work product without prior written consent from Client.

ARTICLE 4 – REVISIONS

4.1 Revision Policy. Client may request unlimited revisions until fully satisfied with the final deliverable at no additional charge to Client.

ARTICLE 5 – CONFIDENTIALITY

5.1 Confidential Information. Freelancer agrees to keep all Client information strictly confidential.

ARTICLE 6 – NON-COMPETE

6.1 Non-Compete. Freelancer agrees not to solicit, work for, or provide similar services to any competitor of Client within twelve (12) months after termination of this Agreement.

ARTICLE 7 – INDEMNIFICATION

7.1 Indemnification. Freelancer shall indemnify and hold harmless Client from any claims, damages, or liabilities arising out of Freelancer's services.

ARTICLE 8 – TERMINATION

8.1 Termination for Convenience. Either party may terminate this Agreement with fourteen (14) days written notice.

ARTICLE 9 – GOVERNING LAW

9.1 This Agreement shall be governed by the laws of the State of Delaware.`;

export const mockAnalysis: AnalysisResult = {
  pass1: {
    contract_type: 'Freelance Design Services Agreement',
    parties: ['Pixel Perfect Studios LLC', 'Alex Rivera'],
    effective_date: 'June 15, 2026',
    jurisdiction: 'Delaware',
    governing_law: 'State of Delaware Law',
    clause_count: 6,
    structure_summary: 'Freelance design services contract covering branding, website UI/UX, and social templates with strict Delaware governing law.'
  },
  pass2: {
    clauses: [
      {
        clause_id: 'C1',
        clause_title: 'Unlimited Revision Policy',
        original_text: 'Client may request unlimited revisions until fully satisfied with the final deliverable at no additional charge to Client.',
        simplified_explanation: 'The client can demand unlimited unpaid revisions indefinitely, trapping you in endless work.',
        risk_level: 'HIGH',
        risk_score: 8,
        reasoning: 'Uncapped feedback leads to scope creep and dilutes your effective hourly rate on a fixed-fee project.',
        suggested_fix: 'Limit to 3 rounds of consolidated feedback per deliverable. Additional rounds billed at $150/hour.'
      },
      {
        clause_id: 'C2',
        clause_title: 'Work-for-Hire IP Transfer',
        original_text: 'All work product created under this Agreement shall be considered a work-for-hire and all intellectual property rights, including copyrights, trademarks, and any derivative works, shall vest exclusively in the Client upon payment of all fees due hereunder.',
        simplified_explanation: 'The client owns all your work product, but only after they pay you. However, portfolio display rights are restricted.',
        risk_level: 'MEDIUM',
        risk_score: 6,
        reasoning: 'The wording requires payment before transfer, which is good. But it lacks clear carve-outs for portfolio rights.',
        suggested_fix: 'Retain the right to display completed work in your portfolio. Add: "Freelancer retains the right to display completed work as a portfolio sample after a 6-month confidentiality period."'
      },
      {
        clause_id: 'C3',
        clause_title: '12-Month Non-Compete Clause',
        original_text: 'Freelancer agrees not to solicit, work for, or provide similar services to any competitor of Client within twelve (12) months after termination of this Agreement.',
        simplified_explanation: 'You cannot work for any competitor of the client in digital design or branding for a full year after the contract ends.',
        risk_level: 'CRITICAL',
        risk_score: 10,
        reasoning: 'Industry-wide non-compete clauses for freelancers are highly restrictive, impair your ability to earn a living, and are typically legally unenforceable.',
        suggested_fix: 'Remove this clause entirely, or narrow it to a short non-solicitation of clients.'
      },
      {
        clause_id: 'C4',
        clause_title: 'Net-60 Payment Terms',
        original_text: 'Client shall remit payment within sixty (60) days of invoice receipt. Invoices shall be submitted upon completion of each milestone.',
        simplified_explanation: 'You must wait 60 days to get paid after submitting an invoice, with no deposit or late fees specified.',
        risk_level: 'HIGH',
        risk_score: 8,
        reasoning: 'Net-60 terms strain cash flow on an $18,500 contract. There is no protection if the client pays late.',
        suggested_fix: 'Change payment terms to Net-30 or Net-14 days. Request a 30% upfront deposit and add 1.5% interest per month for late payments.'
      },
      {
        clause_id: 'C5',
        clause_title: 'Unilateral Indemnification',
        original_text: 'Freelancer shall indemnify and hold harmless Client from any claims, damages, or liabilities arising out of Freelancer\'s services.',
        simplified_explanation: 'You agree to cover all of the client\'s losses and legal fees if any third party sues them over your work.',
        risk_level: 'HIGH',
        risk_score: 7,
        reasoning: 'Unilateral indemnification exposes you to uncapped financial risk. Indemnity should be mutual and capped at the contract value.',
        suggested_fix: 'Make indemnification mutual: "Each party shall indemnify the other..." and cap your total liability at the total fees paid.'
      },
      {
        clause_id: 'C6',
        clause_title: 'Governing Law – Delaware (Non-Resident)',
        original_text: 'This Agreement shall be governed by the laws of the State of Delaware.',
        simplified_explanation: 'Any legal issues will be handled under Delaware law, requiring Delaware-licensed counsel if a dispute arises.',
        risk_level: 'LOW',
        risk_score: 3,
        reasoning: 'Delaware is standard for corporate clients, but inconvenient for remote freelancers based elsewhere.',
        suggested_fix: 'Propose your home state governing law, or add a clause for remote mediation/arbitration.'
      }
    ],
    missing_protections: [
      {
        protection: 'Late Payment Penalties',
        explanation: 'No interest rate or penalty is defined for payments made after the Net-60 deadline.'
      },
      {
        protection: 'Portfolio Rights Carve-out',
        explanation: 'The contract forbids portfolio display without prior written consent, restricting self-promotion.'
      }
    ],
    conflicts: []
  },
  pass3: {
    final_decision: 'NEGOTIATE',
    letter_grade: 'D',
    percentage_score: 38,
    verdict: 'This contract contains multiple high-risk clauses (unlimited revisions, non-compete) that strongly favor the client.',
    risk_breakdown: {
      LOW: 17,
      MEDIUM: 17,
      HIGH: 50,
      CRITICAL: 16
    },
    top_priority_actions: [
      'Demand removal or replacement of the 12-Month Non-Compete Clause.',
      'Limit the Unlimited Revision Policy to 3 rounds of feedback.',
      'Negotiate Net-60 Payment terms down to Net-30 and ask for a deposit.'
    ]
  },
  // Backward compatibility
  metadata: {
    parties: 'Pixel Perfect Studios LLC (Client) & Alex Rivera (Freelancer)',
    effective_date: 'June 15, 2026 — Deadline: September 30, 2026',
    compensation: '$18,500 USD total. Net-60 payment upon invoice receipt.',
  },
  deliverables: [
    'Brand identity system: logo, color palette, typography',
    'Website UI/UX design for up to 12 pages',
    'Social media asset templates in 10 formats',
    'Comprehensive style guide document (PDF)',
  ],
  red_flags: [
    {
      clause_title: 'Unlimited Revision Policy',
      risk_level: 'HIGH',
      plain_language_explanation:
        'The client can demand unlimited unpaid revisions indefinitely. There is no revision cap, no timeline, and no additional compensation. This is an open-ended obligation that can trap you in endless unpaid work.',
      recommended_fix:
        'Limit to 3 rounds of consolidated feedback per deliverable, included in the fee. Additional rounds billed at your hourly rate.',
    },
    {
      clause_title: 'Work-for-Hire IP Transfer + Portfolio Rights',
      risk_level: 'HIGH',
      plain_language_explanation:
        'All work product created under this Agreement shall be considered a work-for-hire and all intellectual property rights shall vest exclusively in the Client upon payment.',
      recommended_fix:
        'Retain portfolio display rights with attribution. Add: "Freelancer retains the right to display completed work as a portfolio sample after a 6-month confidentiality period."',
    },
    {
      clause_title: '12-Month Non-Compete Clause',
      risk_level: 'HIGH',
      plain_language_explanation:
        'You cannot work for any company in digital design, branding, or web development for 12 months after the contract ends. This covers virtually your entire industry.',
      recommended_fix:
        'Remove entirely, or replace with a narrow non-solicitation clause limited to the client\'s 3 named direct competitors.',
    },
  ],
  counter_offer_email: `Subject: Re: Freelance Design Services Agreement – Proposed Revisions

Hi [Client Contact Name],

Thank you for sending over the agreement — I'm genuinely excited about the project and the opportunity to work with your team. I've reviewed the contract carefully and would like to propose a few targeted revisions to ensure we have a fair foundation for a productive collaboration.

**1. Revision Policy (Section 4.1)**
"Unlimited revisions" isn't sustainable for a project of this scope and timeline. I'd like to propose: *3 rounds of consolidated, written feedback per deliverable, included in the project fee. Additional revision rounds will be billed at $150/hour.*

**2. Payment Terms (Section 2.2)**
Net-60 creates significant cash flow challenges on a project of this size. I'd like to propose: *50% deposit ($9,250 USD) due upon contract signing, with the remaining 50% due within 14 days of final delivery.*

These revisions are standard professional protections and I believe they create a stronger, more sustainable agreement for both parties.

Thank you for your understanding.

Best regards,
Alex Rivera`,
};

export const mockPastContracts: PastContract[] = [
  {
    id: '1',
    filename: 'TechCorp_Dev_Agreement.pdf',
    analyzedAt: '2026-05-18',
    riskScore: 72,
    clientName: 'TechCorp Inc.',
    letterGrade: 'D',
    decision: 'NEGOTIATE'
  },
  {
    id: '2',
    filename: 'StartupXYZ_Content_Contract.docx',
    analyzedAt: '2026-05-02',
    riskScore: 38,
    clientName: 'StartupXYZ',
    letterGrade: 'B',
    decision: 'SIGN'
  },
  {
    id: '3',
    filename: 'GlobalMedia_Copywriting.pdf',
    analyzedAt: '2026-04-15',
    riskScore: 55,
    clientName: 'Global Media Group',
    letterGrade: 'C',
    decision: 'NEGOTIATE'
  },
  {
    id: '4',
    filename: 'DesignAgency_Retainer.pdf',
    analyzedAt: '2026-03-29',
    riskScore: 21,
    clientName: 'Creative Agency Co.',
    letterGrade: 'A',
    decision: 'SIGN'
  },
];

export const jurisdictions = [
  { value: 'california', label: 'California, USA' },
  { value: 'new_york', label: 'New York, USA' },
  { value: 'texas', label: 'Texas, USA' },
  { value: 'florida', label: 'Florida, USA' },
  { value: 'india', label: 'India' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'canada', label: 'Canada' },
  { value: 'australia', label: 'Australia' },
];
