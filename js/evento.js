/*
  DADOS DO EVENTO
  ---------------
  Para mudar datas, local, e-mail ou textos, edite só este arquivo.
  Não é preciso mexer no index.html.
  Cada texto tem duas versões: pt (português) e en (inglês).
*/
window.EVENTO = {
  // Primeiro e último dia (formato AAAA-MM-DD). Datas provisórias.
  inicio: "2027-11-10",
  fim: "2027-11-11",
  // Horário de início do 1º dia, para a contagem regressiva (fuso de Brasília).
  inicioHora: "2027-11-10T08:30:00-03:00",

  // E-mail de contato. Deixe "" (vazio) para esconder o botão.
  email: "contato@opengroup.com.br",

  // Logo. Coloque o arquivo na pasta img/ e escreva o nome aqui, por exemplo "img/logo.svg".
  // Deixe "" para mostrar o nome "The Open Group" em texto.
  logo: "img/logo-the-open-group.png",

  // Formulário de pré-inscrição -> Google Forms.
  // Enquanto "acao" estiver vazio, a página só mostra um aviso de teste e não envia nada.
  // acao: endereço do formulário terminado em /formResponse
  // campos: o código "entry.NNNN" de cada pergunta do formulário Google.
  formulario: {
    acao: "",
    campos: {
      nome: "",
      email: "contato@opengroup.com.br",
      empresa: "",
      cargo: "",
      interesse: "",
      consentimento: ""
    }
  },

  textos: {
    titulo_pagina: {
      pt: "Brazil Conference 2027 | The Open Group | Reserve a data",
      en: "Brazil Conference 2027 | The Open Group | Save the Date"
    },
    organizador: { pt: "The Open Group apresenta", en: "The Open Group presents" },
    nome: { pt: "Brazil Conference 2027", en: "Brazil Conference 2027" },
    selo: { pt: "Reserve a data", en: "Save the date" },
    datas: { pt: "10 e 11 de novembro de 2027", en: "November 10–11, 2027" },
    cidade: { pt: "São Paulo, Brasil", en: "São Paulo, Brazil" },
    resumo: {
      pt: "Dois dias para aprender, trocar experiências e conhecer pessoas que trabalham com arquitetura corporativa, transformação digital e padrões abertos.",
      en: "Two days to learn, share experience and meet people who work with enterprise architecture, digital transformation and open standards."
    },
    faltam: { pt: "Faltam", en: "Only" },
    cal_nota: { pt: "Reserve na sua agenda", en: "Block your calendar" },
    ingresso_rotulo: { pt: "Pré-inscrição", en: "Pre-registration" },
    datas_curta: { pt: "10–11 nov 2027", en: "Nov 10–11, 2027" },
    cidade_curta: { pt: "São Paulo", en: "São Paulo" },
    form_enviando: { pt: "Enviando...", en: "Sending..." },
    form_erro: { pt: "Não foi possível enviar. Tente de novo em instantes.", en: "We couldn't send it. Please try again shortly." },
    dias: { pt: "dias", en: "days to go" },
    botao_pre: { pt: "Quero a pré-inscrição", en: "Pre-register" },
    botao_agenda: { pt: "Salvar na minha agenda", en: "Add to my calendar" },
    agenda_google: { pt: "Google Agenda", en: "Google Calendar" },
    agenda_arquivo: { pt: "Outlook, Apple e outros (.ics)", en: "Outlook, Apple and others (.ics)" },

    dias_titulo: { pt: "Como vão ser os dois dias", en: "What to expect" },
    dia1_rotulo: { pt: "Dia 1 · 10 de novembro", en: "Day 1 · November 10" },
    dia1_titulo: { pt: "Palestras e painéis", en: "Talks and panels" },
    dia1_texto: {
      pt: "Especialistas do Brasil e de outros países contam o que funciona na prática. No fim do dia, tempo para conversar e fazer contatos.",
      en: "Experts from Brazil and abroad share what works in practice. At the end of the day, time to talk and network."
    },
    dia1_local: { pt: "Local: em breve", en: "Venue: coming soon" },
    dia2_rotulo: { pt: "Dia 2 · 11 de novembro", en: "Day 2 · November 11" },
    dia2_titulo: { pt: "Workshops práticos", en: "Hands-on workshops" },
    dia2_texto: {
      pt: "Turmas menores, com instrutores do The Open Group, para colocar a mão na massa. Vagas limitadas.",
      en: "Smaller groups, led by The Open Group instructors, to put ideas into practice. Limited places."
    },
    dia2_local: { pt: "Local: SPAX, Avenida Paulista", en: "Venue: SPAX, Avenida Paulista" },

    proximos_titulo: { pt: "Próximas datas", en: "Key dates" },
    prox1_data: { pt: "24 de março de 2027", en: "March 24, 2027" },
    prox1_texto: { pt: "Abre a chamada de palestras (Call for Presentations).", en: "Call for Presentations opens." },
    prox2_data: { pt: "3 de maio de 2027", en: "May 3, 2027" },
    prox2_texto: { pt: "Abrem as inscrições, com preço promocional.", en: "Registration opens, with early bird prices." },
    prox3_data: { pt: "5 de julho de 2027", en: "July 5, 2027" },
    prox3_texto: { pt: "Fecha a chamada de palestras.", en: "Call for Presentations closes." },

    form_titulo: { pt: "Faça sua pré-inscrição", en: "Pre-register now" },
    form_texto: {
      pt: "É grátis e não obriga você a nada. Você recebe as novidades primeiro e um aviso quando as inscrições abrirem.",
      en: "It's free and there is no commitment. You'll get the news first and a note when registration opens."
    },
    brinde_titulo: { pt: "Ganhe um brinde especial", en: "Get a special gift" },
    brinde_texto: {
      pt: "Faça a pré-inscrição agora e, depois, inscreva-se no evento quando as inscrições abrirem. Você ganha um brinde especial do The Open Group.",
      en: "Pre-register now, then register for the event when registration opens. You'll get a special gift from The Open Group."
    },
    campo_nome: { pt: "Nome completo", en: "Full name" },
    campo_email: { pt: "E-mail", en: "Email" },
    campo_empresa: { pt: "Empresa", en: "Company" },
    campo_cargo: { pt: "Cargo", en: "Job title" },
    campo_interesse: { pt: "Tenho interesse em (opcional):", en: "I'm interested in (optional):" },
    int_participar: { pt: "Participar", en: "Attending" },
    int_palestrar: { pt: "Palestrar", en: "Speaking" },
    int_patrocinar: { pt: "Patrocinar", en: "Sponsoring" },
    campo_lgpd: {
      pt: "Aceito receber e-mails sobre a Brazil Conference 2027. Posso cancelar quando quiser. Li a <a href=\"privacidade.html\">política de privacidade</a>.",
      en: "I agree to receive emails about Brazil Conference 2027. I can unsubscribe at any time. I have read the <a href=\"privacidade.html\">privacy policy</a>."
    },
    botao_enviar: { pt: "Enviar", en: "Send" },
    form_ok: {
      pt: "Pronto! Sua pré-inscrição foi registrada. Até breve.",
      en: "Done! Your pre-registration is in. See you soon."
    },
    form_teste: {
      pt: "Esta é uma versão de teste. Os dados não foram enviados.",
      en: "This is a test version. Your data was not sent."
    },

    patro_titulo: { pt: "Sua empresa quer patrocinar?", en: "Want to sponsor?" },
    patro_texto: {
      pt: "Temos cotas para empresas que querem mostrar seu trabalho a este público. Fale com a gente e receba o material com os benefícios para patrocinadores.",
      en: "We have packages for companies that want to reach this audience. Get in touch and receive our material on sponsor benefits."
    },
    botao_contato: { pt: "Quero o material para patrocinadores", en: "Send me the sponsor material" },
    email_assunto: { pt: "Patrocínio Brazil Conference 2027", en: "Sponsorship Brazil Conference 2027" },
    email_corpo: {
      pt: "Olá! Quero receber o material sobre os benefícios para patrocinadores da Brazil Conference 2027.\n\nNome:\nEmpresa:\nTelefone:",
      en: "Hello! I'd like to receive the material on sponsor benefits for Brazil Conference 2027.\n\nName:\nCompany:\nPhone:"
    },

    rodape_org: { pt: "Organização: The Open Group", en: "Organized by The Open Group" },
    rodape_priv: { pt: "Política de privacidade", en: "Privacy policy" },
    rodape_imagem: {
      pt: "O evento será fotografado e filmado. As imagens podem ser usadas na divulgação.",
      en: "The event will be photographed and filmed. Images may be used for promotion."
    }
  }
};
