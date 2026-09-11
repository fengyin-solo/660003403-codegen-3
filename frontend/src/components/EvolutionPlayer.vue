<template>
  <section class="bg-slate-800 rounded-lg p-4 border border-slate-700">
    <!-- 标题与轨迹选择 -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div class="flex items-center gap-3 flex-wrap">
        <h3 class="text-sm font-bold text-slate-200">🎬 发音演化剧场</h3>
        <select
          v-model.number="trackIndex"
          class="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option v-for="(t, i) in EVOLUTION_TRACKS" :key="t.id" :value="i">{{ t.title }}</option>
        </select>
        <span class="text-xs text-slate-500">
          共同源头 <span class="font-mono text-amber-300">{{ track.root }}</span>（{{ track.rootMeaning }}）
        </span>
      </div>
      <div class="flex items-center gap-3 text-xs text-slate-400">
        <label class="flex items-center gap-1 cursor-pointer select-none">
          <input type="checkbox" v-model="speakEnabled" class="accent-cyan-500" />
          自动朗读现代读音
        </label>
        <select
          v-model.number="speed"
          class="bg-slate-900 border border-slate-600 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
        >
          <option :value="0.5">0.5×</option>
          <option :value="1">1×</option>
          <option :value="1.5">1.5×</option>
          <option :value="2">2×</option>
        </select>
      </div>
    </div>

    <!-- 当前阶段卡片 -->
    <div
      v-if="stage"
      class="relative overflow-hidden rounded-lg bg-slate-900 border border-slate-700"
      :style="{ borderLeftColor: accent, borderLeftWidth: '4px' }"
    >
      <Transition name="stage-fade" mode="out-in">
        <div :key="stage.id" class="p-4">
          <!-- 标签行 -->
          <div class="flex flex-wrap items-center gap-2 text-[11px] mb-3">
            <span
              class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold"
              :style="{ color: accent, backgroundColor: accent + '22' }"
            >
              <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: accent }"></span>
              {{ familyName(stage.family) }}
            </span>
            <span class="text-slate-500">{{ stage.period }}</span>
            <span class="rounded bg-slate-800 px-2 py-0.5 text-slate-300">{{ stage.language }}</span>
            <span v-if="stage.key" class="rounded bg-amber-400/20 px-2 py-0.5 text-amber-300">★ 关键阶段</span>
          </div>

          <div class="flex flex-wrap items-end gap-x-4 gap-y-2">
            <!-- 词形 -->
            <div class="flex items-center gap-3">
              <div class="text-3xl font-bold font-mono tracking-wide" :style="{ color: accent }">{{ stage.word }}</div>
              <div v-if="stage.ipa" class="text-sm text-slate-400 font-mono">{{ stage.ipa }}</div>
              <button
                type="button"
                :disabled="!stage.speechLang"
                :title="stage.speechLang ? '朗读该词' : '构拟/古代形式，无法发音'"
                class="w-8 h-8 rounded-full border border-slate-600 text-sm leading-none enabled:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
                @click="pronounce"
              >🔊</button>
            </div>
            <!-- 释义 -->
            <div class="text-base text-slate-100">
              释义：<span class="font-bold">{{ stage.meaning }}</span>
            </div>
          </div>

          <!-- 音变说明 -->
          <p v-if="stage.note" class="mt-3 text-xs leading-relaxed text-slate-400">{{ stage.note }}</p>

          <!-- 承继关系 -->
          <div v-if="prevStage" class="mt-3 text-[11px] text-slate-500">
            上一阶段 · {{ familyName(prevStage.family) }} {{ prevStage.language }}
            <span class="font-mono text-slate-400">{{ prevStage.word }}</span>
            <template v-if="meaningChanged">
              ，释义由「<span class="text-slate-300">{{ prevStage.meaning }}</span>」变为「<span class="text-slate-300">{{ stage.meaning }}</span>」
            </template>
          </div>

          <!-- 关键阶段暂停提示 -->
          <div
            v-if="stage.key && !isPlaying"
            class="mt-3 rounded border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-[11px] text-amber-200"
          >
            ⏸ 已停在关键阶段：可用 ◀ ▶（或 ←/→ 键）回看前后读音断面，按 ▶ 继续播放
          </div>
        </div>
      </Transition>
    </div>

    <!-- 进度条（可点击跳转） -->
    <div class="mt-3">
      <div
        class="h-2 rounded-full bg-slate-700 cursor-pointer group"
        title="点击跳转到任意阶段"
        @click="onProgressClick"
      >
        <div
          class="h-full rounded-full transition-all duration-300"
          :style="{ width: progress + '%', backgroundColor: accent }"
        ></div>
      </div>

      <!-- 播放控制 -->
      <div class="flex items-center justify-between mt-2">
        <div class="flex items-center gap-2">
          <button type="button" title="回到开头" class="w-8 h-8 rounded bg-slate-700 hover:bg-slate-600 text-xs" @click="restart">↺</button>
          <button type="button" title="上一阶段（暂停）" class="w-8 h-8 rounded bg-slate-700 hover:bg-slate-600 text-xs" @click="prev">◀</button>
          <button
            type="button"
            :title="isPlaying ? '暂停' : '播放'"
            class="w-10 h-8 rounded text-sm font-bold text-slate-900"
            :style="{ backgroundColor: accent }"
            @click="togglePlay"
          >{{ isPlaying ? '⏸' : (atEnd ? '↻' : '▶') }}</button>
          <button type="button" title="下一阶段（暂停）" class="w-8 h-8 rounded bg-slate-700 hover:bg-slate-600 text-xs" @click="next">▶</button>
        </div>
        <div class="text-[11px] text-slate-500">
          阶段 {{ stageIndex + 1 }} / {{ total }} · {{ yearLabel(stage?.year ?? 0) }}
        </div>
      </div>
    </div>

    <!-- 时间轴：按语系分组 -->
    <div ref="railRef" class="mt-4 flex items-start overflow-x-auto pb-1">
      <template v-for="(group, gi) in familyGroups" :key="group.family">
        <div v-if="gi > 0" class="mx-3 w-px self-stretch bg-slate-600"></div>
        <div class="flex flex-col shrink-0">
          <div class="text-[10px] font-bold mb-1.5 whitespace-nowrap" :style="{ color: familyColor(group.family) }">
            {{ familyName(group.family) }}
          </div>
          <div class="flex items-center pt-2.5">
            <template v-for="(item, idx) in group.items" :key="item.stage.id">
              <button
                type="button"
                :data-active="positionOf(item.stage.id) === stageIndex"
                class="relative w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200"
                :class="positionOf(item.stage.id) === stageIndex ? 'scale-125' : 'hover:scale-110'"
                :style="dotStyle(item.stage.id)"
                :title="`${item.stage.language} · ${item.stage.word}\n${item.stage.period}`"
                @click="seek(positionOf(item.stage.id))"
              >
                <span v-if="item.stage.key" class="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] text-amber-400 leading-none">★</span>
              </button>
              <div v-if="idx < group.items.length - 1" class="w-4 h-0.5 bg-slate-600 shrink-0"></div>
            </template>
          </div>
        </div>
      </template>
    </div>

    <p class="mt-2 text-[10px] text-slate-600">
      ★ 关键阶段播放到时自动暂停，方便回看 · 时间轴节点可点击跳转 · 快捷键：空格 播放/暂停，← → 逐阶段进退
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { EVOLUTION_TRACKS } from '../mock/evolution'
import { LANGUAGE_FAMILIES, useEtymologyStore } from '../store/etymology'
import type { EvolutionStage } from '../types'

