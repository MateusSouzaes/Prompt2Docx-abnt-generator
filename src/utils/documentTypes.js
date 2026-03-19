// Constantes e metadados de tipos de documentos suportados

export const DOCUMENT_TYPES = [
  {
    id: 'tcc',
    name: 'TCC',
    label: 'Trabalho de Conclusão de Curso',
    description: 'Trabalho acadêmico de conclusão de curso de graduação',
    icon: '📚',
    template: 'tcc'
  },
  {
    id: 'monografia',
    name: 'Monografia',
    label: 'Monografia',
    description: 'Trabalho acadêmico de especialização e pós-graduação',
    icon: '📖',
    template: 'monografia'
  },
  {
    id: 'artigo',
    name: 'Artigo Científico',
    label: 'Artigo Científico',
    description: 'Artigo para publicação em periódicos e conferências',
    icon: '🔬',
    template: 'artigo'
  },
  {
    id: 'dissertacao',
    name: 'Dissertação de Mestrado',
    label: 'Dissertação de Mestrado',
    description: 'Trabalho de conclusão de mestrado acadêmico',
    icon: '🎓',
    template: 'dissertacao'
  },
  {
    id: 'tese',
    name: 'Tese de Doutorado',
    label: 'Tese de Doutorado',
    description: 'Trabalho de conclusão de doutorado acadêmico',
    icon: '🏆',
    template: 'tese'
  },
  {
    id: 'projeto',
    name: 'Projeto de Pesquisa',
    label: 'Projeto de Pesquisa',
    description: 'Proposta de projeto de pesquisa e desenvolvimento',
    icon: '🔭',
    template: 'projeto'
  },
  {
    id: 'relatorio',
    name: 'Relatório de Estágio',
    label: 'Relatório de Estágio',
    description: 'Relatório técnico de atividades de estágio profissional',
    icon: '📋',
    template: 'relatorio'
  },
  {
    id: 'corporativo',
    name: 'Documento Corporativo',
    label: 'Documento Corporativo',
    description: 'Documentos de requisitos, especificações e análises',
    icon: '🏢',
    template: 'corporativo'
  }
]

/**
 * Retorna tipo de documento por ID
 */
export const getDocumentTypeById = (id) => {
  return DOCUMENT_TYPES.find(doc => doc.id === id)
}

/**
 * Retorna todos os tipos de documentos
 */
export const getAllDocumentTypes = () => {
  return DOCUMENT_TYPES
}

/**
 * Valida se um tipo de documento é válido
 */
export const isValidDocumentType = (id) => {
  return DOCUMENT_TYPES.some(doc => doc.id === id)
}
