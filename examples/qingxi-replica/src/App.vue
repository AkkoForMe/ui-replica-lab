<script setup>
import { computed, reactive, ref, watch } from "vue";
import { canvas, defaultElements, fontOptions, stages } from "./data/elements";

const clone = (value) => JSON.parse(JSON.stringify(value));

const elements = reactive(clone(defaultElements));
const selectedId = ref("heroCardArt");
const currentStage = ref(6);
const originalOpacity = ref(55);
const replicaOpacity = ref(100);
const scale = ref(45);
const showGuides = ref(true);
const copyStatus = ref("");

const visibleElements = computed(() =>
  elements.filter((element) => element.stage <= currentStage.value),
);

const selectedElement = computed(() =>
  visibleElements.value.find((element) => element.id === selectedId.value),
);

const currentStageInfo = computed(() =>
  stages.find((stage) => stage.id === currentStage.value),
);

const exportedJson = computed(() => JSON.stringify(visibleElements.value, null, 2));

const isTextElement = (element) => element?.kind === "text";

const elementClasses = (element) => [
  "editable-element",
  `element-${element.kind}`,
  `id-${element.id}`,
  element.tone ? `tone-${element.tone}` : "",
  element.active ? "is-active" : "",
  showGuides.value && element.id === selectedId.value ? "selected" : "",
];

