import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useWorkspaceStore = defineStore('workspace', () => {
  // Current folder path to support breadcrumbs later.
  const currentPath = ref('/')

  // Workspace entities are mocked for now (Mock First approach).
  const folders = ref([])
  const files = ref([])

  // Grid is the default visual mode, list can be toggled in the UI.
  const viewMode = ref('grid')

  function setCurrentPath(path) {
    currentPath.value = path
  }

  function setWorkspaceData(payload) {
    folders.value = payload.folders ?? []
    files.value = payload.files ?? []
  }

  function setViewMode(mode) {
    viewMode.value = mode
  }

  function resetWorkspace() {
    currentPath.value = '/'
    folders.value = []
    files.value = []
    viewMode.value = 'grid'
  }

  return {
    currentPath,
    folders,
    files,
    viewMode,
    setCurrentPath,
    setWorkspaceData,
    setViewMode,
    resetWorkspace
  }
})
