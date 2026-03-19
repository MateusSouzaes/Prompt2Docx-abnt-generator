// Este arquivo simula respostas de API enquanto o back-end não existe
// Simula delay de rede real para melhor UX
// Todos os usuários podem fazer login com qualquer email/senha

/**
 * Simula uma chamada de login ao backend
 * @param {string} email - Email do usuário
 * @param {string} password - Senha (qualquer valor funciona em mock)
 * @returns {Promise<Object>} - Retorna token e dados do usuário após delay
 */
export const loginMock = async (email, password) => {
  // Simula delay de 1.5 segundos (latência de rede real)
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Validação simples (em mock, qualquer coisa funciona)
  if (!email || !password) {
    throw new Error('Email e senha são obrigatórios')
  }

  // Resposta simulada do backend
  // Em produção, viria de uma API real
  return {
    token: `jwt_token_${Date.now()}`, // Token simulado com timestamp
    user: {
      id: '123',
      name: email.split('@')[0], // Usar parte do email como nome
      email: email,
      createdAt: new Date().toISOString()
    }
  }
}

/**
 * Simula logout (limpeza de sessão)
 * @returns {Promise<void>}
 */
export const logoutMock = async () => {
  // Simula processamento no backend
  await new Promise(resolve => setTimeout(resolve, 500))
  // Em produção, invalidaria a sessão no servidor
}

/**
 * Simula validação de token ainda válido
 * @param {string} token - Token a validar
 * @returns {Promise<boolean>} - True se token válido
 */
export const validateTokenMock = async (token) => {
  await new Promise(resolve => setTimeout(resolve, 300))
  
  // Para mock, qualquer token com "jwt_token" é válido
  return token && token.startsWith('jwt_token_')
}

/**
 * Simula busca de documentos do usuário
 * @returns {Promise<Array>} - Array com documentos do usuário
 */
export const fetchDocumentsMock = async () => {
  // Simula delay de 1 segundo (busca no backend)
  await new Promise(resolve => setTimeout(resolve, 1000))

  // Retorna lista simulada de documentos
  return [
    {
      id: '1',
      name: 'TCC - Arquitetura de Software',
      type: 'TCC',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 dias atrás
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      size: '2.4 MB',
      status: 'rascunho'
    },
    {
      id: '2',
      name: 'Artigo Científico - Machine Learning',
      type: 'Artigo Científico',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      size: '1.8 MB',
      status: 'finalizado'
    },
    {
      id: '3',
      name: 'Monografia - Educação Digital',
      type: 'Monografia',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      size: '3.2 MB',
      status: 'finalizado'
    },
    {
      id: '4',
      name: 'Projeto de Pesquisa - IA Generativa',
      type: 'Projeto de Pesquisa',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      size: '1.1 MB',
      status: 'rascunho'
    },
    {
      id: '5',
      name: 'Relatório de Estágio - Empresa XYZ',
      type: 'Relatório de Estágio',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      size: '2.7 MB',
      status: 'finalizado'
    }
  ]
}

/**
 * Simula deleção de um documento
 * @param {string} documentId - ID do documento
 * @returns {Promise<boolean>} - True se deletado com sucesso
 */
export const deleteDocumentMock = async (documentId) => {
  await new Promise(resolve => setTimeout(resolve, 800))
  return true
}

/**
 * Simula criação de novo documento
 * @param {string} name - Nome do documento
 * @returns {Promise<Object>} - Documento criado
 */
export const createDocumentMock = async (name) => {
  await new Promise(resolve => setTimeout(resolve, 500))
  return {
    id: `doc_${Date.now()}`,
    name: name,
    type: 'Novo Documento',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    size: '0 KB',
    status: 'rascunho'
  }
}

/**
 * Simula geração de prompt mestre para um tipo de documento
 * @param {string} documentType - Tipo do documento (TCC, Monografia, etc)
 * @returns {Promise<string>} - Prompt gerado otimizado
 */
