import Vue from "vue";
import { Room, RoomEvent, Track } from "livekit-client";

import { endCastingSession, startCastingSession } from "./castingApi";

export const castingState = Vue.observable({
  active: false,
  connecting: false,
  screenSharing: false,
  cameraEnabled: false,
  sessionId: "",
  viewerUrl: "",
  message: "",
  error: "",
});

let room = null;
let advisorAccessToken = "";

function resetState() {
  castingState.active = false;
  castingState.connecting = false;
  castingState.screenSharing = false;
  castingState.cameraEnabled = false;
  castingState.sessionId = "";
  castingState.viewerUrl = "";
}

function updateLocalTrackState(publication, enabled) {
  if (publication.source === Track.Source.ScreenShare)
    castingState.screenSharing = enabled;
  if (publication.source === Track.Source.Camera)
    castingState.cameraEnabled = enabled;
}

export const castingSessionManager = {
  async start(leadUuid, accessToken) {
    castingState.connecting = true;
    castingState.error = "";
    castingState.message = "";

    try {
      const session = await startCastingSession(leadUuid, accessToken);
      const nextRoom = new Room();
      nextRoom.on(RoomEvent.LocalTrackPublished, (publication) =>
        updateLocalTrackState(publication, true),
      );
      nextRoom.on(RoomEvent.LocalTrackUnpublished, (publication) =>
        updateLocalTrackState(publication, false),
      );
      nextRoom.on(RoomEvent.Disconnected, () => resetState());

      await nextRoom.connect(session.livekit_url, session.advisor_token);
      room = nextRoom;
      advisorAccessToken = accessToken;
      castingState.active = true;
      castingState.sessionId = session.session_id;
      castingState.viewerUrl = session.viewer_url;
      castingState.message =
        "Session started. The controls remain available while you navigate.";
      return session;
    } catch (error) {
      castingState.error = error.message || "Unable to start the session.";
      throw error;
    } finally {
      castingState.connecting = false;
    }
  },

  async toggleScreenShare() {
    if (!room) return;
    castingState.error = "";
    try {
      await room.localParticipant.setScreenShareEnabled(
        !castingState.screenSharing,
        {
          audio: false,
          contentHint: "detail",
          selfBrowserSurface: "include",
          surfaceSwitching: "include",
        },
      );
      castingState.screenSharing = !castingState.screenSharing;
    } catch (error) {
      castingState.error = error.message || "Screen sharing was not started.";
    }
  },

  async toggleCamera() {
    if (!room) return;
    castingState.error = "";
    try {
      await room.localParticipant.setCameraEnabled(!castingState.cameraEnabled);
      castingState.cameraEnabled = !castingState.cameraEnabled;
    } catch (error) {
      castingState.error = error.message || "Camera was not started.";
    }
  },

  async end() {
    if (!castingState.sessionId) return;
    castingState.error = "";
    try {
      await endCastingSession(castingState.sessionId, advisorAccessToken);
      if (room) room.disconnect();
      room = null;
      advisorAccessToken = "";
      resetState();
      castingState.message = "Session closed.";
    } catch (error) {
      castingState.error = error.message || "Unable to close the session.";
    }
  },
};
