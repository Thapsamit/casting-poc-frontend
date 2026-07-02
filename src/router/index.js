import Vue from "vue";
import Router from "vue-router";

import AdvisorView from "../views/AdvisorView.vue";
import CustomerView from "../views/CustomerView.vue";
import HealthPlansView from "../views/HealthPlansView.vue";
import QuotesView from "../views/QuotesView.vue";

Vue.use(Router);

export default new Router({
  mode: "history",
  routes: [
    { path: "/advisor/dashboard/:leadUuid?", component: AdvisorView },
    { path: "/advisor/health-plans", component: HealthPlansView },
    { path: "/advisor/quotes", component: QuotesView },
    { path: "/advisor", redirect: "/advisor/dashboard" },
    { path: "/view/:viewerCode?", component: CustomerView },
    { path: "*", redirect: "/advisor" },
  ],
});