export const generatePromptMock = async (documentType) => {
  // Simula delay de 1.2 segundos (processamento de IA)
  await new Promise(resolve => setTimeout(resolve, 1200))

  // Prompts customizados por tipo
  const prompts = {
    tcc: `Você é um especialista em formatação ABNT. Gere um Trabalho de Conclusão de Curso (TCC) com as seguintes características:

- Título: [Insira o tema do seu TCC]
- Estrutura ABNT completa (Capa, Folha de Rosto, Dedicatória, Agradecimentos, Resumo, Abstract, Sumário)
- Introdução com contextualização clara
- Desenvolvimento com mínimo 3 capítulos temáticos
- Conclusão e recomendações
- Referências bibliográficas em formato ABNT
- Formatação: Fonte Times New Roman ou Arial, tamanho 12, espaçamento 1.5
- Margens: 3cm esquerda, 2cm demais lados
- Citações indiretas e diretas conforme normas ABNT

Gere um conteúdo acadêmico coerente e bem estruturado.`,

    monografia: `Você é um especialista em formatação ABNT. Gere uma Monografia para pós-graduação com:

- Título adequado ao tema de especialização
- Estrutura completa de monografia acadêmica ABNT
- Sumário detalhado
- Introdução com problematização
- Capítulos de desenvolvimento (mín. 4)
- Considerações finais
- Referências em formato ABNT (mínimo 20)
- Formatação padrão ABNT (Times New Roman 12, espaçamento 1.5, margens 3cm esquerda)
- Inclua notas de rodapé quando necessário
- Numeração de páginas no canto superior direito

Conteúdo deve refletir pesquisa aprofundada.`,

    artigo: `Você é um especialista em artigos científicos ABNT. Gere um artigo científico com:

- Título conciso e informativo
- Autores e filiações institucionais
- Resumo em português (150-250 palavras)
- Abstract em inglês (tradução do resumo)
- Palavras-chave em português e inglês (4-6 palavras)
- Introdução com estado da arte
- Metodologia clara e reproduzível
- Resultados bem documentados
- Discussão crítica dos resultados
- Conclusões e perspectivas futuras
- Referências completas em formato ABNT
- Formato: 2-3 colunas, fonte 10pt, espaçamento simples

Ideal para publicação em periódicos.`,

    dissertacao: `Você é especialista em dissertações de mestrado ABNT. Gere uma dissertação com:

- Tema de pesquisa inovador
- Estrutura completa: Pré-textuais, textuais, pós-textuais
- Introdução com delimitação clara do problema
- Revisão de literatura sistematizada (mín. 2 capítulos)
- Metodologia detalhada
- Resultados e análises profundas
- Discussão com comparação com literatura
- Conclusões e sugestões de trabalhos futuros
- Mínimo 50 referências em ABNT
- Formatação: Times New Roman 12pt, espaçamento 1.5
- Margens: 3cm esquerda, 2cm demais lados

Conteúdo acadêmico de alto nível.`,

    tese: `Você é especialista em teses de doutorado ABNT. Gere uma tese com:

- Tema de pesquisa original e contribuição à área
- Estrutura formal completa de tese doutoral
- Introdução com fundamentação teórica robusta
- Revisão crítica de literatura (3+ capítulos)
- Metodologia rigorosa e inovadora
- Apresentação detalhada de resultados
- Discussão aprofundada com análise crítica
- Conclusões e impacto para a área
- Sugestões para pesquisas futuras
- Mínimo 100 referências em ABNT
- Pode incluir apêndices e anexos
- Formatação: Times New Roman 12pt, espaçamento 1.5

Nível de pesquisa de excelência acadêmica.`,

    projeto: `Você é especialista em projetos de pesquisa. Gere um projeto com:

- Título e identificação do pesquisador/grupo
- Resumo executivo (máx. 250 palavras)
- Justificativa e problema de pesquisa
- Objetivos geral e específicos bem definidos
- Revisão de literatura atualizada
- Metodologia detalhada
- Cronograma de execução
- Orçamento estimado
- Referências em ABNT
- Formatação: Times New Roman 12pt, espaçamento 1.5
- Incluir indicadores de viabilidade
- Alinhado com agências de fomento (CNPq, Fapesp, etc)

Estruturado para submissão a editais de financiamento.`,

    relatorio: `Você é especialista em relatórios de estágio. Gere um relatório com:

- Folha de aprovação e dados do estagiário
- Resumo das atividades (200-300 palavras)
- Introdução sobre a instituição concedente
- Descrição detalhada das atividades realizadas
- Cronograma do período de estágio
- Análise crítica e reflexiva das experiências
- Contribuições e aprendizados adquiridos
- Recomendações e sugestões
- Referências em ABNT
- Anexos (comprovantes, documentos, etc)
- Formatação ABNT padrão
- Assinatura do orientador e supervisor

Formato adequado para conclusão de estágio supervisionado.`,

    corporativo: `Você é especialista em documentos corporativos ABNT. Gere um documento com:

- Identificação clara do documento (tipo, número, data)
- Objetivo e escopo bem definidos
- Estrutura hierárquica e lógica
- Descrição técnica detalhada
- Diagramas e tabelas quando aplicável
- Requisitos e especificações claras
- Responsabilidades e prazos
- Métricas de sucesso
- Referências normativas (ISO, brasileiras, etc)
- Assinaturas e aprovações
- Formatação corporativa ABNT
- Versioning e controle de mudanças

Pronto para uso em ambiente empresarial.`
  }

  return prompts[documentType] || prompts.tcc
}

/**
 * Simula processamento de Markdown e geração de documento Word ABNT
 * @param {string} markdown - Conteúdo em Markdown
 * @param {string} documentType - Tipo do documento
 * @returns {Promise<Object>} - Dados do documento processado
 */
export const generateDocumentMock = async (markdown, documentType) => {
  // Simula delay de 2.5 segundos (processamento ABNT complexo)
  await new Promise(resolve => setTimeout(resolve, 2500))

  // Validação
  if (!markdown || markdown.trim().length === 0) {
    throw new Error('Conteúdo vazio. Cole o Markdown antes de gerar.')
  }

  if (markdown.trim().length < 50) {
    console.warn('⚠️ Markdown muito curto (menos de 50 caracteres)')
  }

  // Simula processamento e contagem
  const wordCount = markdown.split(/\s+/).length
  const pageEstimate = Math.ceil(wordCount / 300) // Estima ~300 palavras por página

  console.log(`✅ Processando documento: ${documentType}`)
  console.log(`📊 Palavras: ${wordCount} | Páginas estimadas: ${pageEstimate}`)

  // Retorna metadados do documento processado
  return {
    id: `doc_${Date.now()}`,
    fileName: `Documento_ABNT_${Date.now()}.docx`,
    documentType: documentType,
    status: 'processing',
    wordCount: wordCount,
    pageCount: pageEstimate,
    fileSize: `${Math.ceil((wordCount * 0.005).toFixed(1))} KB`, // Estimativa de tamanho
    processedAt: new Date().toISOString(),
    formatting: {
      font: 'Times New Roman',
      fontSize: 12,
      spacing: '1.5',
      margins: {
        top: '2cm',
        bottom: '2cm',
        left: '3cm',
        right: '2cm'
      },
      pageNumbers: true,
      sections: 'ABNT completo'
    }
  }
}