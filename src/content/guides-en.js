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
  4: {
    slug: 'rights-and-duties-of-each-party',
    title: 'Managing party and investor: rights and duties in Portugal',
    description: 'Find out what obligations Purple Balcony has as the managing party, what rights you have as an investor and how responsibilities are shared during the investment.',
    h1: 'Managing party and investor: rights and duties of each side',
    intro: [
      'In a real estate profit-sharing agreement (associação em participação), the managing party runs the business and the investor contributes capital and shares in its results under the agreement. At Purple Balcony, we manage the real estate project, while you have the right to receive information and to see the accounts of the operation.',
      'Imagine you take part in the renovation of a home. You do not need to coordinate the people carrying out the works yourself or handle the later sale. Delegating the management, however, does not mean giving up knowing what happens with the project.',
      'Portuguese law sets out obligations for whoever runs the business and recognises certain rights for those who take part in it. Understanding this relationship lets you weigh up which responsibilities you take on, which belong to Purple Balcony and how you can follow your investment without stepping into the day-to-day management of the property. Sharing in the results carries financial risks.',
    ],
    sections: [
      {
        h: 'The responsibilities we take on as managing party',
        p: [
          'Article 26 of Decree-Law 231/81 of 28 July, published in Portugal’s Diário da República, requires the managing party to act with the diligence of a careful and orderly manager.',
          'It must also preserve the essential basis of the association: it cannot halt the business or change its purpose or the legal form of operation without the investor’s consent.',
          'It must refrain from competing with the business covered by the association, unless such an arrangement is permitted, and provide the information justified by the nature and purpose of the agreement.',
          'If the agreement requires prior consent for certain acts and the managing party acts without it, it is liable for the damage caused, under article 26(3).',
          'This split of responsibilities separates the management of the operation from the investor’s contractual rights.',
        ],
      },
      {
        h: 'Your rights and obligations as an investor',
        p: [
          'As an investor, you must make the agreed contribution. Article 24(5) provides for your rights to be suspended if you are late in making it, unless agreed otherwise.',
          'Your share in the results is governed by the agreement. The general rule in article 25(4) limits losses to the amount contributed, but unlimited liability can be agreed, and article 23(2) requires it to be proved in writing.',
          'Articles 26 and 31 recognise the right to receive information and accounts. The accounts must be presented on the dates set for the participation and at least once a year.',
          'You can also give or refuse your consent when the agreement requires it. If there are several investors, each one can exercise the rights to information and oversight individually, unless the agreement says otherwise (article 22(2)).',
        ],
      },
      {
        h: 'How this relationship works in a Purple Balcony project',
        p: [
          'At Purple Balcony we manage the renovation and the sale of the property.',
          'As an investor, you can follow the project through the monthly reports, without taking on the daily running of the works. The agreement sets the terms of your participation and makes clear which decisions belong to the manager and which need your consent.',
          'This separation between management and capital contribution is a feature of the model, but it does not remove the risks. The capital stays invested until the end of the project and is not guaranteed: you can lose part or all of your contribution.',
          'Under the framework of the Purple Balcony model, it is not a bank deposit, it is not covered by the Portuguese Deposit Guarantee Fund and it does not fall under the crowdfunding regime regulated by Regulation (EU) 2020/1503.',
        ],
      },
    ],
    faqs: [
      ['Do I have to make decisions about the works as an investor?', 'You are not involved in the day-to-day management of the renovation. Purple Balcony runs the operation and you can follow it through the reports and exercise the rights set out in the law and the agreement.'],
      ['What happens if Purple Balcony’s shareholders or directors change?', 'Under article 26(4) of Decree-Law 231/81, such changes do not affect the associação em participação, unless the law or the agreement says otherwise.'],
      ['Am I liable for the obligations of other investors in the project?', 'Article 22(1) states that joint liability between investors is not presumed. You should check the terms of your own agreement.'],
      ['Can I ask for information without depending on other investors?', 'Yes. Article 22(2) allows the rights to information and oversight to be exercised individually, unless the agreement provides otherwise.'],
      ['What happens if I am late making my contribution?', 'Article 24(5) provides for your rights as an investor to be suspended while the delay lasts, unless agreed otherwise.'],
      ['Does the duty to manage diligently guarantee profits?', 'No. The managing party’s obligations do not guarantee a return or the repayment of your capital. The result depends on the real estate operation.'],
    ],
    closing: {
      h: 'Discover Purple Balcony’s opportunities',
      p: 'If you are interested in taking part in a real estate project without managing it yourself, you can explore Purple Balcony’s opportunities. Checking who takes on the responsibilities of the operation, what information you will receive and what rights the agreement sets out will help you understand the terms and risks of your participation.',
      links: CTA,
    },
    sourcesTitle: 'Legal sources',
    sources: [
      { label: 'Decree-Law 231/81 of 28 July, published in Portugal’s Diário da República', detail: 'Article 22: several investors. Article 23: form of the agreement. Article 24: the investor’s contributions. Article 25: share in profits and losses. Article 26: obligations of the managing party. Article 31: accounting.' },
    ],
  },
  5: {
    slug: 'partnership-vs-company',
    title: 'Profit-sharing agreement or company: the differences',
    description: 'Discover the differences between a profit-sharing agreement (associação em participação) and a company, and how you can take part in a Purple Balcony real estate project.',
    h1: 'Profit-sharing agreement or company: the differences',
    intro: [
      'A profit-sharing agreement (associação em participação) lets you share in the results of a business without setting up a new company or buying shares. At Purple Balcony we use this agreement to link your contribution to a specific real estate project, without you becoming a shareholder in our company.',
      'Imagine you find a home whose renovation interests you as an investment opportunity. You may want to share in the result of its transformation and sale without becoming a shareholder of the developer or sharing in the management of its business.',
      'That distinction is exactly what defines our contractual model. We take care of developing the real estate operation and you share in its results under the agreed terms.',
      'Understanding the difference between being an investor in the agreement and being a shareholder helps you see which rights you acquire, which responsibilities you take on and what risks your capital is exposed to.',
    ],
    sections: [
      {
        h: 'Taking part in a business is not setting up a company',
        p: [
          'In Portugal, Decree-Law 231/81 of 28 July governs the associação em participação in articles 21 to 31. This contractual arrangement does not create a separate legal entity, nor does it require setting up and registering a new company or creating share capital for the association.',
          'A company that has been set up, on the other hand, has its own legal personality, registration and share capital according to the type of company. It is managed by its corporate bodies.',
          'Portugal’s Supreme Court of Justice distinguishes the two by the absence, in the associação em participação, of shared assets and of any intention to form a company.',
          'That is why sharing in the results of a business is not, legally, the same as acquiring part of the company that runs it.',
        ],
        table: {
          caption: 'Profit-sharing agreement and company, compared',
          head: ['Feature', 'Profit-sharing agreement', 'Company'],
          rows: [
            ['Own legal personality', 'No', 'Yes'],
            ['Own company registration', 'No', 'Yes'],
            ['Own share capital', 'No', 'Depending on the type of company'],
            ['Management', 'Managing party', 'Corporate bodies'],
            ['Dealings with third parties', 'Managing party', 'Company'],
            ['Shares or quotas', 'Not acquired', 'Depending on the type of company'],
            ['Liability for losses', 'Generally limited to the contribution, unless agreed otherwise', 'Depending on the type of company'],
          ],
        },
      },
      {
        h: 'What this difference means when you take part in a project',
        p: [
          'In a company, it is the company itself that deals with third parties. In our profit-sharing model, Purple Balcony acts in its own name: we hire the suppliers and manage the sale of the property.',
          'Your position is contractual and does not involve acquiring rights as a shareholder or quota holder.',
          'The treatment of losses also changes. As a general rule, article 25(4) of Decree-Law 231/81 limits them to the investor’s contribution, although article 23(2) allows unlimited liability clauses, which must be proved in writing.',
          'In a company, the shareholders’ liability depends on the type of company and the applicable circumstances.',
          'It is worth telling these general rules apart from the specific terms of your agreement: taking part in the project does not guarantee getting your capital back.',
        ],
      },
      {
        h: 'Why we use the profit-sharing agreement at Purple Balcony',
        p: [
          'Our model links each investment to a specific real estate operation through its own agreement, without having to set up a company for every renovation.',
          'We buy, renovate and sell the property, and we also put our own capital into every project.',
          'This way, you can share in the result of the operation without buying Purple Balcony shares or taking on the day-to-day management of the business. The financial terms of your participation are set out in the agreement.',
          'The capital stays invested until the end of the project and you can lose part or all of your contribution.',
          'Under the framework of our model, it is not a bank deposit, it is not covered by the Portuguese Deposit Guarantee Fund and it does not fall under the crowdfunding regime regulated by Regulation (EU) 2020/1503.',
        ],
      },
    ],
    faqs: [
      ['Do I become a Purple Balcony shareholder when I invest?', 'No. You do not acquire shares or quotas in Purple Balcony. Your right to share in the result of the project comes from the profit-sharing agreement.'],
      ['Does my name appear on contracts with suppliers or buyers?', 'Not because you are an investor. In the project’s operations, Purple Balcony deals with suppliers and buyers in its own name.'],
      ['Is the profit-sharing agreement taxed like a separate company?', 'The associação em participação is not, in itself, a separate taxpayer. The results are taxed in the hands of each party, under the tax regime that applies to them.'],
      ['Is a new company set up for each project?', 'Not through this agreement. The profit-sharing agreement links the investor to a Purple Balcony business without creating a new legal entity.'],
      ['Do I have voting rights as a Purple Balcony shareholder?', 'The profit-sharing agreement does not give you voting rights as a shareholder. Your rights to information, oversight and any consent are governed by the law and the agreement.'],
      ['Does not being a shareholder mean my contribution is protected against losses?', 'No. The contractual nature of the participation does not guarantee the repayment of capital. You should know the liability and loss-sharing terms of your agreement.'],
    ],
    closing: {
      h: 'Take part in specific real estate projects',
      p: 'If what interests you is taking part in a specific real estate operation rather than buying part of the company that runs it, you can explore Purple Balcony’s projects. Look at the opportunities, identify the property and read the contract terms that define your participation and the risks that come with it.',
      links: CTA,
    },
    sourcesTitle: 'Legal and tax sources',
    sources: [
      { label: 'Decree-Law 231/81 of 28 July (Portugal’s Diário da República)', detail: 'Article 21: definition of the associação em participação. Article 22: several investors. Article 23: form of the agreement. Article 25: share in profits and losses. Article 26: obligations of the managing party.' },
      { label: 'Portugal’s Supreme Court of Justice', detail: 'Case law on the legal nature of the associação em participação and how it differs from a company.' },
      { label: 'Ordem dos Contabilistas Certificados', detail: 'Reference on the nature of the associação em participação.' },
      { label: 'Ordem dos Contabilistas Certificados', detail: 'Reference on the accounting and tax treatment of the associação em participação.' },
    ],
  },
  6: {
    slug: 'not-a-deposit-or-crowdfunding',
    title: 'Real estate investing: not a deposit or crowdfunding',
    description: 'Find out what sets the profit-sharing agreement apart from a deposit, a loan and regulated crowdfunding, and how the Purple Balcony model works.',
    h1: 'Not a deposit, not a loan, not regulated crowdfunding: so what is it?',
    intro: [
      'At Purple Balcony we use a profit-sharing agreement (associação em participação), a legal arrangement provided for in Portuguese law that lets you share in the results of a business. Your contribution is linked to a specific real estate project, not to a bank deposit or a loan with a guaranteed fixed interest rate.',
      'Imagine you are interested in a home that is going to be renovated and sold. Instead of buying it yourself, you can share in the financial result of that operation through an agreement with the developer running it.',
      'We take care of buying the property, renovating it and selling it. This direct link with the project is a feature of our model.',
      'To understand what you are signing up to, it helps to know both where any profit comes from and the differences in risk, access to your capital and settlement terms.',
    ],
    sections: [
      {
        h: 'What sets our model apart from other financial products',
        p: [
          'A bank deposit and a stake in a real estate project have different features.',
          'Our arrangement is not covered by the Portuguese Deposit Guarantee Fund and does not offer guaranteed interest. Nor does it work like a fixed-interest loan: the result depends on the operation and the settlement takes place at the end of the project. The expected term does not guarantee a fixed repayment date.',
          'Crowdfunding regulated by Regulation (EU) 2020/1503 has a specific framework for crowdfunding service providers.',
          'Under the framework we explain on our website, the Purple Balcony model does not fall within that regime. We act as a real estate developer, not as an intermediary between the investor and another developer.',
          'This difference does not mean the investment is free of risk.',
        ],
        table: {
          caption: 'Deposit, loan and profit-sharing agreement, compared',
          head: ['Feature', 'Bank deposit', 'Fixed-interest loan', 'Purple Balcony profit-sharing agreement'],
          rows: [
            ['Source of the return', 'Bank interest', 'Contractual interest', 'Result of the project'],
            ['Fixed return', 'Depending on the terms', 'Agreed', 'Not guaranteed'],
            ['Linked to a renovation', 'Not necessarily', 'Not necessarily', 'Yes'],
            ['Access to the capital', 'Depending on the terms', 'Depending on maturity', 'At the end of the project'],
            ['Deposit Guarantee Fund', 'If it meets the requirements', 'No, as it is a loan', 'No'],
            ['Risk of loss', 'Depending on coverage and terms', 'Risk of default', 'Partial or total loss possible'],
          ],
        },
      },
      {
        h: 'A contractual arrangement recognised by Portuguese law',
        p: [
          'Article 21 of Decree-Law 231/81 of 28 July, published in Portugal’s Diário da República, governs the associação em participação.',
          'This agreement links one person to the business run by another. Sharing in the profits is an essential element of the agreement, while sharing in the losses can be excluded by agreement.',
          'As a general rule, article 25(4) limits the investor’s losses to their contribution. However, article 23(2) allows unlimited liability clauses, which must be proved in writing.',
          'That is why you need to know the terms of each agreement. The fact that the law provides for this arrangement is not, on its own, a guarantee of financial safety or an endorsement of any operation that uses it.',
        ],
      },
      {
        h: 'From the agreement to the property: how it works at Purple Balcony',
        p: [
          'At Purple Balcony we link each contribution to a specific real estate operation.',
          'We select the property, manage its purchase and renovation, and then take care of the sale. We also put our own capital into every project.',
          'As an investor, your financial stake is set by the contract terms and the result of the operation.',
          'So any profit does not come from bank interest agreed as fixed, but from the real estate business your agreement is linked to. Renovation costs and the sale price affect that result.',
          'The capital stays invested until the end of the project and is not guaranteed: you can lose part or all of your contribution.',
          'The specific terms on liability, duration and settlement must be checked in the agreement.',
        ],
        steps: [
          'Selection and analysis of the property.',
          'Purchase.',
          'The investor joins through the agreement.',
          'Renovation.',
          'Sale.',
          'Settlement according to the result and the contract terms.',
        ],
      },
    ],
    faqs: [
      ['Is it legal to invest through a profit-sharing agreement in Portugal?', 'The associação em participação is a contractual arrangement provided for in Decree-Law 231/81. Whether each operation is legally compliant also depends on its structure, its terms and the applicable rules.'],
      ['Is my capital guaranteed at Purple Balcony?', 'No. The investment is not covered by the Portuguese Deposit Guarantee Fund and you can lose part or all of your contribution.'],
      ['Is the expected return a fixed interest rate?', 'No. It is a forecast linked to the result of the real estate project. The amount due to the investor is set under the agreement and settled at the end of the project.'],
      ['Does Purple Balcony act as a crowdfunding intermediary?', 'Purple Balcony acts as the developer of the real estate operations you take part in. Under the framework the company explains, its model does not fall within the crowdfunding regime regulated by Regulation (EU) 2020/1503.'],
      ['Can I get my money back before the property is sold?', 'The model provides for the capital to stay invested until the project ends. The terms on duration, settlement and any grounds for early termination are set out in the agreement.'],
      ['Can I lose more than I put in?', 'As a general rule, Portuguese law limits losses to the amount contributed. An unlimited liability clause can change that limit, so you should check the terms of your agreement.'],
    ],
    closing: {
      h: 'Discover the real estate project behind your investment',
      p: 'If you want a way to share directly, through an agreement, in the result of a real estate renovation, you can explore Purple Balcony’s projects.',
      p2: 'See which property is behind each opportunity, how the operation unfolds and which terms define your participation. Knowing the project and its risks is part of understanding the investment.',
      links: [
        { href: INVESTORS, label: 'See the investment opportunities' },
        { href: 'https://www.purplebalcony.com/who-we-are', label: 'See how we work' },
        { href: 'https://www.purplebalcony.com/', label: 'Discover the Purple Balcony model' },
      ],
    },
    sourcesTitle: 'Legal and institutional sources',
    sources: [
      { label: 'Decree-Law 231/81 of 28 July, Diário da República', detail: 'Article 21: definition of the associação em participação. Article 23: form of the agreement and written proof. Article 25: share in profits and losses.' },
      { label: 'Regulation (EU) 2020/1503', detail: 'Regulation on European crowdfunding service providers for business.' },
      { label: 'Purple Balcony', detail: 'Company information on the commercial model.' },
      { label: 'Purple Balcony: who we are', detail: 'Information on the developer’s business.' },
      { label: 'Purple Balcony: investment opportunities' },
    ],
  },
  7: {
    slug: 'reporting-during-the-works',
    title: 'Accounting and works reports at Purple Balcony',
    description: 'Find out how to follow your real estate investment at Purple Balcony, what information you receive every month during the renovation and how the final accounts are presented.',
    h1: 'What information the investor receives during the works',
    intro: [
      'At Purple Balcony you receive a report on the 1st of every month while the works last, both by email and in the investor area of the app. You can see the state of the renovation, the next steps, the month’s difficulties and any news shared by the project manager.',
      'Taking part in a real estate investment also means wanting to know what is happening with the property after you sign the agreement.',
      'Imagine you have decided to take part in the renovation of a home: you do not have to travel to the site to manage the works, but you do want to know how the operation is progressing.',
      'We take care of managing it and keep you informed along the way. The monthly updates let you follow the project, including the things that do not go as planned.',
      'It is a way to stay in touch with the real estate business your contribution is linked to.',
    ],
    sections: [
      {
        h: 'What you can learn from each monthly report',
        p: [
          'The report starts with a summary of the state of the works, which tells you where the renovation stands. It then sets out the next steps, so you can see which works come next and how the project continues.',
          'It also includes the month’s challenges. It is not only about reporting progress, but about clearly explaining what is not going as planned.',
          'For example, if a job were hypothetically delayed, knowing about that difficulty helps you read the progress of the works without mistaking the original schedule for a guaranteed result.',
          'Finally, we include a message from the project manager, the person who follows its development on site.',
          'This way you can see how the renovation is going from the point of view of the person in charge of it.',
        ],
        card: {
          title: 'Purple Balcony',
          subtitle: 'Monthly progress report',
          blocks: [
            ['Summary', 'Current state of the renovation and status of the project.'],
            ['Next steps', 'Works planned for the next stage of the renovation.'],
            ['Challenges of the month', 'Difficulties and issues that need attention during the works.'],
            ['Message from the manager', 'Update from the person following the project on site.'],
          ],
          foot: ['Frequency: 1st of every month.', 'Channels: email and investor area.', 'Languages: Portuguese, English, Spanish and French.'],
          note: 'Illustration of the structure of the report.',
        },
      },
      {
        h: 'Follow your investment from the investor area',
        p: [
          'You do not need to be near the property to follow the works.',
          'We send the reports by email on the 1st of every month and also make them available in the investor area of the Purple Balcony app. The reports are available in Portuguese, English, Spanish or French.',
          'You can look back at earlier reports, because they are kept in your investor area.',
          'Reading them together gives you a better picture of the renovation, from the works reported to the difficulties and next steps of each period.',
          'Managing the works is still Purple Balcony’s job: you can spend that time getting to know how the project you are part of is developing.',
        ],
        steps: [
          'Joining the project through the agreement.',
          'Monthly reports during the works.',
          'Past reports in the investor area.',
          'Completion of the project.',
          'Settlement according to the result and the agreement.',
        ],
      },
      {
        h: 'From following the works to the formal accounts',
        p: [
          'Article 26(1)(d) of Decree-Law 231/81 of 28 July requires the managing party to provide the information justified by the nature and purpose of the agreement.',
          'Article 31 provides for accounts to be presented on the dates set for the participation and, in addition, once a year.',
          'Our monthly reports add to the follow-up of the investment, without replacing the formal presentation of accounts.',
          'At the end of the project you receive the settlement, with the accounts of the operation, how your capital is treated and your share of the result under the agreement.',
          'The capital stays invested until the end of the project and is not guaranteed: you can lose part or all of your contribution.',
          'It is not a bank deposit and is not covered by the Portuguese Deposit Guarantee Fund. Under the framework explained by Purple Balcony, it does not fall under the crowdfunding regulated by Regulation (EU) 2020/1503 either.',
        ],
      },
    ],
    faqs: [
      ['When do I receive the report on my real estate project?', 'You receive a report on the 1st of every month while the works last. We send it by email and it is available in the investor area.'],
      ['In which language do I receive Purple Balcony’s reports?', 'The reports are available in Portuguese, English, Spanish or French.'],
      ['Where can I see earlier reports on my investment?', 'The reports are kept in the investor area of the Purple Balcony app. You can look at them again there.'],
      ['Does the report include information on delays and difficulties?', 'Yes. It includes the month’s challenges and explains what is not progressing as planned, as well as the summary, the next steps and the manager’s message.'],
      ['Does the monthly report replace the accounts required by law?', 'No. The report covers the progress of the works, while the accounts meet the obligations of article 31 of Decree-Law 231/81 and the contract terms.'],
      ['What information do I receive when the project ends?', 'You receive the settlement with the project accounts, how the capital is treated and your share of the result under the agreement. Getting your contribution back is not guaranteed.'],
    ],
    closing: {
      h: 'See how your real estate investment progresses',
      p: 'If you are interested in taking part in a real estate renovation and following its progress without managing it yourself, explore Purple Balcony’s projects.',
      p2: 'Check the terms of each opportunity and see how the works are reported on. Knowing the business you take part in also means understanding its risks.',
      links: CTA,
    },
    sourcesTitle: 'Legal and institutional sources',
    sources: [
      { label: 'Decree-Law 231/81 of 28 July, Diário da República', detail: 'Article 26(1)(d): the managing party’s duty to provide information in line with the nature and purpose of the agreement. Article 31: duty to present accounts.' },
      { label: 'Regulation (EU) 2020/1503', detail: 'Reference for the legal notice shared by the guides.' },
      { label: 'Purple Balcony', detail: 'Company information on the investment model, the opportunities and the app.' },
    ],
  },
  8: {
    slug: 'how-to-invest',
    title: 'How to invest through a profit-sharing agreement in Portugal',
    description: 'Find out how to invest in Purple Balcony real estate projects: which documents you need, how to choose a property, sign the agreement and activate your investment.',
    h1: 'How to invest: from signing up in the app to signing the agreement',
    intro: [
      'To invest through a profit-sharing agreement with Purple Balcony, create an account in our app, verify your identity and choose a real estate project.',
      'You can then read and sign the agreement, make the transfer and wait for our team to confirm the payment and activate your investment. You will need a Portuguese tax number (NIF), an identity document and an IBAN.',
      'Perhaps you have found a home being renovated that interests you and want to know what you need to share in its financial result.',
      'You do not have to buy the property yourself or deal with the works: we manage the real estate operation and your participation is set out in an agreement linked to the project.',
      'The whole process, from sign-up to signature, happens in the app. Before you put in any money, you can see the terms of the investment, its duration and the risks of taking part.',
    ],
    process: {
      title: 'From sign-up to your first investment',
      subtitle: 'The steps to take part in a Purple Balcony real estate project.',
      steps: [
        ['Create your account', 'Sign up in the Purple Balcony app.'],
        ['Verify your identity', 'Provide your Portuguese NIF and your identity document. Our team will review the information.'],
        ['Choose your real estate project', 'Look at the available opportunities and the participation terms. Enter the amount you want to invest.'],
        ['Read and sign the agreement', 'Check the terms of the operation and sign the profit-sharing agreement in the app.'],
        ['Make the transfer', 'Send the amount to the account provided after signing the agreement.'],
        ['Activation of your investment', 'Our team confirms the transfer has arrived and activates your participation in the project.'],
      ],
      ctas: [
        { href: 'https://app.purplebalcony.com/', label: 'Create my account', primary: true },
        { href: INVESTORS, label: 'See the opportunities' },
      ],
      note: 'The capital invested is not guaranteed. Check the terms and risks of each project.',
    },
    sections: [
      {
        h: 'Create your account and get your documents ready',
        p: [
          'The first step is to sign up in the Purple Balcony app.',
          'To verify your identity you need a Portuguese NIF and a Cartão de Cidadão or another identity document. You will also need the IBAN of the account where payments relating to your investment will be made.',
          'Our team reviews the information and approves the account once the verification is complete. This usually takes a few working days, although it can vary.',
          'Having your documents ready lets you start the sign-up with the information needed.',
          'Creating an account does not mean you have made an investment: your participation is activated after choosing the project, signing its agreement and confirming the transfer.',
        ],
        checklist: {
          title: 'Do you have everything ready?',
          subtitle: 'Documents needed to start your investment.',
          items: ['Portuguese NIF.', 'Cartão de Cidadão or another identity document.', 'IBAN of the account where you will receive payments.'],
          done: 'You have the basic documents ready to start the sign-up.',
          cta: { href: 'https://app.purplebalcony.com/', label: 'Create my account' },
        },
      },
      {
        h: 'Choose a project and read the agreement before investing',
        p: [
          'Once your account is verified you can look at the available projects and choose the real estate operation you want to take part in.',
          'Enter the amount you want to invest according to the terms of that opportunity. Most of our projects accept contributions from €1,000, but you should check the specific minimum before deciding.',
          'For example, if a home being renovated matches your interests, you can review the financial terms of its project and the corresponding profit-sharing agreement.',
          'Read how your share of the result is calculated, what duration is expected and what risks you take on.',
          'You sign in the app before transferring the money. Once your identity is approved, you can sign and order the transfer on the same day, although that does not guarantee immediate activation.',
        ],
        cta: { href: INVESTORS, label: 'Explore Purple Balcony’s projects' },
      },
      {
        h: 'From the transfer to following your investment',
        p: [
          'After signing the agreement, make the transfer to the account provided. When our team confirms the money has arrived, it activates your investment.',
          'From then on, during the works, you receive a report on the 1st of every month by email and in the investor area.',
          'At the end of the project you receive the settlement according to the result and the contract terms.',
          'The capital stays invested until the end of the project and is not guaranteed: you can lose part or all of your contribution.',
          'It is not a bank deposit and is not covered by the Portuguese Deposit Guarantee Fund. Under the framework explained by Purple Balcony, it does not fall within the crowdfunding regime regulated by Regulation (EU) 2020/1503 either.',
        ],
        steps: [
          'Investment active.',
          'Monthly reports during the renovation.',
          'Reports available in the investor area.',
          'Completion of the project.',
          'Settlement according to the result and the contract terms.',
        ],
      },
    ],
    faqs: [
      ['What is the minimum investment at Purple Balcony?', 'Most projects accept contributions from €1,000. Check the minimum amount and the other terms of the specific opportunity you are interested in.'],
      ['Which documents do I need to invest?', 'You need a Portuguese NIF, a Cartão de Cidadão or another identity document, and the IBAN of the account where payments relating to your investment will be made.'],
      ['How long does identity verification take?', 'It usually takes a few working days, although it can vary. The account must be approved before you can go on to sign the agreement.'],
      ['Can I read the agreement before transferring the money?', 'Yes. You can read and sign the profit-sharing agreement in the app before making the transfer.'],
      ['When does my investment in the project start?', 'The investment is activated when our team confirms the transfer has arrived and activates it. Signing the agreement or ordering the transfer does not, on its own, mean you have an active investment.'],
      ['How can I follow the project after investing?', 'During the works you receive a report on the 1st of every month by email and in the investor area. At the end of the project you receive the settlement according to the result and the agreement.'],
    ],
    closing: {
      h: 'Discover Purple Balcony’s real estate opportunities',
      p: 'If you want to see Purple Balcony’s real estate opportunities, explore the projects and check their terms.',
      p2: 'You can create your account and get the documents ready to start the investment process. Before signing and transferring any money, review the agreement, the expected duration and the risks of the operation.',
      links: [
        { href: 'https://app.purplebalcony.com/', label: 'Open the Purple Balcony app' },
        { href: INVESTORS, label: 'See the investment opportunities' },
        { href: 'https://www.purplebalcony.com/', label: 'Discover our investment model' },
      ],
    },
    sourcesTitle: 'Legal and institutional sources',
    sources: [
      { label: 'Purple Balcony', detail: 'Company website, investment opportunities and app.' },
      { label: 'Decree-Law 231/81 of 28 July, Diário da República', detail: 'Article 21: definition of the associação em participação. Article 23: form of the agreement. Article 24: the investor’s contributions. Article 25: share in profits and losses. Article 26: obligations of the managing party. Article 31: accounting.' },
      { label: 'Regulation (EU) 2020/1503', detail: 'Reference for the legal notice shared by the guides.' },
    ],
  },
};

// Shared by the guides added next.
export const EN_SHARED = { LINKS, CTA, IRS_2026, IRC, EXAMPLE_MARGINAL_RATE_PCT };
