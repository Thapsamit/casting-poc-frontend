<template>
  <div v-if="castingState.active" class="casting-layer">
    <div class="casting-border" />
    <div class="casting-controls">
      <button :class="{ active: castingState.screenSharing }" title="Share screen" @click="toggleScreenShare">
        <span aria-hidden="true">▣</span>
        {{ castingState.screenSharing ? "Stop screen" : "Share screen" }}
      </button>
      <button :class="{ active: castingState.cameraEnabled }" title="Start camera" @click="toggleCamera">
        <span aria-hidden="true">●</span>
        {{ castingState.cameraEnabled ? "Stop camera" : "Start camera" }}
      </button>
      <button class="close" title="Close session" @click="endSession">
        <span aria-hidden="true">×</span>
        Close session
      </button>
    </div>
  </div>
</template>

<script>
import { castingSessionManager, castingState } from "../services/castingSessionManager";

export default {
  data() { return { castingState }; },
  methods: {
    toggleScreenShare() { castingSessionManager.toggleScreenShare(); },
    toggleCamera() { castingSessionManager.toggleCamera(); },
    endSession() { castingSessionManager.end(); },
  },
};
</script>

<style scoped>
.casting-layer{position:fixed;z-index:1000;inset:0;pointer-events:none}.casting-border{position:absolute;inset:0;border:4px solid #17a34a;box-sizing:border-box}.casting-controls{position:absolute;left:50%;bottom:24px;display:flex;gap:10px;transform:translateX(-50%);pointer-events:auto}.casting-controls button{display:flex;align-items:center;gap:6px;padding:11px 15px;border:0;border-radius:22px;background:#1f2937;color:#fff;font:14px Arial,sans-serif;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25)}.casting-controls button.active{background:#15803d}.casting-controls button.close{background:#b91c1c}.casting-controls span{font-size:18px;line-height:1}
</style>
