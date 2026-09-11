import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { COGNATE_SETS, LANGUAGE_FAMILIES, buildGraph } from '../mock/data'
import { EVOLUTION_TRACKS } from '../mock/evolution'
export { LANGUAGE_FAMILIES, COGNATE_SETS, EVOLUTION_TRACKS }

export const useEtymologyStore = defineStore('etymology', () => {
  const graph = ref(buildGraph())
  const selectedNode = ref<any>(null)
  const searchQuery = ref('')
  const selectedFamily = ref('all')

  /** 发音演化剧场当前联动高亮的节点 id（null 表示无高亮） */
  const activeEvolutionNodeId = ref<string | null>(null)

  const filteredCognates = computed(() =>
    COGNATE_SETS.filter(cs => {
      const q = searchQuery.value.toLowerCase()
      const matchSearch = !q || cs.root.toLowerCase().includes(q) || cs.meaning.includes(q) || Object.values(cs.languages).some((w: string) => w.toLowerCase().includes(q))
      const matchFamily = selectedFamily.value === 'all' || cs.family === selectedFamily.value
      return matchSearch && matchFamily
    })
  )

  /** 依据语言 + 词形在力导向图中定位节点（构拟词根等无对应节点时返回 null） */
  function setActiveEvolutionNode(graphLang?: string, graphWord?: string) {
    if (!graphLang || !graphWord) {
      activeEvolutionNodeId.value = null
      return
    }
    const hit = graph.value.nodes.find((n: any) => n.language === graphLang && n.word === graphWord)
    activeEvolutionNodeId.value = hit ? hit.id : null
  }

  function clearActiveEvolutionNode() {
    activeEvolutionNodeId.value = null
  }

  return {
    graph,
    selectedNode,
    searchQuery,
    selectedFamily,
    filteredCognates,
    activeEvolutionNodeId,
    setActiveEvolutionNode,
    clearActiveEvolutionNode,
  }
})
