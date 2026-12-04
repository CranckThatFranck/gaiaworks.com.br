/**
 * Conteúdo institucional v1.2 — Marketiza, 04/12/2026 (FINAL, liberada para publicação).
 * Fonte: gaiaworks-institucional-pt-en.md. Ponto único de troca de textos.
 */

export const HOME = {
  eyebrow: 'Estúdio de produto e pesquisa em inteligência artificial',
  headline: 'Tecnologia que simplifica o dia a dia de quem trabalha.',
  paragraphs: [
    'A Gaia Works é um estúdio de produto e pesquisa em inteligência artificial. Construímos software para problemas concretos: o microempreendedor que precisa vender e controlar o caixa, a pessoa que quer aprender um idioma sem depender de material em inglês, e a automação de tarefas repetitivas que consomem o tempo de quem produz.',
    'Nosso propósito é pesquisa e tecnologia que facilitem a vida das pessoas. Tratamos o negócio como meio, não como fim: cada produto nasce de um problema real observado de perto, é construído com cuidado de engenharia e é mantido de forma sustentável.',
  ],
  links: [
    { label: 'Conhecer os produtos', href: '#produtos' },
    { label: 'Equipe fundadora', href: '#equipe-fundadora' },
    { label: 'Falar com a gente', href: '#empresa' },
  ],
} as const;

export const ABOUT = {
  eyebrow: 'O que fazemos',
  title: 'Produtos próprios, com pesquisa aplicada como base',
  paragraphs: [
    'A Gaia Works desenvolve e opera produtos de software próprios, com pesquisa aplicada em inteligência artificial como base técnica. Trabalhamos em ciclos curtos, com atenção a três coisas que consideramos inegociáveis: o produto funcionar sem depender de conexão estável, o dado do usuário pertencer ao usuário, e a interface ser compreensível sem manual.',
    'Parte do nosso tempo é dedicada a pesquisa que ainda não virou produto — investigação de automação assistida por IA, modelos que rodam no próprio aparelho e formas de reduzir o atrito entre software e tarefas cotidianas. É desse trabalho que saem as decisões técnicas dos produtos comerciais.',
  ],
} as const;

export const FOUNDER = {
  eyebrow: 'Equipe fundadora',
  title: 'Equipe fundadora',
  name: 'Francisco Oliveira',
  role: 'fundador, único sócio e responsável técnico',
  paragraphs: [
    'Francisco Oliveira é engenheiro de software e pós-graduando em inteligência artificial. Fundou a Gaia Works em 2023 e responde por todas as frentes da empresa: definição de produto, arquitetura e desenvolvimento, infraestrutura, publicação nas lojas e atendimento aos usuários.',
    'Na prática, isso significa que ele é o autor do Negócio de Bolso e do Mali Thai, o responsável pelas decisões técnicas e o ponto de contato para dados pessoais, além de ser o contato para usuários, parceiros e autoridades.',
    'A Gaia Works é uma empresa individual: não possui outros sócios, empregados ou prestadores com vínculo permanente. Toda a operação é conduzida pelo fundador.',
  ],
  formationTitle: 'Formação e atuação técnica',
  formation: [
    'Engenharia de software, com atuação profissional na área',
    'Pós-graduação em inteligência artificial (em curso)',
    'Desenvolvimento Android (Kotlin/Jetpack Compose), back-end Java/Spring, front-end React e infraestrutura em nuvem',
  ],
  contacts: [
    { label: 'francisco@negociodebolso.com', href: 'mailto:francisco@negociodebolso.com' },
    { label: 'contato@gaiaworks.com.br', href: 'mailto:contato@gaiaworks.com.br' },
  ],
} as const;

export const FUNDING = {
  eyebrow: 'Como a empresa se sustenta',
  title: 'Receita reinvestida, ritmo sustentável',
  paragraphs: [
    'A Gaia Works é uma empresa individual, sustentada pelo próprio fundador, com a receita dos produtos integralmente reinvestida no desenvolvimento, na infraestrutura e na manutenção do que já está no ar.',
    'Esse arranjo define nosso ritmo: poucas frentes, feitas com profundidade, sem pressa de escalar.',
  ],
} as const;

export const GAIA_VISION = {
  name: 'Gaia Vision AI',
  tagline: 'Pesquisa em automação assistida',
  description:
    'Frente de pesquisa e desenvolvimento em automação cognitiva: agentes capazes de operar interfaces gráficas e executar tarefas repetitivas em Android e Linux, com supervisão humana. É pesquisa aplicada, sem produto comercial lançado.',
} as const;

export const FOOTER_LINE = 'Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brasil · Desde 2023' as const;

export const MALI_STATUS =
  'Em desenvolvimento e testes. Ainda não publicado na Google Play.' as const;
