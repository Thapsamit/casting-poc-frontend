<template>
  <main class="viewer-page">
    <p v-if="loading" class="notice">Connecting to your advisor's shared screen...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="!hasScreen" class="notice">Your advisor has not started screen sharing yet.</p>
    <video v-show="hasScreen" ref="screenVideo" autoplay playsinline class="screen-video" />
    <video v-show="hasCamera" ref="cameraVideo" autoplay playsinline class="camera-video" />
  </main>
</template>

<script>
import { Room, RoomEvent, Track } from "livekit-client";
import { getViewerAccess } from "../services/castingApi";

export default {
  data() { return { room: null, loading: true, error: "", hasScreen: false, hasCamera: false }; },
  mounted() { this.connectToSession(); },
  beforeDestroy() { if (this.room) this.room.disconnect(); },
  methods: {
    async connectToSession() {
      const viewerCode = this.$route.params.viewerCode;
      if (!viewerCode) { this.loading = false; this.error = "Viewer code is missing from the link."; return; }
      try {
        const access = await getViewerAccess(viewerCode);
        const room = new Room({ adaptiveStream: true });
        room.on(RoomEvent.TrackSubscribed, (track, publication) => this.attachRemoteTrack(track, publication));
        room.on(RoomEvent.TrackUnsubscribed, (track, publication) => this.removeRemoteTrack(track, publication));
        room.on(RoomEvent.Disconnected, () => { this.hasScreen = false; this.hasCamera = false; });
        await room.connect(access.livekit_url, access.viewer_token);
        this.room = room;
      } catch (error) { this.error = error.message || "Unable to open the viewing session."; }
      finally { this.loading = false; }
    },
    attachRemoteTrack(track, publication) {
      if (track.kind !== Track.Kind.Video) return;
      if (publication.source === Track.Source.ScreenShare) { track.attach(this.$refs.screenVideo); this.hasScreen = true; }
      if (publication.source === Track.Source.Camera) { track.attach(this.$refs.cameraVideo); this.hasCamera = true; }
    },
    removeRemoteTrack(track, publication) {
      if (publication.source === Track.Source.ScreenShare) { track.detach(this.$refs.screenVideo); this.hasScreen = false; }
      if (publication.source === Track.Source.Camera) { track.detach(this.$refs.cameraVideo); this.hasCamera = false; }
    },
  },
};
</script>

<style scoped>
.viewer-page{min-height:100vh;background:#101820;color:#fff;font-family:Arial,sans-serif}.notice,.error{padding:28px 20px;text-align:center}.error{color:#ff8a80}.screen-video{display:block;width:100%;min-height:100vh;max-height:100vh;object-fit:contain}.camera-video{position:fixed;z-index:2;top:16px;right:16px;width:112px;height:112px;border:2px solid #fff;border-radius:50%;background:#263238;object-fit:cover}
</style>
