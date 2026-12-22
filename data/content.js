// Conteúdo do site. Fonte: Instagram @nucleoideiaemacao (extraído em 22/12/2026).
// Itens marcados TODO precisam de confirmação do núcleo antes de publicar.
window.CONTENT = {
  nucleo: {
    nome: "Núcleo Ideia em Ação",
    entidade: "ACIM Maringá",
    programa: "Programa Empreender",
    lema: "Testar, conectar e escalar juntos",
    instagram: "https://www.instagram.com/nucleoideiaemacao/",
    inscricao: "https://unelink.com.br/f/c400ebd3-f5e0-47ae-9850-81c4c7bd9ec0",
    whatsapp: null, // TODO: número de contato do núcleo
  },
  encontro: {
    regra: "Uma quarta-feira por mês (3ª semana), das 19h às 21h",
    horario: "19h às 21h",
    local: "ACIM Maringá",
    auditorio: "Auditório Ângelo Planas",
    endereco: null, // TODO: endereço completo para o mapa
    cidade: "Maringá, PR",
  },
  // Calendário oficial 2027 (fevereiro a dezembro), enviado pelo núcleo. Presencial, com todo o grupo. Sujeito a alterações.
  calendario: [
    { data: "2027-02-17" }, { data: "2027-03-17" }, { data: "2027-04-14" }, { data: "2027-05-19" },
    { data: "2027-06-16" }, { data: "2027-07-21" }, { data: "2027-08-18" }, { data: "2027-09-22" },
    { data: "2027-10-20" },
    { data: "2027-11-17", nota: "Planejamento 2028" },
    { data: "2027-12-08", nota: "Confraternização do núcleo" },
  ],
  eventoEspecial: {
    titulo: "Quanto tempo sua ideia vai ficar na gaveta?",
    data: "2026-12-01T19:00:00-03:00",
    descricao: "Palestras e showcase de startups do núcleo. Entrada gratuita, vagas limitadas.",
  },
  // Placeholder até o núcleo enviar o histórico real de encontros.
  encontrosPassados: [
    { data: "Data do encontro", titulo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { data: "Data do encontro", titulo: "Sed do eiusmod tempor incididunt ut labore et dolore magna." },
    { data: "Data do encontro", titulo: "Ut enim ad minim veniam, quis nostrud exercitation ullamco." },
    { data: "Data do encontro", titulo: "Duis aute irure dolor in reprehenderit in voluptate velit." },
  ],
  pilares: [
    { titulo: "Experiência compartilhada", texto: "Seu desafio de hoje pode ser a solução que outro membro já validou ontem." },
    { titulo: "Troca real", texto: "Um ambiente seguro para expor dores e celebrar conquistas, sem julgamentos." },
    { titulo: "Crescimento mútuo", texto: "Ferramentas, automações e networking estratégico dentro da rede ACIM." },
  ],
  // Empresas do grupo: tudo placeholder até chegarem os dados reais. A página empresa.html?e=<id> lê esta lista.
  empresas: [
    {
      id: "empresa-1",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
    {
      id: "empresa-2",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
    {
      id: "empresa-3",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
    {
      id: "empresa-4",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
    {
      id: "empresa-5",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
    {
      id: "empresa-6",
      nome: "Nome da empresa",
      segmento: "Segmento de atuação",
      resumo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      sobre: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."],
      servicos: [
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
        { titulo: "Nome do serviço", descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
      ],
      contato: { whatsapp: null, instagram: null, site: null }, // TODO: whatsapp só dígitos com DDI, ex. 5544999999999
    },
  ],
  // Pessoas do núcleo: placeholders. url pode ser Instagram, LinkedIn ou qualquer link; rede é o rótulo exibido.
  pessoas: [
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
    { nome: "Nome da pessoa", rede: "Instagram ou LinkedIn", url: null, foto: null },
  ],
  // Identidade vista no pôster do evento de 01/12: índigo, verde-limão, creme, tipografia Poppins.
  // O logo é um traço roxo/azul de lâmpada com 3 pessoas; parceiros: ACIM (azul/petróleo) e Empreender (verde).
  paleta: { indigo: "#2222CC", lima: "#C8F03C", creme: "#F4F0EA", tinta: "#14143A" }, // aproximadas, refinar
};
