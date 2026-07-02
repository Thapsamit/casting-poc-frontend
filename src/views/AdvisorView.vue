<template>
  <main class="page">
    <section class="panel">
      <h1>Advisor casting session</h1>
      <template v-if="!castingState.active">
        <label>Lead UUID<input v-model.trim="leadUuid" placeholder="Lead UUID" /></label>
        <label>Advisor access token<textarea v-model.trim="accessToken" rows="3" placeholder="Beshak/Strapi Bearer token" /></label>
        <button :disabled="castingState.connecting || !leadUuid || !accessToken" @click="startSession">{{ castingState.connecting ? "Starting..." : "Start session" }}</button>
      </template>
      <template v-else>
        <p class="success">Connected to LiveKit.</p>
        <p>The floating controls and green border stay active on every advisor route.</p>
        <label>Customer viewer URL<input :value="castingState.viewerUrl" readonly /></label>
        <button class="secondary" @click="copyViewerUrl">Copy viewer URL</button>
      </template>
      <p v-if="castingState.message" class="message">{{ castingState.message }}</p><p v-if="castingState.error" class="error">{{ castingState.error }}</p>
    </section>
  </main>
</template>

<script>
import { castingSessionManager, castingState } from "../services/castingSessionManager";

export default {
  data() { return { leadUuid: this.$route.params.leadUuid || "", accessToken: "", castingState }; },
  methods: {
    async startSession() {
      try { await castingSessionManager.start(this.leadUuid, this.accessToken); }
      catch (_) { /* The global state contains the displayable error. */ }
    },
    async copyViewerUrl() {
      try { await navigator.clipboard.writeText(this.castingState.viewerUrl); this.castingState.message = "Viewer URL copied."; }
      catch (_) { this.castingState.error = "Copy failed. Copy the viewer URL manually."; }
    },
  },
};
</script>

<style scoped>
.page{min-height:100vh;padding:32px;background:#f6f7f8;font-family:Arial,sans-serif}.panel{max-width:900px;margin:auto;padding:24px;background:#fff;border-radius:8px}label{display:block;margin:14px 0;font-weight:600}input,textarea{box-sizing:border-box;display:block;width:100%;margin-top:6px;padding:9px;font:inherit}button{margin:6px 8px 6px 0;padding:10px 14px;border:0;border-radius:4px;background:#1565c0;color:#fff;cursor:pointer}button:disabled{opacity:.6;cursor:not-allowed}.secondary{background:#546e7a}.success{color:#2e7d32}.message{color:#1565c0}.error{color:#c62828}
</style>
