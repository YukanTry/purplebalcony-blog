// English versions of the cluster 1 guides: translations of the editorially approved Spanish text
// (src/content/guides.js), same structure and the same figures. Pending the client's review like the originals.
// Each one has its own slug under /en/agreement/; numbers inside components must match the Spanish ones.

import { IRS_PT_MAINLAND_2026 as IRS_2026 } from './irs.js';
import { IRC_PT_MAINLAND as IRC } from './irc.js';

const EXAMPLE_MARGINAL_RATE_PCT = IRS_2026.marginalRates[5][1];

const INVESTORS = 'https://www.purplebalcony.com/investors';
const LINKS = [
  { href: 'https://www.purplebalcony.com/', label: 'Discover our real estate model' },
  { href: 'https://blog.purplebalcony.com/en', label: 'Explore the investment guides' },
];
const CTA = [
  { href: INVESTORS, label: 'See the investment opportunities' },
  { href: 'https://www.purplebalcony.com/', label: 'Discover our investment model' },
  { href: 'https://blog.purplebalcony.com/en', label: 'Explore the Purple Balcony blog' },
];

export const GUIDES_EN = {
  3: {
    slug: 'what-the-agreement-must-include',
    title: 'Real estate profit-sharing agreement in Portugal',
    description: 'Find out what a real estate profit-sharing agreement (associação em participação) in Portugal must include, which clauses to check and how it works at Purple Balcony.',
    h1: 'Real estate profit-sharing agreement: what it must include',
    intro: [
      'Before you take part in a real estate project in Portugal, the profit-sharing agreement (associação em participação) tells you the terms of your contribution and how you will share in the results. It is worth checking the amount, how profits and losses are split, the liability limits, the length of the project and the information you will receive while it runs.',
      'Imagine you have found a home that is going to be renovated and you want to take part in the operation without buying the property yourself. The next step is to understand what the agreement that links your investment to that project says.',
      'At Purple Balcony, every investment has its own agreement, which you can read before transferring any money. Knowing the terms from the start helps you understand your role as an investor, how the operation will be managed and what the financial result will depend on. Signing an agreement does not guarantee that you will get your capital back.',
    ],
    sections: [
      {
        h: 'What Portuguese law requires to set up the agreement',
        p: [
          'The associação em participação is governed by articles 21 to 31 of Decree-Law 231/81 of 28 July, published in Portugal’s Diário da República.',
          'Article 23(1) does not require any special form for the agreement, except where the nature of the assets contributed demands it. For a cash contribution, such as those at Purple Balcony, that exception does not apply because of the nature of the contribution.',
          'Some terms deserve particular attention. Under article 23(2), clauses that exclude the investor from losses or establish unlimited liability can only be proved in writing. Article 24(4) requires a monetary value to be assigned to the contribution in the agreement.',
        ],
      },
      {
        h: 'The clauses worth checking before you invest',
        p: [
          'Check how much you must contribute and when, because a delay may suspend your rights unless agreed otherwise (art. 24(5)). Review how profits and losses are shared: if no criterion is set, the default rules of article 25(3) apply, which may lead to an even split.',
          'As a general rule, article 25(4) limits the share in losses to the value of the contribution, although a written clause can establish unlimited liability.',
          'Also check the purpose and length of the operation: article 27 provides for termination once its purpose is fulfilled.',
          'Finally, review the information and accounting terms set out in articles 26 and 31. These clauses help you understand both the financial potential of the project and the obligations you take on.',
        ],
        table: {
          caption: 'Quick reference to the agreement clauses',
          head: ['Clause', 'What the investor should check', 'Reference'],
          rows: [
            ['Contribution', 'Amount and terms of the contribution', 'Art. 24'],
            ['Form of the agreement', 'Formalities and clauses that require written proof', 'Art. 23'],
            ['Profits', 'Sharing criteria', 'Art. 25'],
            ['Losses', 'Limits and contractual exceptions', 'Arts. 23 and 25'],
            ['Duration', 'Purpose and grounds for termination', 'Art. 27'],
            ['Information', 'The investor’s information rights', 'Art. 26'],
            ['Accounting', 'Terms and frequency', 'Art. 31'],
          ],
        },
      },
      {
        h: 'How the Purple Balcony agreement works',
        p: [
          'At Purple Balcony we link each investment to a specific project through an agreement with a fixed term.',
          'You can open the document in the app, read the terms and sign it before making the transfer. We do not publish a generic template to download: each investor receives the agreement for their own operation.',
          'During the works we send a report on the 1st of every month and, at the end, we present the settlement according to the result of the project.',
          'This model is not a bank deposit and is not covered by the Portuguese Deposit Guarantee Fund. Nor does it fall under the crowdfunding regime regulated by Regulation (EU) 2020/1503. The capital is not guaranteed: you can lose part or all of it, and it stays invested until the end of the project.',
        ],
      },
    ],
    faqs: [
      ['Do I have to sign the agreement before a notary?', 'Portuguese law does not require any special form for an associação em participação. When the contribution is in cash, the exception linked to the nature of the assets in article 23(1) does not apply.'],
      ['Can I download a Purple Balcony agreement template?', 'We do not publish a generic template. You receive the full document for your project in the app before signing it.'],
      ['What happens if the agreement does not say how profits are shared?', 'The default rules of article 25 of Decree-Law 231/81 apply. It is worth knowing the specific criterion set for your participation before you contribute capital.'],
      ['Can the agreement set losses higher than my contribution?', 'The general rule in article 25(4) limits losses to the amount contributed. An unlimited liability clause can change that limit and can only be proved in writing, so you should check the specific terms.'],
      ['How do I follow the progress of my investment?', 'Purple Balcony sends a monthly report during the works, on the 1st of every month. At the end of the project the settlement is presented according to its result.'],
      ['Does the agreement guarantee that I will get my investment back?', 'No. Having an agreement does not remove the financial risks of the operation or guarantee the repayment of capital.'],
    ],
    closing: {
      h: 'Find out the terms of your next real estate project',
      p: 'If you are interested in taking part in a real estate renovation, you can explore Purple Balcony’s opportunities and the terms of each project. Before making any contribution, you will have access to the relevant agreement. Understanding how your participation is set up, what information you will receive and what risks you take on is part of knowing the opportunity.',
      links: [
        { href: 'https://blog.purplebalcony.com/en/artigo-contrato-associacao-participacao', label: 'Learn about the profit-sharing agreement' },
        { href: INVESTORS, label: 'See the investment opportunities' },
        { href: 'https://www.purplebalcony.com/', label: 'Discover the Purple Balcony model' },
      ],
    },
    sourcesTitle: 'Legal sources',
    sources: [
      { label: 'Decree-Law 231/81 of 28 July, Diário da República', detail: 'Article 23: form of the agreement. Article 24: the investor’s contributions. Article 25: share in profits and losses. Article 26: obligations of the managing party. Article 27: termination of the association. Article 31: accounting.' },
      { label: 'Regulation (EU) 2020/1503' },
    ],
  },
};

// Shared by the guides added next.
export const EN_SHARED = { LINKS, CTA, IRS_2026, IRC, EXAMPLE_MARGINAL_RATE_PCT };