const store = useEtymologyStore()

/** 语系展示顺序：印欧 → 汉藏 → 亚非 → 乌拉尔 */
const FAMILY_ORDER: Record<string, number> = { ie: 0, st: 1, aa: 2, ural: 3 }

const trackIndex = ref(0)
const stageIndex = ref(0)
const isPlaying = ref(false)
const speed = ref(1)
const speakEnabled = ref(false)
const railRef = ref<HTMLElement | null>(null)

let timer: number | null = null

interface OrderedItem { stage: EvolutionStage; order: number }

const track = computed(() => EVOLUTION_TRACKS[trackIndex.value])

/** 阶段按「语系顺序 → 年代」排列（同年代保持数据中的原始次序） */
const orderedStages = computed<OrderedItem[]>(() =>
  track.value.stages
    .map((stage, order) => ({ stage, order }))
    .sort((a, b) =>
      (FAMILY_ORDER[a.stage.family] ?? 99) - (FAMILY_ORDER[b.stage.family] ?? 99)
      || a.stage.year - b.stage.year
      || a.order - b.order
    )
)

const total = computed(() => orderedStages.value.length)
const stage = computed<EvolutionStage | undefined>(() => orderedStages.value[stageIndex.value]?.stage)
const prevStage = computed<EvolutionStage | null>(() =>
  stageIndex.value > 0 ? orderedStages.value[stageIndex.value - 1].stage : null
)
const meaningChanged = computed(() => !!prevStage.value && prevStage.value.meaning !== stage.value?.meaning)
const atEnd = computed(() => stageIndex.value >= total.value - 1)
const progress = computed(() => total.value <= 1 ? 0 : stageIndex.value / (total.value - 1) * 100)

