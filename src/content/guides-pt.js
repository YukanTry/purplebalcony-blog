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
};

// Kept for the next guides (tax components share these central figures).
export const PT_SHARED = { INVESTORS, LINKS, IRS_2026, IRC, EXAMPLE_MARGINAL_RATE_PCT };
