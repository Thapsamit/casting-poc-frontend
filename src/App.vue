<template>
  <div id="app">
    <nav v-if="isAdvisorRoute" class="advisor-nav">
      <router-link to="/advisor/dashboard">Dashboard</router-link>
      <router-link to="/advisor/health-plans">Health plans</router-link>
      <router-link to="/advisor/quotes">Quotes</router-link>
    </nav>
    <router-view />
    <AdvisorCastingOverlay v-if="isAdvisorRoute" />
  </div>
</template>

<script>
import AdvisorCastingOverlay from "./components/AdvisorCastingOverlay.vue";

export default {
  name: "App",
  components: { AdvisorCastingOverlay },
  computed: {
    isAdvisorRoute() {
      return this.$route.path.indexOf("/advisor") === 0;
    },
  },
};
</script>

<style>
html,
body,
#app {
  min-height: 100%;
  margin: 0;
}
.advisor-nav {
  display: flex;
  gap: 18px;
  padding: 14px 28px;
  background: #172033;
  font-family: Arial, sans-serif;
}
.advisor-nav a {
  color: #dce4ef;
  text-decoration: none;
}
.advisor-nav a.router-link-exact-active {
  color: #72e49d;
}
</style>