const elementStyle = (element) => {
  const style = {
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.w}px`,
    height: `${element.h}px`,
    opacity: element.opacity / 100,
  };

  if (element.radius !== undefined) {
    style.borderRadius = `${element.radius}px`;
  }

  if (isTextElement(element)) {
    style.fontFamily = element.fontFamily;
    style.fontSize = `${element.fontSize}px`;
    style.fontWeight = element.fontWeight;
    style.letterSpacing = `${element.letterSpacing}px`;
    style.lineHeight = element.lineHeight;
    style.color = element.color;
    style.transform = `scaleX(${element.scaleX / 100})`;
    style.transformOrigin = "left center";
  }

  return style;
};

const resetSelected = () => {
  const index = elements.findIndex((element) => element.id === selectedId.value);
  if (index < 0) {
    return;
  }

  const preset = defaultElements.find((element) => element.id === selectedId.value);
  if (preset) {
    elements.splice(index, 1, clone(preset));
  }
};

const resetAll = () => {
  elements.splice(0, elements.length, ...clone(defaultElements));
};

const copyExportedJson = async () => {
  copyStatus.value = "";

  try {
    await navigator.clipboard.writeText(exportedJson.value);
    copyStatus.value = "已复制";
  } catch {
    copyStatus.value = "请手动复制";
  }
};

watch(
  visibleElements,
  (items) => {
    if (items.length && !items.some((element) => element.id === selectedId.value)) {
      selectedId.value = items[items.length - 1].id;
    }
  },
  { immediate: true },
);
</script>

<template>
  <div class="app-shell">
    <aside class="control-panel">
      <header class="panel-header">
        <h1>晴栖复刻实验台</h1>
        <p>公开 demo 工作台。原图固定为 <code>public/images/original.png</code>。</p>
      </header>

      <section class="panel-section">
        <h2>复刻阶段</h2>
        <div class="stage-buttons">
          <button
            v-for="stage in stages"
            :key="stage.id"
            type="button"
            :class="{ active: currentStage === stage.id }"
            @click="currentStage = stage.id"
          >
            {{ stage.label }}
          </button>
        </div>
        <p class="stage-note">{{ currentStageInfo?.note }}</p>
      </section>

      <section class="panel-section">
        <h2>对比</h2>
        <label class="field">
          <span>原图透明度 <b>{{ originalOpacity }}%</b></span>
          <input v-model.number="originalOpacity" type="range" min="0" max="100">
        </label>
        <label class="field">
          <span>复刻透明度 <b>{{ replicaOpacity }}%</b></span>
          <input v-model.number="replicaOpacity" type="range" min="0" max="100">
        </label>
        <label class="field">
          <span>缩放 <b>{{ scale }}%</b></span>
          <input v-model.number="scale" type="range" min="25" max="80">
        </label>
        <label class="toggle-row">
          <input v-model="showGuides" type="checkbox">
          <span>显示选中边框</span>
        </label>
      </section>

      <section class="panel-section">
        <h2>图层</h2>
        <select v-model="selectedId" class="layer-select">
          <option
            v-for="element in visibleElements"
            :key="element.id"
            :value="element.id"
          >
            {{ element.stage.toString().padStart(2, "0") }} · {{ element.name }}
          </option>
        </select>
      </section>

      <section v-if="selectedElement" class="panel-section">
        <div class="section-title-row">
          <h2>{{ selectedElement.name }}</h2>
          <button type="button" @click="resetSelected">重置此项</button>
        </div>

        <div class="field-grid">
          <label class="field compact">
            <span>X</span>
            <input v-model.number="selectedElement.x" type="number">
          </label>
          <label class="field compact">
            <span>Y</span>
            <input v-model.number="selectedElement.y" type="number">
          </label>
          <label class="field compact">
            <span>宽</span>
            <input v-model.number="selectedElement.w" type="number">
          </label>
          <label class="field compact">
            <span>高</span>
            <input v-model.number="selectedElement.h" type="number">
          </label>
        </div>

        <label class="field">
          <span>透明度 <b>{{ selectedElement.opacity }}%</b></span>
          <input v-model.number="selectedElement.opacity" type="range" min="0" max="100">
        </label>

        <label v-if="selectedElement.radius !== undefined" class="field">
          <span>圆角 <b>{{ selectedElement.radius }}px</b></span>
          <input v-model.number="selectedElement.radius" type="range" min="0" max="80">
        </label>

        <template v-if="isTextElement(selectedElement)">
          <label class="field">
            <span>文字内容</span>
            <textarea v-model="selectedElement.text" rows="3"></textarea>
          </label>

          <label class="field">
            <span>字体</span>
            <select v-model="selectedElement.fontFamily">
              <option
                v-for="font in fontOptions"
                :key="font.label"
                :value="font.value"
              >
                {{ font.label }}
              </option>
            </select>
          </label>

          <label class="field">
            <span>字号 <b>{{ selectedElement.fontSize }}px</b></span>
            <input v-model.number="selectedElement.fontSize" type="range" min="12" max="72">
          </label>

          <label class="field">
            <span>字重 <b>{{ selectedElement.fontWeight }}</b></span>
            <input v-model.number="selectedElement.fontWeight" type="range" min="100" max="900" step="50">
          </label>

          <label class="field">
            <span>字距 <b>{{ selectedElement.letterSpacing }}px</b></span>
            <input v-model.number="selectedElement.letterSpacing" type="range" min="-2" max="32" step="0.25">
          </label>

          <label class="field">
            <span>行距 <b>{{ selectedElement.lineHeight }}</b></span>
            <input v-model.number="selectedElement.lineHeight" type="range" min="0.9" max="2" step="0.02">
          </label>

          <label class="field">
            <span>横向宽松度 <b>{{ selectedElement.scaleX }}%</b></span>
            <input v-model.number="selectedElement.scaleX" type="range" min="85" max="120" step="0.5">
          </label>

          <label class="field">
            <span>颜色</span>
            <input v-model="selectedElement.color" type="text">
          </label>
        </template>
      </section>

      <section class="panel-section">
        <div class="section-title-row">
          <h2>导出 JSON</h2>
          <div class="button-row">
            <button type="button" @click="copyExportedJson">复制 JSON</button>
            <button type="button" @click="resetAll">全部重置</button>
          </div>
        </div>
        <p class="stage-note">调好以后，把这段 JSON 发给 AI，用来固化图层默认值。</p>
        <p v-if="copyStatus" class="copy-status">{{ copyStatus }}</p>
        <textarea class="json-output" :value="exportedJson" readonly rows="9"></textarea>
      </section>
    </aside>

    <main class="workspace">
      <div
        class="stage-shell"
        :style="{
          width: `${canvas.w * (scale / 100)}px`,
          height: `${canvas.h * (scale / 100)}px`,
        }"
      >
        <div
          class="comparison-stage"
          :style="{
            '--canvas-width': `${canvas.w}px`,
            '--canvas-height': `${canvas.h}px`,
            transform: `scale(${scale / 100})`,
          }"
        >
          <div
            class="original-layer"
            :style="{ opacity: originalOpacity / 100 }"
          ></div>

          <section
            class="replica-layer"
            :style="{ opacity: replicaOpacity / 100 }"
            aria-label="复刻画布"
          >
            <div class="status-bar" aria-hidden="true">
              <div class="status-time">9:41</div>
              <div class="status-icons">
                <div class="signal"><span></span><span></span><span></span><span></span></div>
                <div class="wifi"><span></span></div>
                <div class="battery"></div>
              </div>
            </div>

            <button
              v-for="element in visibleElements"
              :key="element.id"
              type="button"
              :class="elementClasses(element)"
              :style="elementStyle(element)"
              @click.stop="selectedId = element.id"
            >
              <template v-if="element.kind === 'text'">
                {{ element.text }}
                <span v-if="element.id === 'brandTitle'" class="title-leaf" aria-hidden="true"></span>
                <span v-if="element.id === 'heroTitle'" class="tiny-sprig" aria-hidden="true">
                  <span></span><span></span><span></span>
                </span>
              </template>

              <template v-else-if="element.kind === 'image'">
                <img :src="element.src" :alt="element.name" draggable="false">
              </template>

              <template v-else-if="element.kind === 'iconButton'">
                <svg v-if="element.icon === 'search'" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <circle cx="21" cy="21" r="13" stroke="currentColor" stroke-width="3.2"></circle>
                  <path d="M31 31 40 40" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"></path>
                </svg>
                <svg v-else viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect x="11" y="13" width="26" height="27" rx="4" stroke="currentColor" stroke-width="3"></rect>
                  <path d="M17 8v9M31 8v9M12 22h24" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
                  <path d="M18 28h3M27 28h3M18 34h3M27 34h3" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
                </svg>
              </template>

              <template v-else-if="element.kind === 'heroCharacter'">
                <span class="buddy">
                  <span class="buddy-sprout"></span>
                  <span class="buddy-eye eye-left"></span>
                  <span class="buddy-eye eye-right"></span>
                  <span class="buddy-smile"></span>
                  <span class="buddy-blush blush-left"></span>
                  <span class="buddy-blush blush-right"></span>
                  <span class="buddy-arm arm-left"></span>
                  <span class="buddy-arm arm-right"></span>
                  <span class="buddy-heart"></span>
                </span>
              </template>

              <template v-else-if="element.kind === 'plant'">
                <span class="plant-stem"></span>
                <span class="plant-leaf leaf-a"></span>
                <span class="plant-leaf leaf-b"></span>
                <span class="plant-leaf leaf-c"></span>
                <span class="plant-pot"></span>
              </template>

              <template v-else-if="element.kind === 'cup'">
                <span class="cup-body"></span>
                <span class="cup-handle"></span>
                <span class="cup-tea"></span>
              </template>

              <template v-else-if="element.kind === 'moodOption'">
                <img
                  v-if="element.src"
                  class="mood-art"
                  :src="element.src"
                  :alt="element.text"
                  draggable="false"
                >
                <span v-else class="mood-orb">
                  <span class="mood-face">
                    <span class="mood-eyes"></span>
                    <span class="mood-mouth"></span>
                  </span>
                </span>
                <span class="mood-label">{{ element.text }}</span>
              </template>

              <template v-else-if="element.kind === 'featureArt'">
                <span v-if="element.tone === 'journal'" class="journal-art">
                  <span class="book"></span>
                  <span class="pen"></span>
                  <span class="leaflet"></span>
                </span>
                <span v-else-if="element.tone === 'sleep'" class="sleep-art">
                  <span class="moon"></span>
                  <span class="cloud"></span>
                  <span class="star star-one"></span>
                  <span class="star star-two"></span>
                </span>
                <span v-else class="quote-art">
                  <span class="vase"></span>
                  <span class="flower flower-one"></span>
                  <span class="flower flower-two"></span>
                  <span class="quote-card-small"></span>
                </span>
              </template>

              <template v-else-if="element.kind === 'navItem'">
                <svg v-if="element.icon === 'home'" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M9 23.5 24 10l15 13.5" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M14 22v17h20V22" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
                <svg v-else-if="element.icon === 'heart'" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M24 39S9 30 9 18.5C9 12.8 13.1 9 18.2 9c2.8 0 4.9 1.2 5.8 3 .9-1.8 3-3 5.8-3C34.9 9 39 12.8 39 18.5 39 30 24 39 24 39Z" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"></path>
                </svg>
                <svg v-else-if="element.icon === 'chat'" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M12 15c0-4 3-7 7-7h10c4 0 7 3 7 7v8c0 4-3 7-7 7h-7l-8 8v-9c-1.3-1.2-2-3-2-5v-9Z" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"></path>
                  <path d="M20 20h8" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"></path>
                </svg>
                <svg v-else viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <circle cx="24" cy="16" r="7" stroke="currentColor" stroke-width="3.2"></circle>
                  <path d="M10 40c2-8 7-12 14-12s12 4 14 12" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"></path>
                </svg>
                <span>{{ element.text }}</span>
              </template>

              <template v-else-if="element.kind === 'centerAction'">
                <span class="center-leaf">
                  <span class="leaf-main"></span>
                  <span class="leaf-side"></span>
                  <span class="leaf-stem"></span>
                </span>
              </template>
            </button>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>
