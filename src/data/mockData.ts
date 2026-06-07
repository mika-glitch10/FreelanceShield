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
      clause_title: 'Work-for-Hire IP Transfer + No Portfolio Rights',
      risk_level: 'HIGH',
      plain_language_explanation:
        'All work becomes client property immediately upon payment, and you are explicitly barred from showing it in your portfolio without written consent. You lose all credit and reuse rights.',
      recommended_fix:
        'Retain portfolio display rights with attribution. Add: "Freelancer retains the right to display completed work as a portfolio sample after a 6-month confidentiality period."',
    },
    {
      clause_title: '12-Month Non-Compete Clause',
      risk_level: 'HIGH',
      plain_language_explanation:
        'You cannot work for any company in digital design, branding, or web development for 12 months after the contract ends. This covers virtually your entire industry and could destroy your income.',
      recommended_fix:
        'Remove entirely, or replace with a narrow non-solicitation clause limited to the client\'s 3 named direct competitors for 90 days maximum.',
    },
    {
      clause_title: 'Net-60 Payment Terms',
      risk_level: 'MEDIUM',
      plain_language_explanation:
        'You deliver work, then wait up to 60 days for payment. No upfront deposit is specified. This creates severe cash flow risk on an $18,500 project.',
      recommended_fix:
        'Counter with 50% deposit ($9,250) on signing, 50% due Net-14 on final delivery. Add a 1.5% monthly late payment fee.',
    },
    {
      clause_title: 'One-Sided Indemnification',
      risk_level: 'MEDIUM',
      plain_language_explanation:
        'Only you are required to cover the client\'s legal costs. There is no mutual obligation. If the client misuses your work and gets sued, you could be held liable.',
      recommended_fix:
        'Make indemnification mutual: "Each party shall indemnify the other…" and cap your total liability to the total fees paid under this contract.',
    },
    {
      clause_title: 'Governing Law – Delaware (Non-Resident)',
      risk_level: 'LOW',
      plain_language_explanation:
        'Disputes must be resolved under Delaware law. If you don\'t live there, any lawsuit requires you to engage Delaware-licensed counsel or travel.',
      recommended_fix:
        'Propose your home state as governing jurisdiction, or add remote arbitration via AAA or JAMS as the dispute resolution method.',
    },
  ],
  counter_offer_email: `Subject: Re: Freelance Design Services Agreement – Proposed Revisions

Hi [Client Contact Name],

Thank you for sending over the agreement — I'm genuinely excited about the project and the opportunity to work with your team. I've reviewed the contract carefully and would like to propose a few targeted revisions to ensure we have a fair foundation for a productive collaboration.

**1. Revision Policy (Section 4.1)**
"Unlimited revisions" isn't sustainable for a project of this scope and timeline. I'd like to propose: *3 rounds of consolidated, written feedback per deliverable, included in the project fee. Additional revision rounds will be billed at $150/hour.* This keeps us on schedule and ensures feedback is thorough and organized.

**2. Payment Terms (Section 2.2)**
Net-60 creates significant cash flow challenges on a project of this size. I'd like to propose: *50% deposit ($9,250 USD) due upon contract signing, with the remaining 50% ($9,250 USD) due within 14 days of final delivery acceptance.* I'm also adding a standard late payment clause of 1.5% per month on overdue balances.

**3. Intellectual Property & Portfolio Rights (Section 3)**
I'm happy to grant full commercial rights upon payment in full. However, I'd like to retain the non-exclusive right to display the completed, final work in my professional portfolio and as a sample of my work, with appropriate credit to your brand. I can honor a 6-month confidentiality period before any public display if preferred.

**4. Non-Compete Clause (Section 6.1)**
A 12-month industry-wide non-compete is extremely broad and would materially restrict my ability to operate as an independent professional. I respectfully request that this clause be removed entirely. If a non-solicitation provision is important to you, I'm open to a narrow clause preventing me from directly soliciting your named clients for a period of 90 days post-completion.

**5. Indemnification (Section 7.1)**
I'd like to make the indemnification clause mutual — each party indemnifies the other for their own actions — and cap my total liability under this agreement to the total fees paid hereunder.

These revisions are standard professional protections and I believe they create a stronger, more sustainable agreement for both parties. I'd love to connect for a brief call to discuss any questions.

Thank you for your understanding, and I look forward to moving forward.

Best regards,
[Your Name]
[Your Email] | [Your Phone]`,
};

export const mockPastContracts: PastContract[] = [
  {
    id: '1',
    filename: 'TechCorp_Dev_Agreement.pdf',
    analyzedAt: '2026-05-18',
    riskScore: 72,
    clientName: 'TechCorp Inc.',
  },
  {
    id: '2',
    filename: 'StartupXYZ_Content_Contract.docx',
    analyzedAt: '2026-05-02',
    riskScore: 38,
    clientName: 'StartupXYZ',
  },
  {
    id: '3',
    filename: 'GlobalMedia_Copywriting.pdf',
    analyzedAt: '2026-04-15',
    riskScore: 55,
    clientName: 'Global Media Group',
  },
  {
    id: '4',
    filename: 'DesignAgency_Retainer.pdf',
    analyzedAt: '2026-03-29',
    riskScore: 21,
    clientName: 'Creative Agency Co.',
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
