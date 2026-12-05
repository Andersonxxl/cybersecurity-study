// CYBERSECURITY RED TEAM - STUDY TRACKER
// ==========================================

// ---------- CONTEÚDO DO CURSO ----------

const studyModules = [
  {
    id: "00",
    title: "Orientação",
    topics: [
      "Objetivos do curso",
      "Como utilizar este material",
      "Metodologia de estudo",
      "Ética e responsabilidade profissional",
      "Regras de utilização dos laboratórios",
      "Organização do ambiente de estudos"
    ]
  },
  {
    id: "01",
    title: "Fundamentos de Computação",
    topics: [
      "Como funciona um computador",
      "Hardware e software",
      "Processador, memória RAM e armazenamento",
      "Sistemas operacionais",
      "Arquivos e diretórios",
      "Processos e serviços",
      "Usuários e permissões",
      "Arquitetura de sistemas"
    ]
  },
  {
    id: "02",
    title: "Fundamentos de Redes",
    topics: [
      "O que é uma rede de computadores",
      "LAN, WAN e WLAN",
      "Modelo OSI",
      "Modelo TCP/IP",
      "Endereçamento IPv4",
      "Endereçamento IPv6",
      "Máscara de sub-rede",
      "Gateway",
      "DNS",
      "DHCP",
      "ARP",
      "ICMP",
      "TCP e UDP",
      "Portas e serviços",
      "Roteadores e switches",
      "Firewalls",
      "NAT",
      "VPN"
    ]
  },
  {
    id: "03",
    title: "Linux e Terminal",
    topics: [
      "Introdução ao Linux",
      "Distribuições Linux",
      "Estrutura de diretórios",
      "Navegação pelo terminal",
      "Comandos básicos",
      "Manipulação de arquivos",
      "Permissões de arquivos",
      "Usuários e grupos",
      "Gerenciamento de processos",
      "Gerenciamento de pacotes",
      "Serviços e inicialização",
      "Variáveis de ambiente",
      "Redirecionamento",
      "Pipes",
      "Shell scripting básico",
      "Bash"
    ]
  },
  {
    id: "04",
    title: "Programação para Segurança",
    topics: [
      "Lógica de programação",
      "Algoritmos",
      "Variáveis e constantes",
      "Tipos de dados",
      "Operadores",
      "Estruturas condicionais",
      "Estruturas de repetição",
      "Funções",
      "Arrays e objetos",
      "Manipulação de strings",
      "Tratamento de erros",
      "Programação com JavaScript",
      "Introdução ao Python",
      "Automação de tarefas",
      "Leitura e escrita de arquivos",
      "Requisições HTTP com código",
      "Expressões regulares"
    ]
  },
  {
    id: "05",
    title: "Fundamentos de Segurança da Informação",
    topics: [
      "O que é segurança da informação",
      "Confidencialidade",
      "Integridade",
      "Disponibilidade",
      "Autenticidade",
      "Não repúdio",
      "Ativos e ameaças",
      "Vulnerabilidades e riscos",
      "Controles de segurança",
      "Gestão de riscos",
      "Políticas de segurança",
      "Princípio do menor privilégio",
      "Defesa em profundidade"
    ]
  },
  {
    id: "06",
    title: "Fundamentos de Cybersecurity",
    topics: [
      "O que é Cybersecurity",
      "Blue Team",
      "Red Team",
      "Purple Team",
      "SOC",
      "Threat Intelligence",
      "Threat Hunting",
      "Incident Response",
      "Hardening",
      "Monitoramento de segurança",
      "Logs e eventos",
      "Indicadores de comprometimento",
      "MITRE ATT&CK",
      "Ciclo de vida de um ataque"
    ]
  },
  {
    id: "07",
    title: "Metodologia Red Team",
    topics: [
      "O que é Red Team",
      "Diferença entre Red Team e Pentest",
      "Regras de engajamento",
      "Escopo e autorização",
      "Planejamento de operações",
      "Reconhecimento",
      "Modelagem de ameaças",
      "Simulação de adversários",
      "Execução controlada",
      "Documentação de evidências",
      "Relatórios técnicos",
      "Lições aprendidas"
    ]
  },
  {
    id: "08",
    title: "Reconhecimento e OSINT",
    topics: [
      "Introdução ao reconhecimento",
      "Reconhecimento passivo",
      "Reconhecimento ativo",
      "OSINT",
      "Pesquisa em fontes públicas",
      "Análise de domínios",
      "DNS e registros públicos",
      "WHOIS",
      "Certificados digitais públicos",
      "Metadados",
      "Google Dorks: uso responsável",
      "Shodan",
      "Censys",
      "Organização de informações",
      "Relatório de reconhecimento"
    ]
  },
  {
    id: "09",
    title: "Enumeração e Análise de Redes",
    topics: [
      "Conceito de enumeração",
      "Descoberta de ativos autorizados",
      "Identificação de serviços",
      "Identificação de versões",
      "Análise de portas",
      "Interpretação de resultados",
      "Nmap em laboratório próprio",
      "Wireshark",
      "Análise de tráfego",
      "Captura de pacotes em ambiente controlado",
      "Documentação de ativos"
    ]
  },
  {
    id: "10",
    title: "Segurança Web",
    topics: [
      "Como funciona a Web",
      "HTTP e HTTPS",
      "Métodos HTTP",
      "Cabeçalhos HTTP",
      "Cookies e sessões",
      "Autenticação e autorização",
      "CORS",
      "Same-Origin Policy",
      "HTML e DOM",
      "JavaScript no navegador",
      "APIs REST",
      "Tokens e JWT",
      "Gerenciamento de sessão",
      "Arquitetura cliente-servidor"
    ]
  },
  {
    id: "11",
    title: "OWASP e Vulnerabilidades Web",
    topics: [
      "Introdução ao OWASP",
      "OWASP Top 10",
      "Broken Access Control",
      "Cryptographic Failures",
      "Injection",
      "Insecure Design",
      "Security Misconfiguration",
      "Authentication Failures",
      "Software and Data Integrity Failures",
      "Logging and Monitoring Failures",
      "SSRF",
      "XSS",
      "CSRF",
      "SQL Injection",
      "Path Traversal",
      "IDOR",
      "File Upload Security",
      "Rate Limiting",
      "Validação de entradas",
      "Prevenção e correção de vulnerabilidades"
    ]
  },
  {
    id: "12",
    title: "Segurança de Aplicações e APIs",
    topics: [
      "Arquitetura de APIs",
      "Autenticação em APIs",
      "Autorização em APIs",
      "API Keys",
      "JWT",
      "OAuth 2.0",
      "Controle de acesso",
      "Validação de dados",
      "Tratamento de erros",
      "Limitação de requisições",
      "Documentação de APIs",
      "Testes de segurança em APIs próprias"
    ]
  },
  {
    id: "13",
    title: "Ferramentas de Segurança",
    topics: [
      "Kali Linux",
      "BlackArch Linux",
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "Metasploit Framework",
      "Nikto",
      "Gobuster",
      "WhatWeb",
      "John the Ripper em laboratório",
      "Hashcat em laboratório",
      "Ferramentas de análise de logs",
      "Escolha da ferramenta adequada",
      "Interpretação de resultados"
    ]
  },
  {
    id: "14",
    title: "Análise de Vulnerabilidades",
    topics: [
      "Conceitos de vulnerabilidade",
      "CVE",
      "CVSS",
      "CWE",
      "NVD",
      "Classificação de riscos",
      "Falsos positivos",
      "Validação de achados",
      "Análise de impacto",
      "Priorização de correções",
      "Relatórios de vulnerabilidades"
    ]
  },
  {
    id: "15",
    title: "Segurança de Sistemas e Infraestrutura",
    topics: [
      "Hardening Linux",
      "Hardening Windows",
      "Gerenciamento de atualizações",
      "Controle de permissões",
      "Firewall de host",
      "Serviços expostos",
      "SSH seguro",
      "Autenticação multifator",
      "Backup e recuperação",
      "Monitoramento",
      "Auditoria de configurações"
    ]
  },
  {
    id: "16",
    title: "Active Directory e Ambientes Corporativos",
    topics: [
      "Conceitos de domínio",
      "Active Directory",
      "Domain Controller",
      "Usuários e grupos",
      "Políticas de grupo",
      "Kerberos: fundamentos",
      "LDAP: fundamentos",
      "DNS em ambientes corporativos",
      "Permissões e delegação",
      "Auditoria de ambiente",
      "Segurança de identidades"
    ]
  },
  {
    id: "17",
    title: "Cloud Security",
    topics: [
      "Fundamentos de computação em nuvem",
      "IaaS, PaaS e SaaS",
      "Responsabilidade compartilhada",
      "IAM",
      "Controle de acesso",
      "Armazenamento em nuvem",
      "Segurança de redes cloud",
      "Logs e monitoramento",
      "Configurações seguras",
      "Containers",
      "Docker",
      "Segurança de imagens",
      "Kubernetes: fundamentos"
    ]
  },
  {
    id: "18",
    title: "Criptografia e Proteção de Dados",
    topics: [
      "Fundamentos de criptografia",
      "Criptografia simétrica",
      "Criptografia assimétrica",
      "Hashing",
      "Salt",
      "HMAC",
      "Assinaturas digitais",
      "Certificados digitais",
      "TLS e HTTPS",
      "Gerenciamento de chaves",
      "Armazenamento seguro de senhas",
      "Proteção de dados sensíveis"
    ]
  },
  {
    id: "19",
    title: "Segurança e Resposta a Incidentes",
    topics: [
      "Fundamentos de resposta a incidentes",
      "Identificação de incidentes",
      "Coleta de evidências",
      "Preservação de evidências",
      "Análise de logs",
      "Linha do tempo de eventos",
      "Contenção",
      "Erradicação",
      "Recuperação",
      "Relatório pós-incidente",
      "Aprendizado e prevenção"
    ]
  },
  {
    id: "20",
    title: "Ética, Legislação e Governança",
    topics: [
      "Ética profissional",
      "Autorização formal",
      "Escopo de testes",
      "LGPD",
      "Privacidade e proteção de dados",
      "Responsabilidade civil",
      "Responsabilidade penal",
      "Contratos e regras de engajamento",
      "Governança de segurança",
      "Comunicação de vulnerabilidades",
      "Divulgação responsável"
    ]
  },
  {
    id: "21",
    title: "Laboratório e Portfólio",
    topics: [
      "Preparação de laboratório local",
      "Máquinas virtuais",
      "Redes isoladas de laboratório",
      "Aplicações vulneráveis intencionalmente",
      "OWASP Juice Shop",
      "DVWA",
      "Documentação dos experimentos",
      "Registro de evidências",
      "Relatórios técnicos",
      "Estudos de caso",
      "Projetos de segurança",
      "Git e GitHub",
      "Organização do portfólio",
      "Preparação para entrevistas",
      "Plano de evolução profissional"
    ]
  }
];

