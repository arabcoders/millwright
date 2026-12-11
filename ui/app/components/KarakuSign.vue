<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 320 340"
    width="320"
    height="340"
    class="mw-karaku block h-auto"
    role="img"
    :aria-label="label"
  >
    <ellipse cx="160" cy="322" rx="104" ry="12" fill="#503629" opacity=".12" />
    <g stroke="#503629" stroke-linecap="round" stroke-linejoin="round">
      <path
        d="M89 201 H48 V181 Q23 163 16 184 Q7 205 32 212 Q7 229 22 246 Q42 262 52 233 H89 Z"
        fill="#EAB65B"
        stroke-width="6"
      />
      <circle cx="30" cy="190" r="7" fill="#F2DFC0" stroke-width="3" />
      <circle cx="33" cy="238" r="7" fill="#F2DFC0" stroke-width="3" />
      <g stroke-width="5">
        <rect
          x="106"
          y="263"
          width="40"
          height="56"
          rx="12"
          class="mw-karaku-outfit"
          fill="#7c86ff"
        />
        <rect
          x="163"
          y="263"
          width="40"
          height="56"
          rx="12"
          class="mw-karaku-outfit"
          fill="#7c86ff"
        />
        <rect x="95" y="300" width="52" height="20" rx="8" fill="#503629" />
        <rect x="162" y="300" width="52" height="20" rx="8" fill="#503629" />
      </g>
      <g class="mw-karaku-outfit" fill="#7c86ff" stroke-width="6">
        <path d="M101 183 Q153 168 204 183 L216 275 Q156 294 91 275 Z" />
        <path d="M99 190 Q77 187 65 219 L51 251 Q58 270 77 265 L105 224 Z" />
        <path d="M204 193 Q224 191 235 220 L250 251 Q246 270 226 267 L199 228 Z" />
      </g>
      <path d="M113 278 V291 M181 278 V291" fill="none" stroke-width="3" />

      <g transform="translate(39 10)">
        <path
          d="M38 90 Q25 118 42 153 L63 163 L68 83 Z"
          class="mw-karaku-outfit"
          fill="#7c86ff"
          stroke-width="5"
        />
        <rect x="52" y="65" width="132" height="101" rx="29" fill="#F2DFC0" stroke-width="5" />
        <path
          d="M24 87 Q49 39 95 28 Q119 5 141 30 Q185 45 207 87 Q119 108 24 87 Z"
          class="mw-karaku-outfit"
          fill="#7c86ff"
          stroke-width="7"
        />
        <path d="M45 85 Q80 56 95 28 M185 85 Q150 56 141 30" fill="none" stroke-width="3" />
        <circle cx="118" cy="44" r="17" fill="#EAB65B" stroke-width="4" />
        <circle cx="118" cy="44" r="8" class="mw-karaku-outfit" fill="#7c86ff" stroke-width="3" />
        <path
          d="M68 107 Q73 103 77 107 M155 147 Q164 143 168 145 M40 119 H46"
          fill="none"
          stroke-width="2"
        />
        <rect x="85" y="109" width="12" height="25" rx="6" fill="#503629" stroke="none" />
        <rect x="139" y="109" width="12" height="25" rx="6" fill="#503629" stroke="none" />
        <path d="M111 146 Q118 138 125 146" fill="none" stroke-width="3" />
      </g>
      <path
        d="M91 166 Q151 183 215 164 L220 190 Q160 215 94 190 Z"
        fill="#EAB65B"
        stroke-width="6"
      />
      <path
        d="M205 186 Q235 201 245 232 L222 242 Q209 211 190 199 Z"
        fill="#EAB65B"
        stroke-width="5"
      />
      <path
        d="M108 187 q10 -12 20 0 M132 187 q10 -12 20 0 M156 187 q10 -12 20 0 M180 187 q10 -12 20 0"
        fill="none"
        stroke-width="2.5"
      />

      <rect x="62" y="210" width="196" height="68" rx="11" fill="#F2DFC0" stroke-width="6" />
      <rect
        x="71"
        y="219"
        width="178"
        height="50"
        rx="5"
        fill="none"
        stroke-opacity=".3"
        stroke-width="2"
      />
      <g class="mw-karaku-outfit" fill="#7c86ff" stroke-width="5">
        <path
          d="M63 230 Q54 230 54 239 V247 Q54 258 66 258 L72 257 Q81 256 81 245 V239 Q80 229 71 230 Z"
        />
        <path
          d="M257 230 Q266 230 266 239 V247 Q266 258 254 258 L248 257 Q239 256 239 245 V239 Q240 229 249 230 Z"
        />
      </g>
      <path
        d="M61 240 H73 M61 247 H73 M247 240 H259 M247 247 H259"
        fill="none"
        stroke-width="2.5"
      />
    </g>

    <text
      x="160"
      :y="244 + fontSize * 0.35"
      fill="#503629"
      font-family="sans-serif"
      font-weight="700"
      text-anchor="middle"
      :font-size="fontSize"
    >
      {{ label }}
    </text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const { label } = defineProps<{ label: string }>();
const fontSize = computed(() => Math.min(44, 152 / Math.max(label.length, 1)));
</script>
