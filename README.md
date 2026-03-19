# Prompt2Docx ABNT Generator 📄✨

Uma "Ponte de Formatação Inteligente" que transforma textos gerados por Inteligência Artificial (Markdown) em documentos Word (`.docx`) perfeitamente formatados nas rigorosas normas da ABNT.

## 🎯 Visão Geral do Produto

O **Prompt2Docx-abnt-generator** resolve a dor clássica da formatação acadêmica e corporativa utilizando uma abordagem inovadora: **Bring Your Own LLM (Traga sua própria IA)**. 

Em vez de embutir uma IA cara e engessada no sistema, nós atuamos como um orquestrador leve. O sistema ajuda o usuário a extrair o melhor texto da sua IA favorita (ChatGPT, Gemini, Claude, etc) e resolve o problema mecânico de transformar esse texto puro em um documento final pronto para entrega.

## 🔄 O Fluxo do Usuário (Como Funciona)

O foco principal é garantir **Carga Cognitiva Zero**. O fluxo é linear e intuitivo:

1. **Seleção:**:O usuário faz login e escolhe o tipo de documento desejado. O sistema oferece suporte nativo aos formatos mais demandados nas normas da ABNT, incluindo: TCC (Trabalho de Conclusão de Curso), Monografia, Artigo Científico, Dissertação de Mestrado, Tese de Doutorado, Projeto de Pesquisa, Relatório de Estágio e documentos corporativos corporativos como Documento de Requisitos de Software (DRS).
2. **Geração do Prompt:** O sistema monta um prompt mestre otimizado e exibe um botão de "Copiar".
3. **Ação Externa (LLM):** O usuário cola o prompt no ChatGPT/Gemini/Claude e aguarda a resposta.
4. **Retorno e Inserção:** O usuário volta à nossa plataforma e cola o código **Markdown** gerado pela IA.
5. **A Mágica:** O usuário clica em "Gerar Word". O sistema envia o Markdown para o nosso back-end, que utiliza o **Pandoc** aliado a um template `.docx` pré-configurado com as normas da ABNT.
6. **Entrega:** Um arquivo `.docx` 100% nativo, com fórmulas matemáticas perfeitas e estilos aplicados, é baixado automaticamente.

## 🏗️ Arquitetura e Restrições

Este projeto foi arquitetado com as seguintes diretrizes fundamentais:

* **Frontend Ultra-Leve (SPA):** Construído com Vue 3 (Composition API), Vite e TailwindCSS v4. Foco absoluto em performance e UX limpa, remetendo a uma interface de "Workspace/Google Drive" simplificada para os arquivos do usuário.
* **Stateless para PII (LGPD Friendly):** O sistema não possui banco de dados relacional complexo para perfis de usuários. Não armazenamos dados sensíveis (PII).
* **Preparado para Machine Learning:** O único dado persistido na API é a dupla: `Prompt Gerado + Markdown Retornado`. Esse acervo será utilizado no futuro para realizar *fine-tuning* de modelos de Machine Learning próprios, focados em estrutura estrutural de documentos.
* **Desacoplamento Visual:** Nenhuma regra de margem ou fonte (ex: Arial 12, recuo de 3cm) existe no código. Toda a estilização ABNT é resolvida via *Reference DOCX Template* no back-end pelo Pandoc.

## 🛠️ Stack Tecnológico

* **Frontend:** Vue.js 3 (`<script setup>`), Vite, TailwindCSS v4.
* **Backend (Processamento):** Python/C# (Microserviço a ser acoplado).
* **Motor de Conversão:** Pandoc + Microsoft Word Template.