// ---------- ARMAZENAMENTO ----------

const STORAGE_PROGRESS = "redteam_progress_v1";
const STORAGE_NOTES = "redteam_notes_v1";

/** @type {Record<string, number[]>} */
let progress = JSON.parse(
  localStorage.getItem(STORAGE_PROGRESS) || "{}"
);

// ---------- ELEMENTOS HTML ----------

const modulesList = document.getElementById("modulesList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

const overallPercent = document.getElementById("overallPercent");
const overallBar = document.getElementById("overallBar");
const overallCount = document.getElementById("overallCount");
const completedModules = document.getElementById("completedModules");
const pendingCount = document.getElementById("pendingCount");

const notesArea = document.getElementById("notesArea");
const saveStatus = document.getElementById("saveStatus");
const clearNotes = document.getElementById("clearNotes");
const exportBtn = document.getElementById("exportBtn");

// ---------- FUNÇÕES DE PROGRESSO ----------

/**
 * @param {string} moduleId
 * @param {number} topicIndex
 * @returns {boolean}
 */
function isTopicDone(moduleId, topicIndex) {
  return progress[moduleId]?.includes(topicIndex) || false;
}

/**
 * @param {string} moduleId
 * @param {number} topicIndex
 * @param {boolean} checked
 */
function toggleTopic(moduleId, topicIndex, checked) {
  if (!progress[moduleId]) {
    progress[moduleId] = [];
  }

  if (checked) {
    if (!progress[moduleId].includes(topicIndex)) {
      progress[moduleId].push(topicIndex);
    }
  } else {
    progress[moduleId] = progress[moduleId].filter(
      index => index !== topicIndex
    );
  }

  localStorage.setItem(
    STORAGE_PROGRESS,
    JSON.stringify(progress)
  );

  renderModules();
  updateDashboard();
}

// ---------- CÁLCULO DO PROGRESSO ----------

function getTotalTopics() {
  return studyModules.reduce(
    (total, module) => total + module.topics.length,
    0
  );
}

function getCompletedTopics() {
  return studyModules.reduce(
    (total, module) => total + (progress[module.id]?.length || 0),
    0
  );
}

function updateDashboard() {
  const total = getTotalTopics();
  const completed = getCompletedTopics();

  const percentage = total > 0
    ? Math.round((completed / total) * 100)
    : 0;

  const finishedModules = studyModules.filter(module => {
    return module.topics.every((_, index) =>
      isTopicDone(module.id, index)
    );
  }).length;

  const pending = total - completed;

  overallPercent.textContent = `${percentage}%`;
  overallBar.style.width = `${percentage}%`;

  overallCount.textContent =
    `${completed} de ${total} conteúdos concluídos`;

  completedModules.textContent = finishedModules;
  pendingCount.textContent = pending;
}

// ---------- RENDERIZAÇÃO DOS MÓDULOS ----------

function renderModules() {
  const search = searchInput.value.trim().toLowerCase();
  const filter = filterSelect.value;

  const openedModules = new Set(
    [...modulesList.querySelectorAll("details[open]")].map(
      element => element.dataset.moduleId
    )
  );

  modulesList.innerHTML = "";

  studyModules.forEach(module => {

    const completed = module.topics.filter((_, index) =>
      isTopicDone(module.id, index)
    ).length;

    const total = module.topics.length;

    const percentage = Math.round(
      (completed / total) * 100
    );

    const matchingTopics = module.topics
      .map((topic, index) => ({ topic, index }))
      .filter(item => {
        const done = isTopicDone(module.id, item.index);

        const matchesSearch =
          module.title.toLowerCase().includes(search) ||
          item.topic.toLowerCase().includes(search);

        const matchesFilter =
          filter === "all" ||
          (filter === "done" && done) ||
          (filter === "pending" && !done);

        return matchesSearch && matchesFilter;
      });

    if (matchingTopics.length === 0) {
      return;
    }

    const details = document.createElement("details");
    details.className = "module";
    details.dataset.moduleId = module.id;

    if (openedModules.has(module.id) || search) {
      details.open = true;
    }

    const summary = document.createElement("summary");

    const number = document.createElement("span");
    number.className = "module-number";
    number.textContent = module.id;

    const title = document.createElement("span");
    title.className = "module-title";
    title.textContent = module.title;

    const meta = document.createElement("span");
    meta.className = "module-meta";
    meta.textContent = `${completed}/${total}`;

    const progressBar = document.createElement("div");
    progressBar.className = "module-progress";

    const progressFill = document.createElement("div");
    progressFill.style.width = `${percentage}%`;

    progressBar.appendChild(progressFill);

    summary.append(number, title, meta, progressBar);
    details.appendChild(summary);

    const topicContainer = document.createElement("div");
    topicContainer.className = "topics-list";

    matchingTopics.forEach(item => {
      const label = document.createElement("label");
      label.className = "topic";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isTopicDone(module.id, item.index);

      const topicText = document.createElement("span");
      topicText.textContent = item.topic;

      if (checkbox.checked) {
        label.classList.add("done");
      }

      checkbox.addEventListener("change", () => {
        toggleTopic(module.id, item.index, checkbox.checked);
      });

      label.append(checkbox, topicText);
      topicContainer.appendChild(label);
    });

    details.appendChild(topicContainer);
    modulesList.appendChild(details);
  });

  if (modulesList.children.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "Nenhum conteúdo encontrado.";

    modulesList.appendChild(empty);
  }
}

// ---------- PESQUISA E FILTROS ----------

searchInput.addEventListener("input", renderModules);
filterSelect.addEventListener("change", renderModules);

// ---------- ANOTAÇÕES ----------

notesArea.value = localStorage.getItem(STORAGE_NOTES) || "";

notesArea.addEventListener("input", () => {
  localStorage.setItem(STORAGE_NOTES, notesArea.value);

  saveStatus.textContent = "Anotações salvas";
});

clearNotes.addEventListener("click", () => {
  const confirmed = confirm(
    "Deseja realmente apagar todas as suas anotações?"
  );

  if (!confirmed) return;

  notesArea.value = "";

  localStorage.removeItem(STORAGE_NOTES);

  saveStatus.textContent = "Anotações apagadas";
});

// ---------- EXPORTAR BACKUP ----------

exportBtn.addEventListener("click", () => {
  const backup = {
    project: "Cybersecurity Red Team Study Tracker",
    exportDate: new Date().toISOString(),
    progress,
    notes: notesArea.value
  };

  const content = JSON.stringify(backup, null, 2);

  const blob = new Blob([content], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "redteam-backup.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

// ---------- INICIALIZAÇÃO ----------

renderModules();
updateDashboard();
    