const familyGroups = computed(() => {
  const groups: { family: string; items: OrderedItem[] }[] = []
  orderedStages.value.forEach(item => {
    let g = groups.find(x => x.family === item.stage.family)
    if (!g) {
      g = { family: item.stage.family, items: [] }
      groups.push(g)
    }
    g.items.push(item)
  })
  return groups
})

const accent = computed(() => familyColor(stage.value?.family ?? '') || '#94a3b8')

function familyMeta(fid: string) {
  return LANGUAGE_FAMILIES.find(f => f.id === fid)
}
function familyName(fid: string) {
  return familyMeta(fid)?.name ?? fid
}
function familyColor(fid: string) {
  return familyMeta(fid)?.color ?? '#94a3b8'
}
function yearLabel(year: number) {
  return year < 0 ? `公元前${-year}年` : `${year}年`
}
function positionOf(id: string) {
  return orderedStages.value.findIndex(item => item.stage.id === id)
}
function dotStyle(id: string) {
  const pos = positionOf(id)
  const color = familyColor(orderedStages.value[pos]?.stage.family ?? '')
  if (pos === stageIndex.value) return { borderColor: color, backgroundColor: color, boxShadow: `0 0 8px ${color}` }
  if (pos < stageIndex.value) return { borderColor: color, backgroundColor: '#1e293b' }
  return { borderColor: '#475569', backgroundColor: '#1e293b' }
}

/* ---------- 播放调度 ---------- */

function clearTimer() {
  if (timer !== null) {
    window.clearTimeout(timer)
    timer = null
  }
}

function scheduleNext() {
  clearTimer()
  if (!isPlaying.value) return
  const cur = stage.value
  if (!cur) return
  // 关键阶段停留更久
  const delay = (cur.key ? 5200 : 2600) / speed.value
  timer = window.setTimeout(() => {
    if (stageIndex.value < total.value - 1) {
      stageIndex.value += 1
    } else {
      isPlaying.value = false
    }
  }, delay)
}

watch([isPlaying, () => stageIndex.value, speed], scheduleNext)

/* ---------- 阶段进入副作用：自动暂停 / 图谱联动 / 朗读 / 滚动 ---------- */

function plainWord(word: string) {
  return word.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()
}

function speakStage(cur?: EvolutionStage) {
  if (!speakEnabled.value || !cur || !cur.speechLang || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(plainWord(cur.word))
  u.lang = cur.speechLang
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

function scrollRailIntoView() {
  const el = railRef.value?.querySelector('[data-active="true"]') as HTMLElement | null
  el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
}

function enterStage() {
  const cur = stage.value
  // 播放途中抵达关键阶段 → 自动暂停（手动点击关键节点不会触发）
  if (isPlaying.value && cur?.key) {
    isPlaying.value = false
    clearTimer()
  }
  store.setActiveEvolutionNode(cur?.graphLang, cur?.graphWord)
  speakStage(cur)
  nextTick(scrollRailIntoView)
}

watch(stageIndex, enterStage)

/* ---------- 控制操作 ---------- */

function togglePlay() {
  if (!isPlaying.value && atEnd.value) stageIndex.value = 0
  isPlaying.value = !isPlaying.value
}
function pauseAndSeek(pos: number) {
  isPlaying.value = false
  clearTimer()
  stopSpeaking()
  stageIndex.value = Math.max(0, Math.min(total.value - 1, pos))
}
function next() { if (!atEnd.value) pauseAndSeek(stageIndex.value + 1) }
function prev() { if (stageIndex.value > 0) pauseAndSeek(stageIndex.value - 1) }
function restart() { pauseAndSeek(0) }
function seek(pos: number) { pauseAndSeek(pos) }

function onProgressClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = rectOf(el)
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  seek(Math.round(ratio * (total.value - 1)))
}
function rectOf(el: HTMLElement) {
  return el.getBoundingClientRect()
}

function pronounce() {
  const cur = stage.value
  if (!cur?.speechLang || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(plainWord(cur.word))
  u.lang = cur.speechLang
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

/* ---------- 轨迹切换 ---------- */

watch(trackIndex, () => {
  isPlaying.value = false
  clearTimer()
  stopSpeaking()
  if (stageIndex.value === 0) {
    enterStage()
  } else {
    stageIndex.value = 0 // 触发 enterStage
  }
})

/* ---------- 键盘快捷键 ---------- */

function onKeydown(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  if (t && ['INPUT', 'SELECT', 'TEXTAREA'].includes(t.tagName)) return
  if (e.code === 'Space') {
    e.preventDefault()
    togglePlay()
  } else if (e.code === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.code === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  enterStage()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  clearTimer()
  stopSpeaking()
  store.clearActiveEvolutionNode()
})
</script>

<style scoped>
.stage-fade-enter-active,
.stage-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.stage-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.stage-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
