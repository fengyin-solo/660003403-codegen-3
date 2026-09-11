export interface WordNode {
  id: string; word: string; language: string; meaning: string
  family: string; era?: string; x?: number; y?: number
}
export interface WordLink {
  source: string; target: string
  type: 'cognate' | 'derived' | 'borrowed' | 'reconstructed'
  description?: string
}
export interface CognateSet {
  root: string; meaning: string
  languages: Record<string, string>
  period: string; family: string
}
export interface LanguageFamily {
  id: string; name: string; color: string; languages: string[]; era: string
}

/** 发音演化的单个阶段（某语系下某时期的一个读音断面） */
export interface EvolutionStage {
  id: string
  /** 所属语系 id，对应 LanguageFamily.id */
  family: string
  /** 年代排序用：公元前为负、公元后为正 */
  year: number
  /** 展示用时期说明，如「原始印欧语 · 约公元前3500年」 */
  period: string
  /** 该阶段语言名 */
  language: string
  /** 该阶段词形（构拟形式带 * 号） */
  word: string
  /** 国际音标（可选，主要用于现代语言） */
  ipa?: string
  /** 该阶段释义 */
  meaning: string
  /** 音变 / 义变说明 */
  note?: string
  /** 是否为关键阶段：播放到此处自动暂停，便于回看 */
  key?: boolean
  /** 浏览器语音合成 BCP-47 语言码；构拟古语不填（无法发音） */
  speechLang?: string
  /** 联动力导向图：对应的语言名 */
  graphLang?: string
  /** 联动力导向图：对应的词形 */
  graphWord?: string
}

/** 一条同源词跨语系演化轨迹 */
export interface EvolutionTrack {
  id: string
  title: string
  /** 共同源头（构拟词根） */
  root: string
  rootMeaning: string
  stages: EvolutionStage[]
}
