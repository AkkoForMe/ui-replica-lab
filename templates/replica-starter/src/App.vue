<script setup>
import { computed, reactive, ref, watch } from "vue";
import { canvas, defaultElements, fontOptions, stages } from "./data/elements";

const clone = (value) => JSON.parse(JSON.stringify(value));

const elements = reactive(clone(defaultElements));
const currentStage = ref(stages[0]?.id ?? 1);
const selectedId = ref(defaultElements[0]?.id ?? "");
const originalOpacity = ref(60);
const replicaOpacity = ref(100);
const scale = ref(90);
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
  showGuides.value && element.id === selectedId.value ? "selected" : "",
];

const elementStyle = (element) => {
  const style = {
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.w}px`,
    height: `${element.h}px`,
    opacity: (element.opacity ?? 100) / 100,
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
  }

  return style;
};

const resetSelected = () => {
  const index = elements.findIndex((element) => element.id === selectedId.value);
  const preset = defaultElements.find((element) => element.id === selectedId.value);

  if (index >= 0 && preset) {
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
    copyStatus.value = "Copied";
  } catch {
    copyStatus.value = "Copy manually";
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
        <h1>Replica starter</h1>
        <p>Place the source screenshot at <code>public/images/original.png</code>.</p>
      </header>

      <section class="panel-section">
        <h2>Stages</h2>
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
        <h2>Overlay</h2>
        <label class="field">
          <span>Original opacity <b>{{ originalOpacity }}%</b></span>
          <input v-model.number="originalOpacity" type="range" min="0" max="100">
        </label>
        <label class="field">
          <span>Replica opacity <b>{{ replicaOpacity }}%</b></span>
          <input v-model.number="replicaOpacity" type="range" min="0" max="100">
        </label>
        <label class="field">
          <span>Scale <b>{{ scale }}%</b></span>
          <input v-model.number="scale" type="range" min="40" max="120">
        </label>
        <label class="toggle-row">
          <input v-model="showGuides" type="checkbox">
          <span>Show selected outline</span>
        </label>
      </section>

      <section class="panel-section">
        <h2>Layers</h2>
        <select v-model="selectedId" class="layer-select">
          <option disabled value="">No layers yet</option>
          <option
            v-for="element in visibleElements"
            :key="element.id"
            :value="element.id"
          >
            {{ element.stage.toString().padStart(2, "0") }} · {{ element.name }}
          </option>
        </select>
        <p v-if="!visibleElements.length" class="stage-note">
          Ask the AI to add editable layers to <code>src/data/elements.js</code>.
        </p>
      </section>

      <section v-if="selectedElement" class="panel-section">
        <div class="section-title-row">
          <h2>{{ selectedElement.name }}</h2>
          <button type="button" @click="resetSelected">Reset</button>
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
            <span>W</span>
            <input v-model.number="selectedElement.w" type="number">
          </label>
          <label class="field compact">
            <span>H</span>
            <input v-model.number="selectedElement.h" type="number">
          </label>
        </div>

        <label class="field">
          <span>Opacity <b>{{ selectedElement.opacity }}%</b></span>
          <input v-model.number="selectedElement.opacity" type="range" min="0" max="100">
        </label>

        <label v-if="selectedElement.radius !== undefined" class="field">
          <span>Radius <b>{{ selectedElement.radius }}px</b></span>
          <input v-model.number="selectedElement.radius" type="range" min="0" max="80">
        </label>

        <template v-if="isTextElement(selectedElement)">
          <label class="field">
            <span>Text</span>
            <textarea v-model="selectedElement.text" rows="3"></textarea>
          </label>

          <label class="field">
            <span>Font</span>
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
            <span>Font size <b>{{ selectedElement.fontSize }}px</b></span>
            <input v-model.number="selectedElement.fontSize" type="range" min="8" max="96">
          </label>

          <label class="field">
            <span>Weight <b>{{ selectedElement.fontWeight }}</b></span>
            <input v-model.number="selectedElement.fontWeight" type="range" min="100" max="900" step="50">
          </label>

          <label class="field">
            <span>Letter spacing <b>{{ selectedElement.letterSpacing }}px</b></span>
            <input v-model.number="selectedElement.letterSpacing" type="range" min="-4" max="12" step="0.25">
          </label>

          <label class="field">
            <span>Line height <b>{{ selectedElement.lineHeight }}</b></span>
            <input v-model.number="selectedElement.lineHeight" type="range" min="0.8" max="2.4" step="0.02">
          </label>

          <label class="field">
            <span>Color</span>
            <input v-model="selectedElement.color" type="text">
          </label>
        </template>
      </section>

      <section class="panel-section">
        <div class="section-title-row">
          <h2>Export JSON</h2>
          <div class="button-row">
            <button type="button" @click="copyExportedJson">Copy JSON</button>
            <button type="button" @click="resetAll">Reset all</button>
          </div>
        </div>
        <p class="stage-note">Send this JSON back to the AI after tuning.</p>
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
            aria-label="Replica canvas"
          >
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
              </template>
              <template v-else-if="element.kind === 'image'">
                <img :src="element.src" :alt="element.name" draggable="false">
              </template>
            </button>

            <p v-if="!visibleElements.length" class="empty-canvas-note">
              Waiting for AI-created layers
            </p>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>
