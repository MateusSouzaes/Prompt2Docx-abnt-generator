import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDocumentStore = defineStore('document', () => {
  // User selection that drives the wizard flow.
  const selectedType = ref(null)

  // Prompt generated from the selected document type.
  const generatedPrompt = ref('')

  // Markdown pasted by the user after running the prompt in an external LLM.
  const markdownInput = ref('')

  // Generation states used to control button/UI feedback.
  const generationStatus = ref('idle')

  function setSelectedType(type) {
    selectedType.value = type
  }

  function setGeneratedPrompt(prompt) {
    generatedPrompt.value = prompt
  }

  function setMarkdownInput(markdown) {
    markdownInput.value = markdown
  }

  function setGenerationStatus(status) {
    generationStatus.value = status
  }

  function resetDocumentFlow() {
    selectedType.value = null
    generatedPrompt.value = ''
    markdownInput.value = ''
    generationStatus.value = 'idle'
  }

  return {
    selectedType,
    generatedPrompt,
    markdownInput,
    generationStatus,
    setSelectedType,
    setGeneratedPrompt,
    setMarkdownInput,
    setGenerationStatus,
    resetDocumentFlow
  }
})
