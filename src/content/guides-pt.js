// European Portuguese versions of the cluster 1 guides: translations of the editorially approved Spanish text
// (src/content/guides.js), same structure and the same figures. Pending the client's review like the originals.
// Each one has its own slug; numbers inside components must match the Spanish ones (tested in guides.test.js).

import { IRS_PT_MAINLAND_2026 as IRS_2026 } from './irs.js';
import { IRC_PT_MAINLAND as IRC } from './irc.js';

const EXAMPLE_MARGINAL_RATE_PCT = IRS_2026.marginalRates[5][1];

const INVESTORS = 'https://www.purplebalcony.com/investors';
const LINKS = [
  { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo imobiliário' },
  { href: 'https://blog.purplebalcony.com/', label: 'Explorar os guias de investimento' },
];

export const GUIDES_PT = {
  3: {
    slug: 'o-que-deve-incluir-o-contrato',
    title: 'Contrato de associação em participação imobiliário',
    description: 'Saiba o que deve incluir um contrato de associação em participação imobiliário em Portugal, que cláusulas rever e como funciona na Purple Balcony.',
    h1: 'Contrato de associação em participação imobiliário: o que deve incluir',
    intro: [
      'Antes de participar num projeto imobiliário em Portugal, o contrato de associação em participação permite-lhe conhecer as condições do seu investimento e a forma como vai participar nos resultados. Convém verificar o montante, a repartição de lucros e perdas, os limites de responsabilidade, a duração do projeto e a informação que irá receber durante o seu desenvolvimento.',
      'Imagine que encontrou uma habitação que vai ser reabilitada e quer participar na operação sem adquirir diretamente o imóvel. O passo seguinte é perceber o que estabelece o contrato que liga o seu investimento a esse projeto.',
      'Na Purple Balcony, cada investimento tem o seu próprio contrato, que pode ler antes de transferir o dinheiro. Conhecer as condições desde o início ajuda-o a perceber o seu papel como associado, como será gerida a operação e de que dependerá o resultado económico. Assinar um contrato não garante a recuperação do capital.',
    ],
    sections: [
      {
        h: 'O que exige a lei portuguesa para formalizar o contrato',
        p: [
          'A associação em participação está regulada nos artigos 21.º a 31.º do Decreto-Lei n.º 231/81, de 28 de julho, publicado no Diário da República.',
          'O artigo 23.º, n.º 1, não impõe uma forma especial ao contrato, salvo quando a natureza dos bens entregues o exija. Numa entrada em dinheiro, como as previstas na Purple Balcony, essa exceção não se aplica pela natureza da entrada.',
          'Há condições que merecem especial atenção. Segundo o artigo 23.º, n.º 2, as cláusulas que excluem o associado das perdas ou que estabelecem uma responsabilidade ilimitada só podem ser provadas por escrito. O artigo 24.º, n.º 4, determina que deve ser atribuído contratualmente um valor em dinheiro à entrada.',
        ],
      },
      {
        h: 'As cláusulas que convém rever antes de investir',
        p: [
          'Verifique quanto deve investir e quando, porque o atraso pode suspender os seus direitos, salvo acordo em contrário (art. 24.º, n.º 5). Reveja como se repartem os lucros e as perdas: se não for fixado um critério, aplicam-se as regras supletivas do artigo 25.º, n.º 3, que podem levar a uma repartição em partes iguais.',
          'O artigo 25.º, n.º 4, limita, como regra geral, a participação nas perdas ao valor da entrada, embora uma cláusula escrita possa estabelecer uma responsabilidade ilimitada.',
          'Verifique também o objeto e a duração da operação: o artigo 27.º prevê a extinção quando o seu objeto se completa.',
          'Por fim, reveja as condições de informação e de prestação de contas previstas nos artigos 26.º e 31.º. Estas cláusulas ajudam a compreender tanto as possibilidades económicas do projeto como as obrigações que assume.',
        ],
        table: {
          caption: 'Consulta rápida das cláusulas do contrato',
          head: ['Cláusula', 'O que o investidor deve rever', 'Referência'],
          rows: [
            ['Entrada', 'Montante e condições da entrada', 'Art. 24.º'],
            ['Forma do contrato', 'Formalização e cláusulas que exigem prova escrita', 'Art. 23.º'],
            ['Lucros', 'Critérios de repartição', 'Art. 25.º'],
            ['Perdas', 'Limites e exceções contratuais', 'Arts. 23.º e 25.º'],
            ['Duração', 'Objeto e causas de extinção', 'Art. 27.º'],
            ['Informação', 'Direitos de informação do associado', 'Art. 26.º'],
            ['Prestação de contas', 'Condições e periodicidade', 'Art. 31.º'],
          ],
        },
      },
      {
        h: 'Como funciona o contrato da Purple Balcony',
        p: [
          'Na Purple Balcony ligamos cada investimento a um projeto concreto através de um contrato com prazo definido.',
          'Pode aceder ao documento na aplicação, ler as condições e assiná-lo antes de fazer a transferência. Não publicamos um modelo genérico para descarregar: cada investidor recebe o contrato correspondente à sua operação.',
          'Durante a obra enviamos um relatório no dia 1 de cada mês e, no final, apresentamos a liquidação de acordo com o resultado do projeto.',
          'Este modelo não é um depósito bancário nem está coberto pelo Fundo de Garantia de Depósitos. Também não se enquadra no regime de crowdfunding regulado pelo Regulamento (UE) 2020/1503. O capital não está garantido: pode perdê-lo parcial ou totalmente e permanece investido até ao final do projeto.',
        ],
      },
    ],
    faqs: [
      ['Tenho de assinar o contrato perante notário?', 'A lei portuguesa não exige uma forma especial por se tratar de uma associação em participação. Quando a entrada é em dinheiro, não se aplica a exceção relativa à natureza dos bens prevista no artigo 23.º, n.º 1.'],
      ['Posso descarregar um modelo de contrato da Purple Balcony?', 'Não publicamos um modelo genérico. Recebe o documento completo do seu projeto na aplicação antes de o assinar.'],
      ['O que acontece se o contrato não indicar como se repartem os lucros?', 'Aplicam-se as regras supletivas do artigo 25.º do Decreto-Lei n.º 231/81. Convém conhecer o critério concreto fixado para a sua participação antes de investir.'],
      ['O contrato pode estabelecer perdas superiores ao meu investimento?', 'A regra geral do artigo 25.º, n.º 4, limita as perdas ao valor investido. Uma cláusula de responsabilidade ilimitada pode alterar esse limite e só pode ser provada por escrito, pelo que deve rever as condições concretas.'],
      ['Como acompanho a evolução do meu investimento?', 'A Purple Balcony envia um relatório mensal durante a obra, no dia 1 de cada mês. No final do projeto é apresentada a liquidação de acordo com o seu resultado.'],
      ['O contrato garante que vou recuperar o meu investimento?', 'Não. A existência de um contrato não elimina os riscos económicos da operação nem garante a recuperação do capital.'],
    ],
    closing: {
      h: 'Conheça as condições do seu próximo projeto imobiliário',
      p: 'Se lhe interessa participar numa reabilitação imobiliária, pode explorar as oportunidades da Purple Balcony e conhecer as condições de cada projeto. Antes de fazer qualquer investimento, terá acesso ao contrato correspondente. Compreender como é definida a sua participação, que informação vai receber e que riscos assume faz parte de conhecer a oportunidade.',
      links: [
        { href: 'https://blog.purplebalcony.com/artigo-contrato-associacao-participacao', label: 'Conhecer a associação em participação' },
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o modelo da Purple Balcony' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas',
    sources: [
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho, Diário da República', detail: 'Artigo 23.º: forma do contrato. Artigo 24.º: entradas do associado. Artigo 25.º: participação nos lucros e nas perdas. Artigo 26.º: obrigações do associante. Artigo 27.º: extinção da associação. Artigo 31.º: prestação de contas.' },
      { label: 'Regulamento (UE) 2020/1503' },
    ],
  },
  4: {
    slug: 'direitos-e-deveres-das-partes',
    title: 'Associante e associado: direitos e deveres em Portugal',
    description: 'Saiba que obrigações tem a Purple Balcony como associante, que direitos tem como associado e como se repartem as responsabilidades durante o investimento.',
    h1: 'Associante e associado: direitos e deveres de cada parte',
    intro: [
      'Numa associação em participação imobiliária, o associante gere a atividade económica e o associado entra com capital e participa nos seus resultados de acordo com o contrato. Na Purple Balcony, somos nós que gerimos o projeto imobiliário, enquanto o investidor tem direito a receber informação e a conhecer as contas da operação.',
      'Imagine que participa na reabilitação de uma habitação. Não precisa de coordenar pessoalmente quem executa a obra nem de tratar da venda posterior. No entanto, delegar a gestão não significa abdicar de saber o que acontece com o projeto.',
      'A legislação portuguesa estabelece obrigações para quem dirige a atividade e reconhece determinados direitos a quem nela participa. Compreender esta relação permite-lhe avaliar que responsabilidades assume, quais cabem à Purple Balcony e como pode acompanhar a evolução do seu investimento sem intervir na gestão corrente do imóvel. A participação nos resultados implica riscos económicos.',
    ],
    sections: [
      {
        h: 'Que responsabilidades assumimos como associante',
        p: [
          'O artigo 26.º do Decreto-Lei n.º 231/81, de 28 de julho, publicado no Diário da República, exige ao associante que atue com a diligência de um gestor criterioso e ordenado.',
          'Deve também preservar as bases essenciais da associação: não pode paralisar a atividade nem alterar o seu objeto ou a forma jurídica de exploração sem o consentimento do associado.',
          'Deve abster-se de concorrer com a atividade objeto da associação, salvo acordo permitido, e prestar as informações justificadas pela natureza e pelo objeto do contrato.',
          'Se o contrato exigir consentimento prévio para determinados atos e o associante atuar sem o obter, responde pelos danos causados, nos termos do artigo 26.º, n.º 3.',
          'Esta repartição de responsabilidades permite distinguir a gestão da operação dos direitos contratuais do investidor.',
        ],
      },
      {
        h: 'Que direitos e obrigações tem como associado',
        p: [
          'Como associado, deve realizar a entrada acordada. O artigo 24.º, n.º 5, prevê a suspensão dos seus direitos se atrasar essa entrada, salvo acordo em contrário.',
          'A sua participação nos resultados rege-se pelo contrato. A regra geral do artigo 25.º, n.º 4, limita as perdas ao valor da entrada, mas é possível acordar uma responsabilidade ilimitada, cuja prova exige forma escrita nos termos do artigo 23.º, n.º 2.',
          'Os artigos 26.º e 31.º reconhecem o direito a receber informação e contas. Estas devem ser prestadas nas datas previstas para a participação e, pelo menos, anualmente.',
          'Pode também dar ou recusar o seu consentimento quando o contrato o exija. Se houver vários associados, cada um pode exercer individualmente os direitos de informação e de fiscalização, salvo regulação contratual diferente (artigo 22.º, n.º 2).',
        ],
      },
      {
        h: 'Como esta relação se traduz num projeto da Purple Balcony',
        p: [
          'Na Purple Balcony tratamos da gestão da reabilitação e da venda do imóvel.',
          'Como investidor, pode acompanhar o desenvolvimento do projeto através dos relatórios mensais, sem assumir a direção diária da obra. O contrato estabelece as condições da sua participação e permite distinguir que decisões cabem ao gestor e quais exigem o seu consentimento.',
          'Esta separação entre gestão e entrada de capital é uma característica do modelo, mas não elimina os riscos. O capital permanece investido até ao final do projeto e não está garantido: pode perder parte ou a totalidade do seu investimento.',
          'De acordo com o enquadramento do modelo da Purple Balcony, não se trata de um depósito bancário nem está coberto pelo Fundo de Garantia de Depósitos, e não se enquadra no regime de crowdfunding regulado pelo Regulamento (UE) 2020/1503.',
        ],
      },
    ],
    faqs: [
      ['Tenho de tomar decisões sobre a obra como investidor?', 'Não intervém na gestão corrente da reabilitação. A Purple Balcony dirige a operação e o investidor pode acompanhá-la através dos relatórios e exercer os direitos previstos na lei e no contrato.'],
      ['O que acontece se mudarem os sócios ou os administradores da Purple Balcony?', 'Segundo o artigo 26.º, n.º 4, do Decreto-Lei n.º 231/81, essas mudanças não afetam a associação em participação, salvo disposição legal ou contratual em contrário.'],
      ['Respondo pelas obrigações de outros investidores do projeto?', 'O artigo 22.º, n.º 1, determina que a solidariedade entre associados não se presume. Deve verificar as condições do seu próprio contrato.'],
      ['Posso pedir informação sem depender de outros associados?', 'Sim. O artigo 22.º, n.º 2, permite exercer individualmente os direitos de informação e de fiscalização, salvo se o contrato estabelecer outra regulação.'],
      ['O que acontece se me atrasar a fazer a minha entrada?', 'O artigo 24.º, n.º 5, prevê a suspensão dos seus direitos como associado enquanto durar o atraso, salvo acordo em contrário.'],
      ['A obrigação de gerir com diligência garante lucros?', 'Não. As obrigações do associante não garantem a rentabilidade nem a recuperação do seu capital. O resultado depende da operação imobiliária.'],
    ],
    closing: {
      h: 'Conheça as oportunidades da Purple Balcony',
      p: 'Se lhe interessa participar num projeto imobiliário sem tratar pessoalmente da sua gestão, pode conhecer as oportunidades da Purple Balcony. Rever quem assume as responsabilidades da operação, que informação vai receber e que direitos o contrato estabelece ajuda-o a compreender as condições e os riscos da sua participação.',
      links: [
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo de investimento' },
        { href: 'https://blog.purplebalcony.com/', label: 'Explorar o blog da Purple Balcony' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas',
    sources: [
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho, publicado no Diário da República', detail: 'Artigo 22.º: pluralidade de associados. Artigo 23.º: forma do contrato. Artigo 24.º: entradas do associado. Artigo 25.º: participação nos lucros e nas perdas. Artigo 26.º: obrigações do associante. Artigo 31.º: prestação de contas.' },
    ],
  },
  5: {
    slug: 'associacao-em-participacao-vs-sociedade',
    title: 'Associação em participação ou sociedade: diferenças',
    description: 'Conheça as diferenças entre uma associação em participação e uma sociedade comercial, e como pode participar num projeto imobiliário da Purple Balcony.',
    h1: 'Associação em participação ou sociedade: as diferenças',
    intro: [
      'Uma associação em participação permite participar nos resultados de uma atividade económica sem constituir uma nova sociedade nem adquirir ações ou quotas. Na Purple Balcony utilizamos este contrato para ligar o seu investimento a um projeto imobiliário concreto, sem que se torne sócio da nossa empresa.',
      'Imagine que encontra uma habitação cuja reabilitação lhe interessa como oportunidade de investimento. Pode querer participar no resultado da sua transformação e venda sem entrar no capital social da promotora nem partilhar a gestão da sua atividade empresarial.',
      'Esta distinção é precisamente o que caracteriza o nosso modelo contratual. Nós tratamos de desenvolver a operação imobiliária e o investidor participa nos seus resultados de acordo com as condições acordadas.',
      'Perceber a diferença entre ser associado e ser sócio ajuda-o a identificar que direitos adquire, que responsabilidades assume e a que riscos o seu capital está exposto.',
    ],
    sections: [
      {
        h: 'Participar numa atividade não é constituir uma sociedade',
        p: [
          'Em Portugal, o Decreto-Lei n.º 231/81, de 28 de julho, regula a associação em participação nos seus artigos 21.º a 31.º. Esta figura contratual não cria uma pessoa coletiva autónoma, nem exige constituir e registar uma nova sociedade ou fixar um capital social próprio para a associação.',
          'Numa sociedade comercial constituída, pelo contrário, existe personalidade jurídica própria, registo e capital social de acordo com o tipo societário. A gestão cabe aos seus órgãos sociais.',
          'O Supremo Tribunal de Justiça distingue as duas figuras pela ausência, na associação em participação, de património comum e de vontade de constituir uma sociedade.',
          'Por isso, participar nos resultados de uma atividade não equivale juridicamente a adquirir uma parte da empresa que a desenvolve.',
        ],
        table: {
          caption: 'Associação em participação e sociedade comercial, comparadas',
          head: ['Característica', 'Associação em participação', 'Sociedade comercial'],
          rows: [
            ['Personalidade jurídica própria', 'Não', 'Sim'],
            ['Registo societário próprio', 'Não', 'Sim'],
            ['Capital social próprio', 'Não', 'Conforme o tipo societário'],
            ['Gestão', 'Associante', 'Órgãos sociais'],
            ['Relação com terceiros', 'Associante', 'Sociedade'],
            ['Ações ou quotas', 'Não são adquiridas', 'Conforme o tipo societário'],
            ['Responsabilidade pelas perdas', 'Limitada, em regra, ao valor da entrada, salvo acordo diferente', 'Conforme o tipo societário'],
          ],
        },
      },
      {
        h: 'O que significa esta diferença quando participa num projeto',
        p: [
          'Numa sociedade comercial, é a própria sociedade que atua perante terceiros. No nosso modelo de associação em participação, a Purple Balcony atua em nome próprio: somos nós que contratamos os fornecedores e gerimos a venda do imóvel.',
          'A sua posição é contratual e não implica adquirir direitos como acionista ou titular de quotas.',
          'Também muda o tratamento das perdas. O artigo 25.º, n.º 4, do Decreto-Lei n.º 231/81 estabelece como regra geral o limite da entrada do associado, embora o artigo 23.º, n.º 2, preveja cláusulas de responsabilidade ilimitada cuja prova tem de constar por escrito.',
          'Numa sociedade, a responsabilidade dos sócios depende do tipo societário e das circunstâncias aplicáveis.',
          'Convém distinguir estas regras gerais das condições concretas do seu contrato: participar no projeto não garante a recuperação do capital.',
        ],
      },
      {
        h: 'Porque utilizamos a associação em participação na Purple Balcony',
        p: [
          'O nosso modelo liga cada investimento a uma operação imobiliária concreta através do seu próprio contrato, sem necessidade de constituir uma sociedade para cada reabilitação.',
          'Tratamos da compra, da reabilitação e da venda do imóvel, e investimos também capital próprio em cada projeto.',
          'Desta forma, pode participar no resultado da operação sem adquirir ações da Purple Balcony nem assumir a gestão corrente da atividade. As condições económicas da sua participação ficam definidas no contrato.',
          'O capital permanece investido até ao final do projeto e pode perder parte ou a totalidade do seu investimento.',
          'De acordo com o enquadramento do nosso modelo, não é um depósito bancário, não beneficia da cobertura do Fundo de Garantia de Depósitos e não se enquadra no regime de crowdfunding regulado pelo Regulamento (UE) 2020/1503.',
        ],
      },
    ],
    faqs: [
      ['Torno-me sócio da Purple Balcony ao investir?', 'Não. Não adquire ações nem quotas da Purple Balcony. O seu direito a participar no resultado do projeto nasce do contrato de associação em participação.'],
      ['O meu nome consta dos contratos com fornecedores ou compradores?', 'Não por ser associado. Nas operações do projeto, a Purple Balcony atua perante fornecedores e compradores em nome próprio.'],
      ['A associação em participação é tributada como uma empresa autónoma?', 'A associação em participação não constitui, por si só, um sujeito passivo autónomo. A tributação dos resultados cabe às partes, de acordo com o regime fiscal aplicável a cada uma.'],
      ['É criada uma nova sociedade para cada projeto?', 'Não através deste contrato. A associação em participação liga o investidor a uma atividade económica da Purple Balcony sem constituir uma nova pessoa coletiva.'],
      ['Tenho direito de voto como acionista da Purple Balcony?', 'A associação em participação não lhe confere direitos de voto como acionista. Os seus direitos de informação, fiscalização e eventual consentimento regem-se pela lei e pelo contrato.'],
      ['Não ser sócio significa que o meu investimento está protegido contra perdas?', 'Não. A natureza contratual da participação não garante a recuperação do capital. Deve conhecer as condições de responsabilidade e de participação nas perdas do seu contrato.'],
    ],
    closing: {
      h: 'Participe em projetos imobiliários concretos',
      p: 'Se o que lhe interessa é participar numa operação imobiliária concreta e não adquirir uma parte da empresa que a desenvolve, pode conhecer os projetos da Purple Balcony. Explore as oportunidades, identifique o imóvel e consulte as condições contratuais que definem a sua participação e os riscos associados.',
      links: [
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo de investimento' },
        { href: 'https://blog.purplebalcony.com/', label: 'Explorar o blog da Purple Balcony' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas e fiscais',
    sources: [
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho (Diário da República)', detail: 'Artigo 21.º: noção de associação em participação. Artigo 22.º: pluralidade de associados. Artigo 23.º: forma do contrato. Artigo 25.º: participação nos lucros e nas perdas. Artigo 26.º: obrigações do associante.' },
      { label: 'Supremo Tribunal de Justiça', detail: 'Jurisprudência sobre a natureza jurídica da associação em participação e a sua distinção face à sociedade.' },
      { label: 'Ordem dos Contabilistas Certificados', detail: 'Referência sobre a natureza da associação em participação.' },
      { label: 'Ordem dos Contabilistas Certificados', detail: 'Referência sobre o tratamento contabilístico e fiscal da associação em participação.' },
    ],
  },
  6: {
    slug: 'nao-e-deposito-nem-crowdfunding',
    title: 'Investimento imobiliário: nem depósito nem crowdfunding',
    description: 'Saiba o que distingue a associação em participação de um depósito, de um empréstimo e do crowdfunding regulado, e como funciona o modelo da Purple Balcony.',
    h1: 'Não é depósito, nem empréstimo, nem crowdfunding regulado: então o que é?',
    intro: [
      'Na Purple Balcony utilizamos um contrato de associação em participação, uma figura jurídica prevista na legislação portuguesa que permite participar nos resultados de uma atividade económica. O seu investimento está ligado a um projeto imobiliário concreto, não a um depósito bancário nem a um empréstimo com um juro fixo garantido.',
      'Imagine que lhe interessa uma habitação que vai ser reabilitada e vendida. Em vez de a comprar pessoalmente, pode participar no resultado económico dessa operação através de um contrato com a promotora que a desenvolve.',
      'Somos nós que tratamos da aquisição do imóvel, da sua reabilitação e da sua venda. Esta relação direta com o projeto é uma característica do nosso modelo.',
      'Para perceber o que está a contratar, convém conhecer tanto a origem do possível lucro como as diferenças em matéria de riscos, disponibilidade do capital e condições de liquidação.',
    ],
    sections: [
      {
        h: 'O que distingue o nosso modelo de outros produtos financeiros',
        p: [
          'Um depósito bancário e uma participação num projeto imobiliário têm características diferentes.',
          'A nossa modalidade não está coberta pelo Fundo de Garantia de Depósitos nem oferece um juro garantido. Também não funciona como um empréstimo a juro fixo: o resultado depende da operação e a liquidação é feita no final do projeto. O prazo previsto não garante uma data certa de reembolso.',
          'O crowdfunding regulado pelo Regulamento (UE) 2020/1503 conta com um quadro específico para os prestadores de serviços de financiamento colaborativo.',
          'De acordo com o enquadramento que comunicamos no nosso site, o modelo da Purple Balcony não está abrangido por esse regime. Atuamos como promotora imobiliária, não como intermediária entre o investidor e outra promotora.',
          'Esta diferença não significa que o investimento esteja livre de riscos.',
        ],
        table: {
          caption: 'Depósito, empréstimo e associação em participação, comparados',
          head: ['Característica', 'Depósito bancário', 'Empréstimo a juro fixo', 'Associação em participação da Purple Balcony'],
          rows: [
            ['Origem do rendimento', 'Juro bancário', 'Juro contratual', 'Resultado do projeto'],
            ['Rendimento fixo', 'Conforme as condições', 'Acordado', 'Não garantido'],
            ['Ligação a uma reabilitação', 'Não necessariamente', 'Não necessariamente', 'Sim'],
            ['Disponibilidade do capital', 'Conforme as condições', 'Conforme o vencimento', 'Até ao fim do projeto'],
            ['Fundo de Garantia de Depósitos', 'Se cumprir os requisitos', 'Não, por ser um empréstimo', 'Não'],
            ['Risco de perda', 'Conforme a cobertura e as condições', 'Risco de incumprimento', 'Perda parcial ou total possível'],
          ],
        },
      },
      {
        h: 'Uma figura contratual reconhecida pela legislação portuguesa',
        p: [
          'O artigo 21.º do Decreto-Lei n.º 231/81, de 28 de julho, publicado no Diário da República, regula a associação em participação.',
          'Este contrato liga uma pessoa à atividade económica exercida por outra. A participação nos lucros é um elemento essencial do contrato, enquanto a participação nas perdas pode ser excluída por acordo.',
          'O artigo 25.º, n.º 4, estabelece como regra geral que as perdas do associado se limitam ao valor da sua entrada. No entanto, o artigo 23.º, n.º 2, prevê cláusulas de responsabilidade ilimitada cuja prova exige forma escrita.',
          'Por isso, é necessário conhecer as condições de cada contrato. O facto de esta figura jurídica estar prevista na lei não representa, por si só, uma garantia de segurança financeira nem uma validação de qualquer operação que a utilize.',
        ],
      },
      {
        h: 'Do contrato ao imóvel: como funciona na Purple Balcony',
        p: [
          'Na Purple Balcony ligamos cada investimento a uma operação imobiliária concreta.',
          'Selecionamos o imóvel, gerimos a sua aquisição e reabilitação, e tratamos da sua venda posterior. Investimos também capital próprio em cada projeto.',
          'Como associado, a sua participação económica é determinada de acordo com as condições contratuais e com o resultado da operação.',
          'Assim, o possível lucro não resulta de um juro bancário acordado como fixo, mas da atividade imobiliária a que o seu contrato está ligado. Os custos da reabilitação e o preço de venda influenciam esse resultado.',
          'O capital permanece investido até ao final do projeto e não está garantido: pode perder parte ou a totalidade do seu investimento.',
          'As condições concretas de responsabilidade, duração e liquidação devem ser verificadas no contrato.',
        ],
        steps: [
          'Seleção e análise do imóvel.',
          'Aquisição.',
          'Participação contratual do investidor.',
          'Reabilitação.',
          'Venda.',
          'Liquidação de acordo com o resultado e as condições contratuais.',
        ],
      },
    ],
    faqs: [
      ['É legal investir através de uma associação em participação em Portugal?', 'A associação em participação é uma figura contratual prevista no Decreto-Lei n.º 231/81. A conformidade jurídica de cada operação depende também da sua estrutura, das suas condições e da regulamentação aplicável.'],
      ['O meu capital está garantido na Purple Balcony?', 'Não. O investimento não está coberto pelo Fundo de Garantia de Depósitos e pode perder parte ou a totalidade do seu investimento.'],
      ['A rentabilidade prevista é um juro fixo?', 'Não. É uma previsão ligada ao resultado do projeto imobiliário. O montante que cabe ao investidor é determinado de acordo com o contrato e liquidado no final do projeto.'],
      ['A Purple Balcony atua como intermediária de crowdfunding?', 'A Purple Balcony atua como promotora das operações imobiliárias em que participa. De acordo com o enquadramento comunicado pela empresa, o seu modelo não se encontra abrangido pelo regime de crowdfunding regulado pelo Regulamento (UE) 2020/1503.'],
      ['Posso recuperar o meu dinheiro antes da venda do imóvel?', 'O modelo prevê manter o capital investido até à conclusão do projeto. As condições de duração, liquidação e eventuais situações de cessação constam do contrato.'],
      ['Posso ter perdas superiores ao que investi?', 'Em regra, a legislação portuguesa limita as perdas ao valor da entrada. Uma cláusula de responsabilidade ilimitada pode alterar esse limite, pelo que deve verificar as condições do seu contrato.'],
    ],
    closing: {
      h: 'Descubra o projeto imobiliário por trás do seu investimento',
      p: 'Se quer conhecer uma forma de participar diretamente, através de contrato, no resultado de uma reabilitação imobiliária, pode explorar os projetos da Purple Balcony.',
      p2: 'Descubra que imóvel está por trás de cada oportunidade, como se desenvolve a operação e que condições definem a sua participação. Conhecer o projeto e os seus riscos faz parte de compreender o investimento.',
      links: [
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/who-we-are', label: 'Conhecer a forma como trabalhamos' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o modelo da Purple Balcony' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas e institucionais',
    sources: [
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho, Diário da República', detail: 'Artigo 21.º: noção de associação em participação. Artigo 23.º: forma do contrato e prova escrita. Artigo 25.º: participação nos lucros e nas perdas.' },
      { label: 'Regulamento (UE) 2020/1503', detail: 'Regulamento relativo aos prestadores europeus de serviços de financiamento colaborativo às entidades.' },
      { label: 'Purple Balcony', detail: 'Informação institucional sobre o modelo comercial.' },
      { label: 'Purple Balcony: quem somos', detail: 'Informação sobre a atividade da promotora.' },
      { label: 'Purple Balcony: oportunidades de investimento' },
    ],
  },
  7: {
    slug: 'informacao-durante-a-obra',
    title: 'Prestação de contas e relatórios de obra na Purple Balcony',
    description: 'Saiba como acompanhar o seu investimento imobiliário na Purple Balcony, que informação recebe todos os meses durante a reabilitação e como são apresentadas as contas finais.',
    h1: 'Que informação recebe o associado durante a obra',
    intro: [
      'Na Purple Balcony recebe um relatório no dia 1 de cada mês enquanto a obra decorre, por email e na área do investidor da aplicação. Pode conhecer o estado da reabilitação, os próximos passos, as dificuldades do mês e as novidades partilhadas pelo gestor do projeto.',
      'Participar num investimento imobiliário também significa querer saber o que acontece com o imóvel depois de assinar o contrato.',
      'Imagine que decidiu participar na reabilitação de uma habitação: não tem de se deslocar à obra para gerir os trabalhos, mas interessa-lhe saber como a operação avança.',
      'Somos nós que tratamos da sua gestão e o mantemos informado durante o processo. O acompanhamento mensal permite conhecer a evolução do projeto, incluindo os aspetos que não avançam como previsto.',
      'É uma forma de manter o contacto com a atividade imobiliária a que o seu investimento está ligado.',
    ],
    sections: [
      {
        h: 'O que pode saber através de cada relatório mensal',
        p: [
          'O relatório começa com um resumo do estado da obra, que o situa no momento atual da reabilitação. Em seguida, apresenta os próximos passos, para que perceba que trabalhos vêm a seguir e como o projeto continua.',
          'Inclui também os desafios do mês. Não se trata apenas de comunicar avanços, mas de explicar com clareza aquilo que não corre como previsto.',
          'Por exemplo, se hipoteticamente uma intervenção se atrasar, conhecer essa dificuldade ajuda a interpretar a evolução da obra sem confundir o calendário inicial com um resultado assegurado.',
          'Por fim, incluímos uma mensagem do gestor do projeto, a pessoa que acompanha o seu desenvolvimento no terreno.',
          'Assim pode conhecer o andamento da reabilitação a partir da perspetiva de quem está a cargo dela.',
        ],
        card: {
          title: 'Purple Balcony',
          subtitle: 'Relatório mensal de acompanhamento',
          blocks: [
            ['Resumo', 'Estado atual da reabilitação e situação do projeto.'],
            ['Próximos passos', 'Trabalhos previstos para a etapa seguinte da reabilitação.'],
            ['Desafios do mês', 'Dificuldades e aspetos que exigem atenção durante a obra.'],
            ['Mensagem do gestor', 'Informação da pessoa que acompanha o projeto no terreno.'],
          ],
          foot: ['Periodicidade: dia 1 de cada mês.', 'Canais: email e área do investidor.', 'Idiomas: português, inglês, espanhol e francês.'],
          note: 'Representação ilustrativa da estrutura do relatório.',
        },
      },
      {
        h: 'Acompanhe o seu investimento a partir da área do investidor',
        p: [
          'Não precisa de estar perto do imóvel para consultar o acompanhamento da obra.',
          'Enviamos os relatórios por email no dia 1 de cada mês e deixamo-los também disponíveis na área do investidor da aplicação da Purple Balcony. Os relatórios estão disponíveis em português, inglês, espanhol ou francês.',
          'Pode voltar a consultar os relatórios anteriores, porque ficam guardados na sua área do investidor.',
          'Lê-los em conjunto ajuda a compreender melhor o percurso da reabilitação, desde os trabalhos comunicados até às dificuldades e aos próximos passos de cada período.',
          'A gestão da obra continua a caber à Purple Balcony: pode dedicar esse tempo a conhecer como se desenvolve o projeto em que participa.',
        ],
        steps: [
          'Participação no projeto através de contrato.',
          'Receção de relatórios mensais durante a obra.',
          'Consulta do histórico na área do investidor.',
          'Conclusão do projeto.',
          'Liquidação de acordo com o resultado e o contrato.',
        ],
      },
      {
        h: 'Do acompanhamento da obra à prestação de contas',
        p: [
          'O artigo 26.º, n.º 1, alínea d), do Decreto-Lei n.º 231/81, de 28 de julho, obriga o associante a prestar as informações justificadas pela natureza e pelo objeto do contrato.',
          'O artigo 31.º estabelece a prestação de contas nas datas previstas para a participação e, além disso, anualmente.',
          'Os nossos relatórios mensais complementam o acompanhamento do investimento, sem substituir a prestação formal de contas.',
          'No final do projeto recebe a liquidação, com as contas da operação, o tratamento do seu capital e a parte do resultado que lhe cabe de acordo com o contrato.',
          'O capital permanece investido até ao final do projeto e não está garantido: pode perder parte ou a totalidade do seu investimento.',
          'Não é um depósito bancário nem está coberto pelo Fundo de Garantia de Depósitos. De acordo com o enquadramento comunicado pela Purple Balcony, também não se enquadra no crowdfunding regulado pelo Regulamento (UE) 2020/1503.',
        ],
      },
    ],
    faqs: [
      ['Quando recebo o relatório do meu projeto imobiliário?', 'Recebe um relatório no dia 1 de cada mês enquanto a obra decorre. Enviamo-lo por email e fica disponível na área do investidor.'],
      ['Em que idioma recebo os relatórios da Purple Balcony?', 'Os relatórios estão disponíveis em português, inglês, espanhol ou francês.'],
      ['Onde posso consultar os relatórios anteriores do meu investimento?', 'Os relatórios ficam guardados na área do investidor da aplicação da Purple Balcony. Pode voltar a consultá-los aí.'],
      ['O relatório inclui informação sobre atrasos e dificuldades?', 'Sim. Inclui os desafios do mês e explica o que não avança como previsto, além do resumo, dos próximos passos e da mensagem do gestor.'],
      ['O relatório mensal substitui a prestação de contas prevista na lei?', 'Não. O relatório comunica a evolução da obra, enquanto a prestação de contas responde às obrigações do artigo 31.º do Decreto-Lei n.º 231/81 e às condições contratuais.'],
      ['Que informação recebo no final do projeto?', 'Recebe a liquidação com as contas do projeto, o tratamento do capital e a parte do resultado que lhe cabe de acordo com o contrato. A recuperação do seu investimento não está garantida.'],
    ],
    closing: {
      h: 'Saiba como evolui o seu investimento imobiliário',
      p: 'Se lhe interessa participar numa reabilitação imobiliária e acompanhar a sua evolução sem tratar pessoalmente da gestão, explore os projetos da Purple Balcony.',
      p2: 'Consulte as condições de cada oportunidade e descubra como se organiza o acompanhamento da obra. Conhecer a atividade em que participa implica também compreender os seus riscos.',
      links: [
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo de investimento' },
        { href: 'https://blog.purplebalcony.com/', label: 'Explorar o blog da Purple Balcony' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas e institucionais',
    sources: [
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho, Diário da República', detail: 'Artigo 26.º, n.º 1, alínea d): obrigação do associante de prestar informações de acordo com a natureza e o objeto do contrato. Artigo 31.º: obrigação de prestação de contas.' },
      { label: 'Regulamento (UE) 2020/1503', detail: 'Referência do aviso legal comum do conjunto de guias.' },
      { label: 'Purple Balcony', detail: 'Informação institucional sobre o modelo de investimento, as oportunidades e a aplicação.' },
    ],
  },
  8: {
    slug: 'como-investir',
    title: 'Como investir por associação em participação em Portugal',
    description: 'Saiba como investir em projetos imobiliários da Purple Balcony: que documentos precisa, como escolher um imóvel, assinar o contrato e ativar o seu investimento.',
    h1: 'Como se investe: do registo na app à assinatura do contrato',
    intro: [
      'Para investir por associação em participação com a Purple Balcony, crie uma conta na nossa aplicação, valide a sua identidade e escolha um projeto imobiliário.',
      'Depois, poderá ler e assinar o contrato, fazer a transferência e aguardar que a nossa equipa confirme a receção e ative o seu investimento. Vai precisar de um número de identificação fiscal português (NIF), de um documento de identificação e de um IBAN.',
      'Talvez tenha encontrado uma habitação em reabilitação que lhe interessa e queira saber o que precisa para participar no seu resultado económico.',
      'Não tem de comprar pessoalmente o imóvel nem tratar da obra: somos nós que gerimos a operação imobiliária e a sua participação fica definida num contrato ligado ao projeto.',
      'Todo o percurso, do registo à assinatura, é feito através da aplicação. Antes de investir dinheiro, poderá conhecer as condições do investimento, a sua duração e os riscos que implica participar.',
    ],
    process: {
      title: 'Do registo ao seu primeiro investimento',
      subtitle: 'Conheça os passos para participar num projeto imobiliário da Purple Balcony.',
      steps: [
        ['Crie a sua conta', 'Registe-se na aplicação da Purple Balcony.'],
        ['Valide a sua identidade', 'Apresente o seu NIF português e o seu documento de identificação. A nossa equipa irá rever a informação.'],
        ['Escolha o seu projeto imobiliário', 'Consulte as oportunidades disponíveis e as condições de participação. Indique o montante que pretende investir.'],
        ['Leia e assine o contrato', 'Consulte as condições da operação e assine o contrato de associação em participação na aplicação.'],
        ['Faça a transferência', 'Envie o montante para a conta indicada depois de assinar o contrato.'],
        ['Ativação do seu investimento', 'A nossa equipa confirma a receção da transferência e ativa a sua participação no projeto.'],
      ],
      ctas: [
        { href: 'https://app.purplebalcony.com/', label: 'Criar a minha conta', primary: true },
        { href: INVESTORS, label: 'Conhecer as oportunidades' },
      ],
      note: 'O capital investido não está garantido. Consulte as condições e os riscos de cada projeto.',
    },
    sections: [
      {
        h: 'Crie a sua conta e prepare a documentação',
        p: [
          'O primeiro passo é registar-se na aplicação da Purple Balcony.',
          'Para validar a sua identidade precisa do NIF português e do Cartão de Cidadão, ou de outro documento de identificação. Vai precisar também do IBAN da conta onde serão feitos os pagamentos relativos ao seu investimento.',
          'A nossa equipa revê a informação e aprova a conta assim que a validação estiver concluída. Este processo costuma demorar poucos dias úteis, embora o prazo possa variar.',
          'Ter a documentação preparada permite-lhe iniciar o registo com os dados necessários.',
          'Criar uma conta não significa que fez um investimento: a participação é ativada depois de selecionar o projeto, assinar o respetivo contrato e confirmar a transferência.',
        ],
        checklist: {
          title: 'Tem tudo preparado?',
          subtitle: 'Documentação necessária para iniciar o seu processo de investimento.',
          items: ['NIF português.', 'Cartão de Cidadão ou outro documento de identificação.', 'IBAN da conta onde receberá os pagamentos.'],
          done: 'Tem preparada a documentação básica para iniciar o registo.',
          cta: { href: 'https://app.purplebalcony.com/', label: 'Criar a minha conta' },
        },
      },
      {
        h: 'Escolha um projeto e conheça o contrato antes de investir',
        p: [
          'Com a sua conta validada, pode consultar os projetos disponíveis e escolher a operação imobiliária em que lhe interessa participar.',
          'Indique o montante que pretende investir de acordo com as condições dessa oportunidade. A maioria dos nossos projetos aceita investimentos a partir de 1 000 €, mas deve consultar o mínimo concreto antes de decidir.',
          'Por exemplo, se uma habitação em reabilitação corresponder aos seus interesses, pode rever as condições económicas do respetivo projeto e o contrato de associação em participação correspondente.',
          'Leia como é determinada a sua parte do resultado, que duração está prevista e que riscos assume.',
          'A assinatura é feita na aplicação antes de transferir o dinheiro. Depois de aprovada a sua identidade, pode assinar e ordenar a transferência no mesmo dia, sem que isso garanta a ativação imediata.',
        ],
        cta: { href: INVESTORS, label: 'Explorar os projetos da Purple Balcony' },
      },
      {
        h: 'Da transferência ao acompanhamento do seu investimento',
        p: [
          'Depois de assinar o contrato, faça a transferência para a conta indicada. Quando a nossa equipa confirma a receção do dinheiro, ativa o seu investimento.',
          'A partir daí, durante a obra, recebe um relatório no dia 1 de cada mês por email e na área do investidor.',
          'No final do projeto recebe a liquidação de acordo com o resultado e as condições contratuais.',
          'O capital permanece investido até ao final do projeto e não está garantido: pode perder parte ou a totalidade do seu investimento.',
          'Não se trata de um depósito bancário nem está coberto pelo Fundo de Garantia de Depósitos. De acordo com o enquadramento comunicado pela Purple Balcony, também não se encontra abrangido pelo regime de crowdfunding regulado pelo Regulamento (UE) 2020/1503.',
        ],
        steps: [
          'Investimento ativo.',
          'Relatórios mensais durante a reabilitação.',
          'Consulta dos relatórios na área do investidor.',
          'Conclusão do projeto.',
          'Liquidação de acordo com o resultado e as condições contratuais.',
        ],
      },
    ],
    faqs: [
      ['Qual é o investimento mínimo na Purple Balcony?', 'A maioria dos projetos aceita investimentos a partir de 1 000 €. Verifique o montante mínimo e as restantes condições da oportunidade concreta em que lhe interessa participar.'],
      ['Que documentos preciso para investir?', 'Precisa de um NIF português, do Cartão de Cidadão ou de outro documento de identificação e do IBAN da conta onde serão feitos os pagamentos relativos ao seu investimento.'],
      ['Quanto tempo demora a validação da minha identidade?', 'Habitualmente demora poucos dias úteis, embora possa variar. A conta tem de estar aprovada antes de avançar para a assinatura do contrato.'],
      ['Posso ler o contrato antes de transferir o dinheiro?', 'Sim. Pode consultar e assinar o contrato de associação em participação na aplicação antes de fazer a transferência.'],
      ['Quando começa o meu investimento no projeto?', 'O investimento é ativado quando a nossa equipa confirma a receção da transferência e faz a ativação. Assinar o contrato ou ordenar a transferência não equivale, por si só, a ter um investimento ativo.'],
      ['Como posso acompanhar o projeto depois de investir?', 'Durante a obra recebe um relatório no dia 1 de cada mês por email e na área do investidor. No final do projeto recebe a liquidação de acordo com o resultado e o contrato.'],
    ],
    closing: {
      h: 'Descubra as oportunidades imobiliárias da Purple Balcony',
      p: 'Se quer conhecer as oportunidades imobiliárias da Purple Balcony, explore os projetos e consulte as suas condições.',
      p2: 'Pode criar a sua conta e preparar a documentação necessária para aceder ao processo de investimento. Antes de assinar e transferir dinheiro, reveja o contrato, a duração prevista e os riscos da operação.',
      links: [
        { href: 'https://app.purplebalcony.com/', label: 'Aceder à aplicação da Purple Balcony' },
        { href: INVESTORS, label: 'Consultar as oportunidades de investimento' },
        { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo de investimento' },
      ],
    },
    sourcesTitle: 'Fontes jurídicas e institucionais',
    sources: [
      { label: 'Purple Balcony', detail: 'Site institucional, oportunidades de investimento e aplicação.' },
      { label: 'Decreto-Lei n.º 231/81, de 28 de julho, Diário da República', detail: 'Artigo 21.º: noção de associação em participação. Artigo 23.º: forma do contrato. Artigo 24.º: entradas do associado. Artigo 25.º: participação nos lucros e nas perdas. Artigo 26.º: obrigações do associante. Artigo 31.º: prestação de contas.' },
      { label: 'Regulamento (UE) 2020/1503', detail: 'Referência do aviso legal comum do conjunto de guias.' },
    ],
  },
};

// Kept for the next guides (tax components share these central figures).
export const PT_SHARED = { INVESTORS, LINKS, IRS_2026, IRC, EXAMPLE_MARGINAL_RATE_PCT };
