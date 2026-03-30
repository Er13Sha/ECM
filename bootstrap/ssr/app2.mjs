import _ from "lodash";
import axios from "axios";
import { resolveComponent, useSSRContext, ref, mergeProps, withCtx, createTextVNode, createVNode, withDirectives, openBlock, createBlock, Fragment, renderList, createCommentVNode, toDisplayString, withKeys, createApp } from "vue";
import Notify from "quasar/src/plugins/Notify.js";
import Quasar from "quasar/src/vue-plugin.js";
import langRu from "quasar/lang/ru.mjs";
import mitt from "mitt";
import VueSocketIO from "vue-socket.io";
import SocketIO from "socket.io-client";
import { createStore, mapGetters, mapActions } from "vuex";
import moment from "moment";
import "moment/dist/locale/ru.js";
import { createI18n } from "vue-i18n";
import { ssrRenderComponent, ssrRenderAttrs, ssrRenderAttr, ssrRenderStyle, ssrRenderList, ssrGetDirectiveProps, ssrRenderClass, ssrInterpolate } from "vue/server-renderer";
import { createRouter, createWebHistory } from "vue-router";
import QBadge from "quasar/src/components/badge/QBadge.js";
import QSpinnerComment from "quasar/src/components/spinner/QSpinnerComment.js";
import QScrollArea from "quasar/src/components/scroll-area/QScrollArea.js";
import QChatMessage from "quasar/src/components/chat/QChatMessage.js";
import QIcon from "quasar/src/components/icon/QIcon.js";
import QMenu from "quasar/src/components/menu/QMenu.js";
import QList from "quasar/src/components/item/QList.js";
import QItem from "quasar/src/components/item/QItem.js";
import QItemSection from "quasar/src/components/item/QItemSection.js";
import QInput from "quasar/src/components/input/QInput.js";
import QBtn from "quasar/src/components/btn/QBtn.js";
import ClosePopup from "quasar/src/directives/ClosePopup.js";
import DiscordPicker from "vue3-discordpicker";
import QMarkupTable from "quasar/src/components/markup-table/QMarkupTable.js";
import QPagination from "quasar/src/components/pagination/QPagination.js";
import QDialog from "quasar/src/components/dialog/QDialog.js";
import QCard from "quasar/src/components/card/QCard.js";
import QCardSection from "quasar/src/components/card/QCardSection.js";
import QSpace from "quasar/src/components/space/QSpace.js";
import QForm from "quasar/src/components/form/QForm.js";
import QSelect from "quasar/src/components/select/QSelect.js";
import QSeparator from "quasar/src/components/separator/QSeparator.js";
import QFile from "quasar/src/components/file/QFile.js";
import QBanner from "quasar/src/components/banner/QBanner.js";
import QChip from "quasar/src/components/chip/QChip.js";
import QCardActions from "quasar/src/components/card/QCardActions.js";
import QCircularProgress from "quasar/src/components/circular-progress/QCircularProgress.js";
import QBar from "quasar/src/components/bar/QBar.js";
import QTooltip from "quasar/src/components/tooltip/QTooltip.js";
import QAvatar from "quasar/src/components/avatar/QAvatar.js";
import QLayout from "quasar/src/components/layout/QLayout.js";
import QHeader from "quasar/src/components/header/QHeader.js";
import QToolbar from "quasar/src/components/toolbar/QToolbar.js";
import QToolbarTitle from "quasar/src/components/toolbar/QToolbarTitle.js";
import QDrawer from "quasar/src/components/drawer/QDrawer.js";
import QPageContainer from "quasar/src/components/page/QPageContainer.js";
import QFooter from "quasar/src/components/footer/QFooter.js";
import QItemLabel from "quasar/src/components/item/QItemLabel.js";
import Ripple from "quasar/src/directives/Ripple.js";
import QDate from "quasar/src/components/date/QDate.js";
import QTime from "quasar/src/components/time/QTime.js";
import QTabs from "quasar/src/components/tabs/QTabs.js";
import QTab from "quasar/src/components/tabs/QTab.js";
import QTabPanels from "quasar/src/components/tab-panels/QTabPanels.js";
import QTabPanel from "quasar/src/components/tab-panels/QTabPanel.js";
import { VueCropper } from "vue-cropper";
import "@fullcalendar/core/vdom.js";
import FullCalendar from "@fullcalendar/vue3";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import ruLocale from "@fullcalendar/core/locales/ru.js";
import FileDownload from "js-file-download";
import QCheckbox from "quasar/src/components/checkbox/QCheckbox.js";
import QEditor from "quasar/src/components/editor/QEditor.js";
import QRadio from "quasar/src/components/radio/QRadio.js";
import QExpansionItem from "quasar/src/components/expansion-item/QExpansionItem.js";
import QImg from "quasar/src/components/img/QImg.js";
import QToggle from "quasar/src/components/toggle/QToggle.js";
import QCarousel from "quasar/src/components/carousel/QCarousel.js";
import QCarouselSlide from "quasar/src/components/carousel/QCarouselSlide.js";
import QCarouselControl from "quasar/src/components/carousel/QCarouselControl.js";
import QVideo from "quasar/src/components/video/QVideo.js";
window._ = _;
window.axios = axios;
window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
const quasar_prod = "";
const emitter$1 = mitt();
const apiUrl = "http://127.0.0.1:8000/api";
const Api = axios.create({
  baseURL: apiUrl,
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json"
  }
});
function logout(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/logout", params).then(() => {
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430");
    });
  });
}
const auth = {
  namespaced: true,
  state: {
    token: null,
    user: null
  },
  getters: {
    authenticated(state) {
      return state.token && state.user;
    },
    user(state) {
      return state.user;
    }
  },
  mutations: {
    SET_TOKEN(state, token) {
      state.token = token;
    },
    SET_USER(state, data) {
      state.user = data;
    }
  },
  actions: {
    async signOut({ commit }) {
      await logout();
      commit("SET_TOKEN", null);
      commit("SET_USER", null);
    },
    async signIn({ dispatch }, credentials) {
      let response = await Api.post("sanctum/login", credentials);
      dispatch("attempt", response.data.token);
    },
    async attempt({ commit, state }, token) {
      if (token) {
        commit("SET_TOKEN", token);
      }
      if (!state.token) {
        return;
      }
      try {
        Api.post("user").then((res) => {
          commit("SET_USER", res.data);
        });
      } catch (e) {
        commit("SET_TOKEN", null);
        commit("SET_USER", null);
      }
    }
  }
};
const store = createStore({
  state: {},
  mutations: {},
  actions: {},
  modules: {
    auth
  }
});
function RedirectIfAuthenticated(router2) {
  router2.beforeEach((to, from, next) => {
    let authenticated = store.getters["auth/authenticated"];
    if (to.matched.some((record) => record.meta.requiresAuth)) {
      if (authenticated) {
        next();
      } else {
        next({ name: "login" });
      }
    } else {
      next();
    }
  });
}
function middleware(router2) {
  RedirectIfAuthenticated(router2);
}
let disabled_loaded_content = [
  apiUrl + "/employee/names",
  apiUrl + "/department/all",
  apiUrl + "/profession/all",
  apiUrl + "/employee/status/all",
  apiUrl + "/event/get",
  apiUrl + "/event/status/all"
];
Api.interceptors.request.use(function(config) {
  emitter.emit("contentLoaded", true);
  if (disabled_loaded_content.indexOf(config.url) > -1) {
    emitter.emit("contentLoaded", false);
  }
  return config;
});
Api.interceptors.request.use(function(config) {
  if (disabled_loaded_content.indexOf(!config.url) > -1) {
    emitter.emit("contentLoaded", true);
  }
  return config;
});
Api.interceptors.response.use(
  (response) => {
    return response;
  },
  (err) => {
    if (err.response.statusText === "Unauthorized") {
      localStorage.removeItem("token");
    }
    return Promise.reject(err);
  }
);
store.subscribe((mutation) => {
  switch (mutation.type) {
    case "auth/SET_TOKEN":
      if (mutation.payload) {
        Api.defaults.headers.common["Authorization"] = `Bearer ${mutation.payload}`;
        window.localStorage.setItem("token", mutation.payload);
      } else {
        Api.defaults.headers.common["Authorization"] = null;
        window.localStorage.removeItem("token");
      }
      break;
    case "auth/SET_USER":
      if (mutation.payload) {
        window.localStorage.setItem("employee", JSON.stringify(mutation.payload));
      } else {
        window.localStorage.removeItem("employee");
      }
      break;
  }
});
const ru = {
  key: "ru",
  name: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
  main: {
    users: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438",
    profile: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C",
    employee: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438",
    employee_create: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430",
    employee_show: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
    employee_detail: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
    employee_edit: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
    docs_regulation: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
    docs_regulation_create: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
    docs_regulation_edit: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
    docs_template: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
    docs_template_create: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
    docs_template_detail: "\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
    docs_regulation_detail: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
    docs_trust: "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
    docs_trust_create: "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
    docs_trust_edit: "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
    docs_contract: "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u0432",
    docs_contract_create: "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u0432",
    news: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438",
    telegram: "Telegram Bot",
    application: "\u0417\u0430\u044F\u0432\u043A\u0438",
    application_create: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443",
    application_show: "\u0417\u0430\u044F\u0432\u043A\u0430",
    event_calendar: "\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
    event_calendar_edit: "\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
    quote: "\u0426\u0438\u0442\u0430\u0442\u044B",
    main: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F",
    home: "\u0416\u0438\u0432\u0430\u044F \u043B\u0435\u043D\u0442\u0430",
    feed: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
    feeds_create: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
    feeds_detail: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
    polling: "\u041E\u043F\u0440\u043E\u0441\u044B / \u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F",
    polling_show: "\u041E\u043F\u0440\u043E\u0441\u044B / \u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F",
    polling_create: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043E\u043F\u0440\u043E\u0441\u0430/\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F",
    polling_detail: "\u041E\u043F\u0440\u043E\u0441\u044B / \u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F",
    gallery: "\u0424\u043E\u0442\u043E / \u0412\u0438\u0434\u0435\u043E\u0433\u0430\u043B\u0435\u0440\u0435\u044F",
    gallery_create: "\u0424\u043E\u0442\u043E / \u0412\u0438\u0434\u0435\u043E\u0433\u0430\u043B\u0435\u0440\u0435\u044F",
    gallery_detail: "\u0424\u043E\u0442\u043E / \u0412\u0438\u0434\u0435\u043E\u0433\u0430\u043B\u0435\u0440\u0435\u044F",
    news_list: "\u0421\u043E\u0431\u044B\u0442\u0438\u044F / \u041D\u043E\u0432\u043E\u0441\u0442\u0438",
    docs_learning: "\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",
    docs_learning_show: "\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",
    role: "\u0420\u043E\u043B\u0438",
    not_access: "-",
    structure: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438",
    project_create: "\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B",
    project_list: "\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B",
    project_show: "\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B",
    calendar: "\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",
    project: "\u041F\u0440\u043E\u0435\u043A\u0442\u044B",
    agenda: "\u041E\u0442\u0447\u0435\u0442 \u043A \u0410\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u043C\u0443 \u0441\u043E\u0432\u0435\u0449\u0430\u043D\u0438\u044E"
  }
};
const app = "";
const materialIcons = "";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
mitt();
const _sfc_main$13 = {};
function _sfc_ssrRender$13(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_view = resolveComponent("router-view");
  _push(ssrRenderComponent(_component_router_view, _attrs, null, _parent));
}
const _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/App.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
const App = /* @__PURE__ */ _export_sfc(_sfc_main$13, [["ssrRender", _sfc_ssrRender$13]]);
const _sfc_main$12 = {
  props: ["feed_id"],
  components: {
    DiscordPicker
  },
  data() {
    return {
      position: 0,
      progress: false,
      scrollAreaRef: null,
      messages: [],
      employee: JSON.parse(localStorage.getItem("employee")),
      params: {
        message: ""
      }
    };
  },
  setup() {
    const position = ref(0);
    const scrollAreaRef = ref(null);
    return {
      position,
      scrollAreaRef,
      scroll() {
        scrollAreaRef.value.setScrollPosition("vertical", position.value);
        position.value = scrollAreaRef.value.getScroll().verticalSize;
      },
      thumbStyle: {
        right: "0px",
        borderRadius: "2px",
        backgroundColor: "gray",
        width: "8px",
        opacity: 0.75
      },
      barStyle: {
        right: "2px",
        borderRadius: "9px",
        backgroundColor: "gray",
        width: "4px",
        opacity: 0.2
      }
    };
  },
  computed: {
    ...mapGetters({
      authenticated: "auth/authenticated"
    })
  },
  methods: {
    beforeMessage() {
      this.messages = [];
      this.progress = true;
    },
    async getMessage() {
      this.beforeMessage();
      this.params.feed_id = this.feed_id;
      await Api.post(apiUrl + "/message/get/feed", this.params).then((response) => {
        this.messages = response.data;
      }).catch((e) => {
      }).finally(() => {
        this.progress = false;
        this.scroll();
      });
    },
    sendMessage() {
      if (this.params.message) {
        this.beforeMessage();
        Api.post(apiUrl + "/message/send/feed", this.params).then((response) => {
          this.params.message = "";
          this.getMessage();
        });
      }
    },
    deleteMessage(id) {
      Api.post("message/delete/feed/" + id).then((res) => {
        this.getMessage();
      });
    }
  },
  mounted() {
    this.getMessage();
  }
};
function _sfc_ssrRender$12(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_discord_picker = resolveComponent("discord-picker");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-chat-item" }, _attrs))}>`);
  if ($data.progress) {
    _push(ssrRenderComponent(QSpinnerComment, {
      color: "deep-purple",
      size: "lg",
      class: "chat-progress"
    }, null, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(`<div${ssrRenderAttr("id", "feed_chat_" + $props.feed_id)} class="feed-chat">`);
  _push(ssrRenderComponent(QScrollArea, {
    "thumb-style": $setup.thumbStyle,
    "bar-style": $setup.barStyle,
    style: { "min-height": "200px", "height": "90%" },
    ref: "scrollAreaRef"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="q-pa-md row justify-center"${_scopeId}><div style="${ssrRenderStyle({ "width": "100%" })}"${_scopeId}><!--[-->`);
        ssrRenderList($data.messages, (item, i) => {
          _push2(`<!--[-->`);
          if (item.employee) {
            _push2(`<!--[-->`);
            if (item.employee_id === $data.employee.id) {
              _push2(`<div class="text-right"${_scopeId}>`);
              _push2(ssrRenderComponent(QChatMessage, {
                avatar: item.employee ? item.employee.photo : "",
                name: "\u042F",
                text: [item.message],
                stamp: _ctx.$moment(item.created_at).format("YYYY-MM-DD HH:MM"),
                sent: "",
                "bg-color": "amber-7"
              }, null, _parent2, _scopeId));
              if (item.employee.id === $data.employee.id) {
                _push2(`<span${_scopeId}>`);
                _push2(ssrRenderComponent(QIcon, {
                  name: "delete",
                  color: "red",
                  size: "16px",
                  class: "q-mr-md cursor-pointer"
                }, null, _parent2, _scopeId));
                _push2(ssrRenderComponent(QMenu, {
                  class: "bg-red text-white",
                  anchor: "center middle",
                  self: "center middle"
                }, {
                  default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(QList, null, {
                        default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(QItem, mergeProps({ clickable: "" }, ssrGetDirectiveProps(_ctx, ClosePopup)), {
                              default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(ssrRenderComponent(QItemSection, {
                                    onClick: ($event) => $options.deleteMessage(item.id)
                                  }, {
                                    default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                      if (_push6) {
                                        _push6(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C`);
                                      } else {
                                        return [
                                          createTextVNode("\u0423\u0434\u0430\u043B\u0438\u0442\u044C")
                                        ];
                                      }
                                    }),
                                    _: 2
                                  }, _parent5, _scopeId4));
                                } else {
                                  return [
                                    createVNode(QItemSection, {
                                      onClick: ($event) => $options.deleteMessage(item.id)
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode("\u0423\u0434\u0430\u043B\u0438\u0442\u044C")
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"])
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          } else {
                            return [
                              withDirectives((openBlock(), createBlock(QItem, { clickable: "" }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    onClick: ($event) => $options.deleteMessage(item.id)
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode("\u0423\u0434\u0430\u043B\u0438\u0442\u044C")
                                    ]),
                                    _: 2
                                  }, 1032, ["onClick"])
                                ]),
                                _: 2
                              }, 1024)), [
                                [ClosePopup]
                              ])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(QList, null, {
                          default: withCtx(() => [
                            withDirectives((openBlock(), createBlock(QItem, { clickable: "" }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, {
                                  onClick: ($event) => $options.deleteMessage(item.id)
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("\u0423\u0434\u0430\u043B\u0438\u0442\u044C")
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])
                              ]),
                              _: 2
                            }, 1024)), [
                              [ClosePopup]
                            ])
                          ]),
                          _: 2
                        }, 1024)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(ssrRenderComponent(QChatMessage, {
                avatar: item.employee ? item.employee.photo : "",
                name: item.employee ? item.employee.lastname + " " + item.employee.firstname : "",
                text: [item.message],
                size: "6",
                stamp: _ctx.$moment(item.created_at).format("YYYY-MM-DD HH:MM"),
                "text-color": "white",
                "bg-color": "primary"
              }, null, _parent2, _scopeId));
            }
            _push2(`<!--]-->`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`<!--]-->`);
        });
        _push2(`<!--]--></div></div>`);
      } else {
        return [
          createVNode("div", { class: "q-pa-md row justify-center" }, [
            createVNode("div", { style: { "width": "100%" } }, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.messages, (item, i) => {
                return openBlock(), createBlock(Fragment, { key: i }, [
                  item.employee ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    item.employee_id === $data.employee.id ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "text-right"
                    }, [
                      createVNode(QChatMessage, {
                        avatar: item.employee ? item.employee.photo : "",
                        name: "\u042F",
                        text: [item.message],
                        stamp: _ctx.$moment(item.created_at).format("YYYY-MM-DD HH:MM"),
                        sent: "",
                        "bg-color": "amber-7"
                      }, null, 8, ["avatar", "text", "stamp"]),
                      item.employee.id === $data.employee.id ? (openBlock(), createBlock("span", { key: 0 }, [
                        createVNode(QIcon, {
                          name: "delete",
                          color: "red",
                          size: "16px",
                          class: "q-mr-md cursor-pointer"
                        }),
                        createVNode(QMenu, {
                          class: "bg-red text-white",
                          anchor: "center middle",
                          self: "center middle"
                        }, {
                          default: withCtx(() => [
                            createVNode(QList, null, {
                              default: withCtx(() => [
                                withDirectives((openBlock(), createBlock(QItem, { clickable: "" }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      onClick: ($event) => $options.deleteMessage(item.id)
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode("\u0423\u0434\u0430\u043B\u0438\u0442\u044C")
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"])
                                  ]),
                                  _: 2
                                }, 1024)), [
                                  [ClosePopup]
                                ])
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024)
                      ])) : createCommentVNode("", true)
                    ])) : (openBlock(), createBlock(QChatMessage, {
                      key: 1,
                      avatar: item.employee ? item.employee.photo : "",
                      name: item.employee ? item.employee.lastname + " " + item.employee.firstname : "",
                      text: [item.message],
                      size: "6",
                      stamp: _ctx.$moment(item.created_at).format("YYYY-MM-DD HH:MM"),
                      "text-color": "white",
                      "bg-color": "primary"
                    }, null, 8, ["avatar", "name", "text", "stamp"]))
                  ], 64)) : createCommentVNode("", true)
                ], 64);
              }), 128))
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    "bottom-slots": "",
    modelValue: $data.params.message,
    "onUpdate:modelValue": ($event) => $data.params.message = $event,
    label: "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
    class: "q-py-none submit",
    onKeydown: ($event) => $options.sendMessage()
  }, {
    append: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.params.message !== "") {
          _push2(ssrRenderComponent(QIcon, {
            name: "close",
            onClick: ($event) => $data.params.message = "",
            class: "cursor-pointer"
          }, null, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`<span style="${ssrRenderStyle({ "position": "relative", "bottom": "8px" })}"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_discord_picker, {
          input: "",
          value: $data.params.message,
          "onUpdate:value": ($event) => $data.params.message = $event
        }, null, _parent2, _scopeId));
        _push2(`</span>`);
      } else {
        return [
          $data.params.message !== "" ? (openBlock(), createBlock(QIcon, {
            key: 0,
            name: "close",
            onClick: ($event) => $data.params.message = "",
            class: "cursor-pointer"
          }, null, 8, ["onClick"])) : createCommentVNode("", true),
          createVNode("span", { style: { "position": "relative", "bottom": "8px" } }, [
            createVNode(_component_discord_picker, {
              input: "",
              value: $data.params.message,
              "onUpdate:value": ($event) => $data.params.message = $event
            }, null, 8, ["value", "onUpdate:value"])
          ])
        ];
      }
    }),
    after: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QBtn, {
          round: "",
          dense: "",
          flat: "",
          icon: "send",
          onClick: ($event) => $options.sendMessage()
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QBtn, {
            round: "",
            dense: "",
            flat: "",
            icon: "send",
            onClick: ($event) => $options.sendMessage()
          }, null, 8, ["onClick"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/chats/MainChat.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
const MainChat = /* @__PURE__ */ _export_sfc(_sfc_main$12, [["ssrRender", _sfc_ssrRender$12]]);
function getFeedList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/list", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getFeedAll(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/all", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getFeedCategory(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/category", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
function getFeedDetail(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
function saveFeedDetail(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/" + id + "/update", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function storeFeed(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/feed/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
const _sfc_main$11 = {
  components: {
    MainChat
  },
  data: () => ({
    news: [],
    items: [],
    polling: [],
    new_message: [],
    pdf: "",
    page: 1,
    active: false,
    dialog: false,
    news_id: null,
    checked: false,
    isSend: false
  }),
  methods: {
    setImageClass(type, fullwidth) {
      if (type === "birthday") {
        if (fullwidth == 0) {
          return "avatar";
        }
      } else if (type === "news") {
        if (fullwidth == 1) {
          return "fullwidth";
        } else {
          return "news_image";
        }
      } else {
        return "";
      }
    },
    setBackground(back) {
      if (back === "back1") {
        return "back1";
      } else if (back === "back2") {
        return "back2";
      } else if (back === "back3") {
        return "back3";
      }
    },
    isImage(url) {
      return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
    },
    async getList() {
      await getFeedAll(this.params).then((response) => {
        this.items = response.data;
      }).catch((reject) => {
      }).finally(() => {
        emitter.emit("contentLoaded", false);
      });
    },
    storeViewer() {
      Api.post("news/viewer/store", { id: this.news_id }).then((res) => {
        this.checked = true;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$11(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_main_chat = resolveComponent("main-chat");
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "row items-start q-gutter-md",
    id: "main_feed"
  }, _attrs))}><div class="main_feed_wrapper" id="main_feed_items"><!--[-->`);
  ssrRenderList(_ctx.items, (item, index2) => {
    _push(`<div class="${ssrRenderClass([_ctx.$moment(item.date).format("YYYY-MM-DD") === _ctx.$moment().format("YYYY-MM-DD") ? "current" : "", "item"])}"><div class="wrap"><div class="${ssrRenderClass([item.type, "group_right"])}">`);
    if (item.image) {
      _push(`<div class="${ssrRenderClass($options.setImageClass(item.type, item.imageFull))}">`);
      if ($options.isImage(item.image) && item.type !== "birthday") {
        _push(`<img${ssrRenderAttr("src", item.image)} class="q-pa-sm">`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    } else {
      _push(`<!---->`);
    }
    if (item.type === "birthday") {
      _push(`<div class="${ssrRenderClass([$options.setBackground(item.background), "birthday_template"])}"><div class="text-wrapper"><div class="q-py-sm">${item.text}</div></div></div>`);
    } else {
      _push(`<div class="q-pa-sm">${item.text}</div>`);
    }
    if (item.files.length > 0) {
      _push(`<div><!--[-->`);
      ssrRenderList(item.files, (file, f) => {
        _push(`<span><a${ssrRenderAttr("href", file.path)} target="_blank" download class="primary">`);
        _push(ssrRenderComponent(QBadge, { size: "lg" }, {
          default: withCtx((_2, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(file.name)}`);
            } else {
              return [
                createTextVNode(toDisplayString(file.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</a><br></span>`);
      });
      _push(`<!--]--></div>`);
    } else {
      _push(`<!---->`);
    }
    if (item.chat) {
      _push(ssrRenderComponent(_component_main_chat, {
        feed_id: item.id
      }, null, _parent));
    } else {
      _push(`<!---->`);
    }
    _push(`</div><div class="d-flex justify-between"><span class="text-overline q-ml-sm" style="${ssrRenderStyle({ "opacity": ".4" })}">${ssrInterpolate(item.title)}</span><span class="date" style="${ssrRenderStyle({ "opacity": ".4" })}">${ssrInterpolate(_ctx.$moment(item.date).format("YYYY-MM-DD"))}</span></div></div></div>`);
  });
  _push(`<!--]--></div></div>`);
}
const _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/home/Home.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
const Home = /* @__PURE__ */ _export_sfc(_sfc_main$11, [["ssrRender", _sfc_ssrRender$11]]);
function getKnowledgeList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/list", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getKnowledgeHistory(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/" + id + "/library").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getKnowledgeImage(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/" + id + "/image/docs/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
function getKnowledge(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/" + id + "/get").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function updateKnowledgeDocs(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/" + id + "/docs/update", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeKnowledge(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/knowledge/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function getKnowledgeTypes() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/type/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
function getKnowledgeAgency() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/agency/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
function getEmployeeList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/list", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getEmployee(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function updateEmployee(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/" + id + "/update", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeEmployee(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/store", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getEmployeeNames() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/names").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
    });
  });
}
function getDepartments() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/department/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
    });
  });
}
function getProfessions() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/profession/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
    });
  });
}
function getStatus() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/employee/status/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
    });
  });
}
const _sfc_main$10 = {
  props: ["filters"],
  data() {
    return {
      employee_select: [],
      docs_type_list: [],
      departments: [],
      professions: [],
      employees: [],
      agency_list: [],
      groups: ["\u0434\u0430\u0442\u0430", "\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435"],
      position: 1,
      options: this.departments,
      filter: {
        date_approve: "",
        date_start: "",
        date: null,
        name: "",
        agency: "",
        contract_id: "",
        department: null,
        department_id: null,
        file_type_id: null,
        file_type: null,
        profession_id: null,
        group: "\u0434\u0430\u0442\u0430"
      }
    };
  },
  methods: {
    filterFn(val, update) {
      if (val === "") {
        update(() => {
          this.options = this.departments;
        });
        return;
      }
      update(() => {
        const needle = val.toLowerCase();
        this.options = this.departments.filter((v) => v.toLowerCase().indexOf(needle) > -1);
      });
    },
    async getEmployeeDepartments() {
      this.departments = await getDepartments();
    },
    async getEmployees() {
      this.employees = await getEmployeeNames();
    },
    async getEmployeeProfessions() {
      this.professions = await getProfessions();
    },
    getAgency() {
      Api.post("docs/agency/all").then((response) => {
        this.agency_list = response.data;
      });
    },
    getDocsType() {
      Api.post("docs/type/all").then((response) => {
        this.docs_type_list = response.data;
      });
    },
    setFilter() {
      let params = {};
      params.department_id = this.filter.department ? this.filter.department.id : null;
      params.profession_id = this.filter.profession ? this.filter.profession.id : null;
      params.file_type_id = this.filter.file_type ? this.filter.file_type.id : null;
      params.employee_id = this.filter.employee ? this.filter.employee.id : null;
      params.agency = this.filter.agency ? this.filter.agency.name : null;
      params.date = this.filter.date ? this.filter.date : null;
      params.contract_id = this.filter.contract_id ? this.filter.contract_id : "";
      this.$emitter.emit("main_filter_event", params);
    },
    resetFilter() {
      this.filter = {};
      this.$emitter.emit("main_filter_event", this.filter);
    }
  },
  created() {
    this.getAgency();
    this.getDocsType();
    this.getEmployeeDepartments();
    this.getEmployeeProfessions();
    this.getEmployees();
  }
};
function _sfc_ssrRender$10(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  if ($props.filters && $props.filters.length > 0) {
    _push(ssrRenderComponent(QForm, mergeProps({ id: "main_filter" }, _attrs), {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<div class="rows q-gutter-md"${_scopeId}><!--[-->`);
          ssrRenderList($props.filters, (el, i) => {
            _push2(`<!--[-->`);
            if (el === "name") {
              _push2(ssrRenderComponent(QInput, {
                "bottom-slots": "",
                modelValue: $data.filter.name,
                "onUpdate:modelValue": ($event) => $data.filter.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                dense: "",
                style: { "width": "290px" }
              }, {
                append: withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QIcon, {
                      name: "close",
                      onClick: ($event) => $data.filter.name = "",
                      class: "cursor-pointer"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QIcon, {
                        name: "close",
                        onClick: ($event) => $data.filter.name = "",
                        class: "cursor-pointer"
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "contract_id") {
              _push2(ssrRenderComponent(QInput, {
                "bottom-slots": "",
                modelValue: $data.filter.contract_id,
                "onUpdate:modelValue": ($event) => $data.filter.contract_id = $event,
                label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                dense: "",
                style: { "width": "290px" }
              }, {
                append: withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QIcon, {
                      name: "close",
                      onClick: ($event) => $data.filter.contract_id = "",
                      class: "cursor-pointer"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QIcon, {
                        name: "close",
                        onClick: ($event) => $data.filter.contract_id = "",
                        class: "cursor-pointer"
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "agency") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                modelValue: $data.filter.agency,
                "onUpdate:modelValue": ($event) => $data.filter.agency = $event,
                label: "\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
                clearable: "",
                style: { "width": "200px" },
                "model-value": $data.filter.agency,
                options: $data.agency_list,
                "option-value": (opt) => opt.name,
                "option-label": (opt) => opt.name
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "owner_department") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                "model-value": $data.filter.department,
                modelValue: $data.filter.department,
                "onUpdate:modelValue": ($event) => $data.filter.department = $event,
                "use-input": "",
                "hide-selected": "",
                "fill-input": "",
                "input-debounce": "0",
                options: $data.options,
                "option-value": "id",
                "option-label": "name",
                label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446",
                onFilter: $options.filterFn,
                style: { "width": "290px" }
              }, {
                "no-option": withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QItem, null, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                            default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` No results `);
                              } else {
                                return [
                                  createTextVNode(" No results ")
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" No results ")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "department") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                "model-value": $data.filter.department,
                modelValue: $data.filter.department,
                "onUpdate:modelValue": ($event) => $data.filter.department = $event,
                "use-input": "",
                "hide-selected": "",
                "fill-input": "",
                "input-debounce": "0",
                options: $data.options,
                "option-value": "id",
                "option-label": "name",
                label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                onFilter: $options.filterFn,
                style: { "width": "290px" }
              }, {
                "no-option": withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QItem, null, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                            default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` No results `);
                              } else {
                                return [
                                  createTextVNode(" No results ")
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" No results ")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "employee") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                "model-value": $data.filter.employee,
                modelValue: $data.filter.employee,
                "onUpdate:modelValue": ($event) => $data.filter.employee = $event,
                "use-input": "",
                "hide-selected": "",
                "fill-input": "",
                "input-debounce": "0",
                options: $data.employees,
                "option-value": "id",
                "option-label": "fullname",
                label: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
                onFilter: $options.filterFn,
                style: { "width": "290px" }
              }, {
                "no-option": withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QItem, null, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                            default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` No results `);
                              } else {
                                return [
                                  createTextVNode(" No results ")
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" No results ")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "profession") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                "model-value": $data.filter.profession,
                modelValue: $data.filter.profession,
                "onUpdate:modelValue": ($event) => $data.filter.profession = $event,
                "use-input": "",
                "hide-selected": "",
                "fill-input": "",
                "input-debounce": "0",
                options: $data.professions,
                "option-value": "id",
                "option-label": "name",
                label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C",
                onFilter: $options.filterFn,
                style: { "width": "290px" }
              }, {
                "no-option": withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QItem, null, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                            default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` No results `);
                              } else {
                                return [
                                  createTextVNode(" No results ")
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" No results ")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "docs") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                "model-value": $data.filter.file_type,
                modelValue: $data.filter.file_type,
                "onUpdate:modelValue": ($event) => $data.filter.file_type = $event,
                "use-input": "",
                "input-debounce": "0",
                label: "\u0422\u0438\u043F \u0412\u041D\u0414",
                options: $data.docs_type_list,
                onFilter: $options.filterFn,
                "option-value": "id",
                "option-label": "name",
                style: { "width": "220px" }
              }, {
                "no-option": withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(QItem, null, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                            default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 `);
                              } else {
                                return [
                                  createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "date_approve") {
              _push2(ssrRenderComponent(QInput, {
                modelValue: $data.filter.date_approve,
                "onUpdate:modelValue": ($event) => $data.filter.date_approve = $event,
                dense: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
                style: { "width": "116px" }
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "date_start") {
              _push2(ssrRenderComponent(QInput, {
                modelValue: $data.filter.date_start,
                "onUpdate:modelValue": ($event) => $data.filter.date_start = $event,
                dense: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443",
                style: { "width": "116px" }
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "date") {
              _push2(ssrRenderComponent(QInput, {
                modelValue: $data.filter.date,
                "onUpdate:modelValue": ($event) => $data.filter.date = $event,
                dense: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430",
                style: { "width": "116px" }
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (el === "group") {
              _push2(ssrRenderComponent(QSelect, {
                dense: "",
                modelValue: $data.filter.group,
                "onUpdate:modelValue": ($event) => $data.filter.group = $event,
                options: $data.groups,
                hint: "\u0413\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u043A\u0430",
                style: { "width": "200px" }
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--]-->`);
          });
          _push2(`<!--]--></div>`);
          _push2(ssrRenderComponent(QSeparator, { class: "q-mt-lg" }, null, _parent2, _scopeId));
          _push2(`<div class="q-pt-lg q-gutter-sm"${_scopeId}>`);
          _push2(ssrRenderComponent(QBtn, {
            class: "bg-success",
            "text-color": "white",
            size: "12px",
            onClick: ($event) => $options.setFilter()
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440`);
              } else {
                return [
                  createTextVNode("\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440")
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QBtn, {
            class: "bg-warning",
            "text-color": "white",
            size: "12px",
            onClick: ($event) => $options.resetFilter()
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440`);
              } else {
                return [
                  createTextVNode("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440")
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(`</div>`);
        } else {
          return [
            createVNode("div", { class: "rows q-gutter-md" }, [
              (openBlock(true), createBlock(Fragment, null, renderList($props.filters, (el, i) => {
                return openBlock(), createBlock(Fragment, { key: i }, [
                  el === "name" ? (openBlock(), createBlock(QInput, {
                    key: 0,
                    "bottom-slots": "",
                    modelValue: $data.filter.name,
                    "onUpdate:modelValue": ($event) => $data.filter.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                    dense: "",
                    style: { "width": "290px" }
                  }, {
                    append: withCtx(() => [
                      createVNode(QIcon, {
                        name: "close",
                        onClick: ($event) => $data.filter.name = "",
                        class: "cursor-pointer"
                      }, null, 8, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                  el === "contract_id" ? (openBlock(), createBlock(QInput, {
                    key: 1,
                    "bottom-slots": "",
                    modelValue: $data.filter.contract_id,
                    "onUpdate:modelValue": ($event) => $data.filter.contract_id = $event,
                    label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                    dense: "",
                    style: { "width": "290px" }
                  }, {
                    append: withCtx(() => [
                      createVNode(QIcon, {
                        name: "close",
                        onClick: ($event) => $data.filter.contract_id = "",
                        class: "cursor-pointer"
                      }, null, 8, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                  el === "agency" ? (openBlock(), createBlock(QSelect, {
                    key: 2,
                    dense: "",
                    modelValue: $data.filter.agency,
                    "onUpdate:modelValue": ($event) => $data.filter.agency = $event,
                    label: "\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
                    clearable: "",
                    style: { "width": "200px" },
                    "model-value": $data.filter.agency,
                    options: $data.agency_list,
                    "option-value": (opt) => opt.name,
                    "option-label": (opt) => opt.name
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "model-value", "options", "option-value", "option-label"])) : createCommentVNode("", true),
                  el === "owner_department" ? (openBlock(), createBlock(QSelect, {
                    key: 3,
                    dense: "",
                    "model-value": $data.filter.department,
                    modelValue: $data.filter.department,
                    "onUpdate:modelValue": ($event) => $data.filter.department = $event,
                    "use-input": "",
                    "hide-selected": "",
                    "fill-input": "",
                    "input-debounce": "0",
                    options: $data.options,
                    "option-value": "id",
                    "option-label": "name",
                    label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446",
                    onFilter: $options.filterFn,
                    style: { "width": "290px" }
                  }, {
                    "no-option": withCtx(() => [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model-value", "modelValue", "onUpdate:modelValue", "options", "onFilter"])) : createCommentVNode("", true),
                  el === "department" ? (openBlock(), createBlock(QSelect, {
                    key: 4,
                    dense: "",
                    "model-value": $data.filter.department,
                    modelValue: $data.filter.department,
                    "onUpdate:modelValue": ($event) => $data.filter.department = $event,
                    "use-input": "",
                    "hide-selected": "",
                    "fill-input": "",
                    "input-debounce": "0",
                    options: $data.options,
                    "option-value": "id",
                    "option-label": "name",
                    label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                    onFilter: $options.filterFn,
                    style: { "width": "290px" }
                  }, {
                    "no-option": withCtx(() => [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model-value", "modelValue", "onUpdate:modelValue", "options", "onFilter"])) : createCommentVNode("", true),
                  el === "employee" ? (openBlock(), createBlock(QSelect, {
                    key: 5,
                    dense: "",
                    "model-value": $data.filter.employee,
                    modelValue: $data.filter.employee,
                    "onUpdate:modelValue": ($event) => $data.filter.employee = $event,
                    "use-input": "",
                    "hide-selected": "",
                    "fill-input": "",
                    "input-debounce": "0",
                    options: $data.employees,
                    "option-value": "id",
                    "option-label": "fullname",
                    label: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
                    onFilter: $options.filterFn,
                    style: { "width": "290px" }
                  }, {
                    "no-option": withCtx(() => [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model-value", "modelValue", "onUpdate:modelValue", "options", "onFilter"])) : createCommentVNode("", true),
                  el === "profession" ? (openBlock(), createBlock(QSelect, {
                    key: 6,
                    dense: "",
                    "model-value": $data.filter.profession,
                    modelValue: $data.filter.profession,
                    "onUpdate:modelValue": ($event) => $data.filter.profession = $event,
                    "use-input": "",
                    "hide-selected": "",
                    "fill-input": "",
                    "input-debounce": "0",
                    options: $data.professions,
                    "option-value": "id",
                    "option-label": "name",
                    label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C",
                    onFilter: $options.filterFn,
                    style: { "width": "290px" }
                  }, {
                    "no-option": withCtx(() => [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" No results ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model-value", "modelValue", "onUpdate:modelValue", "options", "onFilter"])) : createCommentVNode("", true),
                  el === "docs" ? (openBlock(), createBlock(QSelect, {
                    key: 7,
                    dense: "",
                    "model-value": $data.filter.file_type,
                    modelValue: $data.filter.file_type,
                    "onUpdate:modelValue": ($event) => $data.filter.file_type = $event,
                    "use-input": "",
                    "input-debounce": "0",
                    label: "\u0422\u0438\u043F \u0412\u041D\u0414",
                    options: $data.docs_type_list,
                    onFilter: $options.filterFn,
                    "option-value": "id",
                    "option-label": "name",
                    style: { "width": "220px" }
                  }, {
                    "no-option": withCtx(() => [
                      createVNode(QItem, null, {
                        default: withCtx(() => [
                          createVNode(QItemSection, { class: "text-grey" }, {
                            default: withCtx(() => [
                              createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model-value", "modelValue", "onUpdate:modelValue", "options", "onFilter"])) : createCommentVNode("", true),
                  el === "date_approve" ? (openBlock(), createBlock(QInput, {
                    key: 8,
                    modelValue: $data.filter.date_approve,
                    "onUpdate:modelValue": ($event) => $data.filter.date_approve = $event,
                    dense: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
                    style: { "width": "116px" }
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                  el === "date_start" ? (openBlock(), createBlock(QInput, {
                    key: 9,
                    modelValue: $data.filter.date_start,
                    "onUpdate:modelValue": ($event) => $data.filter.date_start = $event,
                    dense: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443",
                    style: { "width": "116px" }
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                  el === "date" ? (openBlock(), createBlock(QInput, {
                    key: 10,
                    modelValue: $data.filter.date,
                    "onUpdate:modelValue": ($event) => $data.filter.date = $event,
                    dense: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430",
                    style: { "width": "116px" }
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                  el === "group" ? (openBlock(), createBlock(QSelect, {
                    key: 11,
                    dense: "",
                    modelValue: $data.filter.group,
                    "onUpdate:modelValue": ($event) => $data.filter.group = $event,
                    options: $data.groups,
                    hint: "\u0413\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u043A\u0430",
                    style: { "width": "200px" }
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : createCommentVNode("", true)
                ], 64);
              }), 128))
            ]),
            createVNode(QSeparator, { class: "q-mt-lg" }),
            createVNode("div", { class: "q-pt-lg q-gutter-sm" }, [
              createVNode(QBtn, {
                class: "bg-success",
                "text-color": "white",
                size: "12px",
                onClick: ($event) => $options.setFilter()
              }, {
                default: withCtx(() => [
                  createTextVNode("\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440")
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(QBtn, {
                class: "bg-warning",
                "text-color": "white",
                size: "12px",
                onClick: ($event) => $options.resetFilter()
              }, {
                default: withCtx(() => [
                  createTextVNode("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440")
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/MainFilter.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
const MainFilter = /* @__PURE__ */ _export_sfc(_sfc_main$10, [["ssrRender", _sfc_ssrRender$10]]);
const _sfc_main$$ = {
  data() {
    return {
      items: [],
      npa: {}
    };
  },
  methods: {
    getNPAList() {
      Api.post("npa/list").then((res) => {
        this.items = res.data;
      });
    },
    storeNPA() {
      Api.post("npa/store", this.npa).then(() => {
        this.getNPAList();
      });
    },
    removeNPA(id) {
      Api.post("npa/" + id + "/delete").then(() => {
        this.getNPAList();
      });
    }
  },
  mounted() {
    this.getNPAList();
  }
};
function _sfc_ssrRender$$(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "960px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0421\u0441\u044B\u043B\u043A\u0438 \u041D\u041F\u0410</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0421\u0441\u044B\u043B\u043A\u0438 \u041D\u041F\u0410"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QInput, {
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                modelValue: $data.npa.name,
                "onUpdate:modelValue": ($event) => $data.npa.name = $event
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                label: "\u0441\u0441\u044B\u043B\u043A\u0430 \u041D\u041F\u0410",
                modelValue: $data.npa.link,
                "onUpdate:modelValue": ($event) => $data.npa.link = $event
              }, null, _parent3, _scopeId2));
              _push3(`<div class="text-right q-mt-md"${_scopeId2}>`);
              _push3(ssrRenderComponent(QBtn, {
                color: "primary",
                onClick: ($event) => $options.storeNPA(),
                icon: "save",
                label: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode(QInput, {
                  label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                  modelValue: $data.npa.name,
                  "onUpdate:modelValue": ($event) => $data.npa.name = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  label: "\u0441\u0441\u044B\u043B\u043A\u0430 \u041D\u041F\u0410",
                  modelValue: $data.npa.link,
                  "onUpdate:modelValue": ($event) => $data.npa.link = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode("div", { class: "text-right q-mt-md" }, [
                  createVNode(QBtn, {
                    color: "primary",
                    onClick: ($event) => $options.storeNPA(),
                    icon: "save",
                    label: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
                  }, null, 8, ["onClick"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        if ($data.items.length > 0) {
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<!--[-->`);
                ssrRenderList($data.items, (item, i) => {
                  _push3(`<div class="mb-2"${_scopeId2}>`);
                  _push3(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent3, _scopeId2));
                  _push3(`<a${ssrRenderAttr("href", item.link)} target="_blank"${_scopeId2}>${ssrInterpolate(i + 1)}) ${ssrInterpolate(item.name)}</a>`);
                  _push3(ssrRenderComponent(QBtn, {
                    round: "",
                    size: "xs",
                    color: "red",
                    class: "q-ml-md",
                    onClick: ($event) => $options.removeNPA(item.id),
                    icon: "delete"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div>`);
                });
                _push3(`<!--]-->`);
              } else {
                return [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, i) => {
                    return openBlock(), createBlock("div", {
                      key: i,
                      class: "mb-2"
                    }, [
                      createVNode(QSeparator, { class: "q-my-sm" }),
                      createVNode("a", {
                        href: item.link,
                        target: "_blank"
                      }, toDisplayString(i + 1) + ") " + toDisplayString(item.name), 9, ["href"]),
                      createVNode(QBtn, {
                        round: "",
                        size: "xs",
                        color: "red",
                        class: "q-ml-md",
                        onClick: ($event) => $options.removeNPA(item.id),
                        icon: "delete"
                      }, null, 8, ["onClick"])
                    ]);
                  }), 128))
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0421\u0441\u044B\u043B\u043A\u0438 \u041D\u041F\u0410"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QInput, {
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                modelValue: $data.npa.name,
                "onUpdate:modelValue": ($event) => $data.npa.name = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              createVNode(QInput, {
                label: "\u0441\u0441\u044B\u043B\u043A\u0430 \u041D\u041F\u0410",
                modelValue: $data.npa.link,
                "onUpdate:modelValue": ($event) => $data.npa.link = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              createVNode("div", { class: "text-right q-mt-md" }, [
                createVNode(QBtn, {
                  color: "primary",
                  onClick: ($event) => $options.storeNPA(),
                  icon: "save",
                  label: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
                }, null, 8, ["onClick"])
              ])
            ]),
            _: 1
          }),
          $data.items.length > 0 ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
            default: withCtx(() => [
              (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, i) => {
                return openBlock(), createBlock("div", {
                  key: i,
                  class: "mb-2"
                }, [
                  createVNode(QSeparator, { class: "q-my-sm" }),
                  createVNode("a", {
                    href: item.link,
                    target: "_blank"
                  }, toDisplayString(i + 1) + ") " + toDisplayString(item.name), 9, ["href"]),
                  createVNode(QBtn, {
                    round: "",
                    size: "xs",
                    color: "red",
                    class: "q-ml-md",
                    onClick: ($event) => $options.removeNPA(item.id),
                    icon: "delete"
                  }, null, 8, ["onClick"])
                ]);
              }), 128))
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$$ = _sfc_main$$.setup;
_sfc_main$$.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/NpaForm.vue");
  return _sfc_setup$$ ? _sfc_setup$$(props, ctx) : void 0;
};
const NpaForm = /* @__PURE__ */ _export_sfc(_sfc_main$$, [["ssrRender", _sfc_ssrRender$$]]);
const _sfc_main$_ = {
  props: ["item"],
  data() {
    return {
      items: []
    };
  },
  methods: {
    getList() {
      getKnowledgeTypes().then((response) => {
        this.items = response;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$_(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $props.item,
    "onUpdate:modelValue": ($event) => $props.item = $event,
    options: $data.items,
    "option-value": "id",
    "option-label": (item) => item.name,
    label: "\u0422\u0438\u043F \u0412\u041D\u0414"
  }, _attrs), null, _parent));
}
const _sfc_setup$_ = _sfc_main$_.setup;
_sfc_main$_.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectTypeKnowledge.vue");
  return _sfc_setup$_ ? _sfc_setup$_(props, ctx) : void 0;
};
const SelectTypeKnowledge = /* @__PURE__ */ _export_sfc(_sfc_main$_, [["ssrRender", _sfc_ssrRender$_]]);
const _sfc_main$Z = {
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      items: []
    };
  },
  methods: {
    async getList() {
      await getKnowledgeAgency().then((response) => {
        this.items = response;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$Z(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    label: "\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
    clearable: "",
    options: $data.items,
    "option-value": (opt) => opt.name,
    "option-label": (opt) => opt.name
  }, _attrs), null, _parent));
}
const _sfc_setup$Z = _sfc_main$Z.setup;
_sfc_main$Z.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectAgency.vue");
  return _sfc_setup$Z ? _sfc_setup$Z(props, ctx) : void 0;
};
const SelectAgency = /* @__PURE__ */ _export_sfc(_sfc_main$Z, [["ssrRender", _sfc_ssrRender$Z]]);
const _sfc_main$Y = {
  props: ["label"],
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      items: []
    };
  },
  methods: {
    async getList() {
      await getDepartments().then((response) => {
        this.items = response;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$Y(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    options: $data.items,
    "option-value": "id",
    "option-label": "name",
    label: $props.label
  }, _attrs), null, _parent));
}
const _sfc_setup$Y = _sfc_main$Y.setup;
_sfc_main$Y.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectDepartment.vue");
  return _sfc_setup$Y ? _sfc_setup$Y(props, ctx) : void 0;
};
const SelectDepartment = /* @__PURE__ */ _export_sfc(_sfc_main$Y, [["ssrRender", _sfc_ssrRender$Y]]);
const _sfc_main$X = {
  components: { SelectAgency, SelectTypeKnowledge, SelectDepartment },
  data() {
    return {
      item: {},
      errors: [],
      types: [],
      showBanner: false,
      btnLoading: false
    };
  },
  methods: {
    storeData() {
      this.showBanner = false;
      this.item.department_id = this.item.department ? this.item.department.id : null;
      this.item.agency_name = this.item.agency ? this.item.agency.name : null;
      this.item.file_type_id = this.item.type ? this.item.type.id : null;
      storeKnowledge(this.item).then((response) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
        emitter.emit("knowledge_form_dialog");
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => {
      });
    }
  }
};
function _sfc_ssrRender$X(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_type_knowledge = resolveComponent("select-type-knowledge");
  const _component_select_agency = resolveComponent("select-agency");
  const _component_select_department = resolveComponent("select-department");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439 (\u0412\u041D\u0414)</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439 (\u0412\u041D\u0414)"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.name,
                "onUpdate:modelValue": ($event) => $data.item.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_type_knowledge, {
                modelValue: $data.item.type,
                "onUpdate:modelValue": ($event) => $data.item.type = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_agency, {
                modelValue: $data.item.agency,
                "onUpdate:modelValue": ($event) => $data.item.agency = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_approve,
                "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_start,
                "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_department, {
                modelValue: $data.item.department,
                "onUpdate:modelValue": ($event) => $data.item.department = $event,
                label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.static_file,
                "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.dynamic,
                "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.name,
                      "onUpdate:modelValue": ($event) => $data.item.name = $event,
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_type_knowledge, {
                      modelValue: $data.item.type,
                      "onUpdate:modelValue": ($event) => $data.item.type = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_agency, {
                      modelValue: $data.item.agency,
                      "onUpdate:modelValue": ($event) => $data.item.agency = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_approve,
                      "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_start,
                      "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_department, {
                      modelValue: $data.item.department,
                      "onUpdate:modelValue": ($event) => $data.item.department = $event,
                      label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.static_file,
                      "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                      label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.dynamic,
                      "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                      label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              _push3(ssrRenderComponent(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.btnLoading
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  createVNode(QBtn, {
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439 (\u0412\u041D\u0414)"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.name,
                    "onUpdate:modelValue": ($event) => $data.item.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_type_knowledge, {
                    modelValue: $data.item.type,
                    "onUpdate:modelValue": ($event) => $data.item.type = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_agency, {
                    modelValue: $data.item.agency,
                    "onUpdate:modelValue": ($event) => $data.item.agency = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_approve,
                    "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_start,
                    "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_department, {
                    modelValue: $data.item.department,
                    "onUpdate:modelValue": ($event) => $data.item.department = $event,
                    label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.static_file,
                    "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                    label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.dynamic,
                    "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                    label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QSpace),
              createVNode("div", { class: "q-gutter-sm" }, [
                createVNode(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$X = _sfc_main$X.setup;
_sfc_main$X.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/knowledge/KnowledgeForm.vue");
  return _sfc_setup$X ? _sfc_setup$X(props, ctx) : void 0;
};
const KnowledgeForm = /* @__PURE__ */ _export_sfc(_sfc_main$X, [["ssrRender", _sfc_ssrRender$X]]);
const _sfc_main$W = {
  components: { SelectAgency, SelectTypeKnowledge, SelectDepartment },
  props: ["id"],
  data() {
    return {
      item: {},
      btnLoading: false
    };
  },
  methods: {
    storeData() {
      let params = this.item;
      params.department_id = this.item.department ? this.item.department.id : null;
      params.agency = this.item.agency ? this.item.agency.name : null;
      updateKnowledgeDocs(this.id, this.item).then((res) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
        this.$emitter.emit("knowledge_docs_update_dialog");
      });
    }
  }
};
function _sfc_ssrRender$W(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_agency = resolveComponent("select-agency");
  const _component_select_department = resolveComponent("select-department");
  _push(ssrRenderComponent(QCard, _attrs, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430</div>`);
              _push3(ssrRenderComponent(QBanner, {
                dense: "",
                class: "bg-yellow-1"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(` -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F `);
                  } else {
                    return [
                      createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"),
                createVNode(QBanner, {
                  dense: "",
                  class: "bg-yellow-1"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md q-gutter-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_agency, {
                modelValue: $data.item.agency,
                "onUpdate:modelValue": ($event) => $data.item.agency = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_approve,
                "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_start,
                "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_department, {
                modelValue: $data.item.department,
                "onUpdate:modelValue": ($event) => $data.item.department = $event,
                label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.static_file,
                "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.dynamic,
                "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_agency, {
                      modelValue: $data.item.agency,
                      "onUpdate:modelValue": ($event) => $data.item.agency = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_approve,
                      "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_start,
                      "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_department, {
                      modelValue: $data.item.department,
                      "onUpdate:modelValue": ($event) => $data.item.department = $event,
                      label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.static_file,
                      "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                      label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.dynamic,
                      "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                      label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardActions, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.btnLoading
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                flat: "",
                label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                color: "primary"
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"]),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"),
              createVNode(QBanner, {
                dense: "",
                class: "bg-yellow-1"
              }, {
                default: withCtx(() => [
                  createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_agency, {
                    modelValue: $data.item.agency,
                    "onUpdate:modelValue": ($event) => $data.item.agency = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_approve,
                    "onUpdate:modelValue": ($event) => $data.item.date_approve = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_start,
                    "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_department, {
                    modelValue: $data.item.department,
                    "onUpdate:modelValue": ($event) => $data.item.department = $event,
                    label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.static_file,
                    "onUpdate:modelValue": ($event) => $data.item.static_file = $event,
                    label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.dynamic,
                    "onUpdate:modelValue": ($event) => $data.item.dynamic = $event,
                    label: "\u0414\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardActions, null, {
            default: withCtx(() => [
              createVNode(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.btnLoading
              }, null, 8, ["onClick", "loading"]),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                flat: "",
                label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                color: "primary"
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$W = _sfc_main$W.setup;
_sfc_main$W.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/knowledge/KnowledgeUpload.vue");
  return _sfc_setup$W ? _sfc_setup$W(props, ctx) : void 0;
};
const KnowledgeUpload = /* @__PURE__ */ _export_sfc(_sfc_main$W, [["ssrRender", _sfc_ssrRender$W]]);
const _sfc_main$V = {
  props: ["id"],
  components: { KnowledgeUpload, KnowledgeForm },
  data() {
    return {
      showPdfDialog: false,
      maximizedToggle: false,
      showEditDialog: false,
      isLoad: true,
      item: {},
      history: [],
      viewers: []
    };
  },
  methods: {
    showEdit() {
      this.showEditDialog = true;
      this.$emitter.emit("knowledge_dialog");
    },
    getData() {
      getKnowledge(this.id).then((res) => {
        this.item = res.docs;
        this.viewers = res.viewers;
      }).finally(() => {
        this.isLoad = false;
      });
      getKnowledgeHistory(this.id).then((res) => {
        this.history = res;
      });
    }
  },
  created() {
    this.getData();
  },
  mounted() {
    this.$emitter.on("knowledge_docs_update_dialog", () => {
      this.showEditDialog = false;
      this.getData();
    });
  }
};
function _sfc_ssrRender$V(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_knowledge_upload = resolveComponent("knowledge-upload");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    style: { "width": "1200px", "max-width": "80%" },
    id: "knowledge_card"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if (!$data.isLoad) {
          _push2(`<!--[-->`);
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="text-h6"${_scopeId2}>\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B</div>`);
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, mergeProps({
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode("div", { class: "text-h6" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardSection, {
            style: { "max-height": "80vh", "height": "100%" },
            class: "scroll flex justify-between"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="q-gutter-md" style="${ssrRenderStyle({ "max-width": "700px", "width": "50%" })}"${_scopeId2}><div class="text-h6"${_scopeId2}><a href="#"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($data.item.name)}</b></a></div><div${_scopeId2}><b${_scopeId2}>${ssrInterpolate($data.item.file_type ? $data.item.file_type.name : "")}</b></div><div${_scopeId2}>\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file[0].department.name : "")}</b></div><div${_scopeId2}>\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file[0].agency : "")}</b></div><div${_scopeId2}>\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file[0].date_approve : "")}</b></div><div${_scopeId2}>\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file[0].date_start : "")}</b></div></div>`);
                if ($data.history.length > 0) {
                  _push3(`<div class="q-gutter-md" style="${ssrRenderStyle({ "max-width": "700px", "width": "50%" })}"${_scopeId2}><div class="q-gutter-md"${_scopeId2}><div class="text-subtitle1"${_scopeId2}>\u0418\u0441\u0442\u043E\u0440\u0438\u044F</div><div class="text-subtitle2"${_scopeId2}><!--[-->`);
                  ssrRenderList($data.history, (el, index2) => {
                    _push3(ssrRenderComponent(QChip, {
                      class: "custom",
                      key: index2
                    }, {
                      default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<a href="#"${_scopeId3}><b${_scopeId3}>${ssrInterpolate(el.name)} \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 ${ssrInterpolate(el.date_start)}</b></a>`);
                        } else {
                          return [
                            createVNode("a", { href: "#" }, [
                              createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString(el.date_start), 1)
                            ])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  });
                  _push3(`<!--]--></div></div>`);
                  _push3(ssrRenderComponent(QSeparator, null, null, _parent3, _scopeId2));
                  if ($data.viewers.length > 0) {
                    _push3(`<div class="q-gutter-md"${_scopeId2}><div class="text-subtitle1"${_scopeId2}>\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435</div><div class="text-caption"${_scopeId2}><!--[-->`);
                    ssrRenderList($data.viewers, (employee, i) => {
                      _push3(ssrRenderComponent(QChip, {
                        class: "custom",
                        size: "12px",
                        key: i
                      }, {
                        default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(employee.fullname)}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(employee.fullname), 1)
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    });
                    _push3(`<!--]--></div></div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`</div>`);
                } else {
                  _push3(`<!---->`);
                }
              } else {
                return [
                  createVNode("div", {
                    class: "q-gutter-md",
                    style: { "max-width": "700px", "width": "50%" }
                  }, [
                    createVNode("div", { class: "text-h6" }, [
                      createVNode("a", { href: "#" }, [
                        createVNode("b", null, toDisplayString($data.item.name), 1)
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("b", null, toDisplayString($data.item.file_type ? $data.item.file_type.name : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446: "),
                      createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].department.name : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: "),
                      createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].agency : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: "),
                      createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].date_approve : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443: "),
                      createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].date_start : ""), 1)
                    ])
                  ]),
                  $data.history.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "q-gutter-md",
                    style: { "max-width": "700px", "width": "50%" }
                  }, [
                    createVNode("div", { class: "q-gutter-md" }, [
                      createVNode("div", { class: "text-subtitle1" }, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"),
                      createVNode("div", { class: "text-subtitle2" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.history, (el, index2) => {
                          return openBlock(), createBlock(QChip, {
                            class: "custom",
                            key: index2
                          }, {
                            default: withCtx(() => [
                              createVNode("a", { href: "#" }, [
                                createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString(el.date_start), 1)
                              ])
                            ]),
                            _: 2
                          }, 1024);
                        }), 128))
                      ])
                    ]),
                    createVNode(QSeparator),
                    $data.viewers.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "q-gutter-md"
                    }, [
                      createVNode("div", { class: "text-subtitle1" }, "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435"),
                      createVNode("div", { class: "text-caption" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.viewers, (employee, i) => {
                          return openBlock(), createBlock(QChip, {
                            class: "custom",
                            size: "12px",
                            key: i
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(employee.fullname), 1)
                            ]),
                            _: 2
                          }, 1024);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true)
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardActions, { align: "right" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QBtn, {
                  icon: "upload",
                  color: "primary",
                  onClick: ($event) => $options.showEdit()
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442`);
                    } else {
                      return [
                        createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, mergeProps({
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QBtn, {
                    icon: "upload",
                    color: "primary",
                    onClick: ($event) => $options.showEdit()
                  }, {
                    default: withCtx(() => [
                      createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    flat: "",
                    label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    color: "primary"
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(`<!--]-->`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<div class="text-center"${_scopeId}>`);
        if ($data.isLoad) {
          _push2(ssrRenderComponent(QCircularProgress, {
            indeterminate: "",
            rounded: "",
            size: "50px",
            color: "secondary",
            class: "q-ma-md"
          }, null, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div>`);
      } else {
        return [
          !$data.isLoad ? (openBlock(), createBlock(Fragment, { key: 0 }, [
            createVNode(QCardSection, { class: "row items-center" }, {
              default: withCtx(() => [
                createVNode("div", { class: "text-h6" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ]),
              _: 1
            }),
            createVNode(QSeparator),
            createVNode(QCardSection, {
              style: { "max-height": "80vh", "height": "100%" },
              class: "scroll flex justify-between"
            }, {
              default: withCtx(() => [
                createVNode("div", {
                  class: "q-gutter-md",
                  style: { "max-width": "700px", "width": "50%" }
                }, [
                  createVNode("div", { class: "text-h6" }, [
                    createVNode("a", { href: "#" }, [
                      createVNode("b", null, toDisplayString($data.item.name), 1)
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("b", null, toDisplayString($data.item.file_type ? $data.item.file_type.name : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].department.name : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u041E\u0440\u0433\u0430\u043D \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].agency : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].date_approve : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file[0].date_start : ""), 1)
                  ])
                ]),
                $data.history.length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "q-gutter-md",
                  style: { "max-width": "700px", "width": "50%" }
                }, [
                  createVNode("div", { class: "q-gutter-md" }, [
                    createVNode("div", { class: "text-subtitle1" }, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"),
                    createVNode("div", { class: "text-subtitle2" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.history, (el, index2) => {
                        return openBlock(), createBlock(QChip, {
                          class: "custom",
                          key: index2
                        }, {
                          default: withCtx(() => [
                            createVNode("a", { href: "#" }, [
                              createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString(el.date_start), 1)
                            ])
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ])
                  ]),
                  createVNode(QSeparator),
                  $data.viewers.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "q-gutter-md"
                  }, [
                    createVNode("div", { class: "text-subtitle1" }, "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435"),
                    createVNode("div", { class: "text-caption" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.viewers, (employee, i) => {
                        return openBlock(), createBlock(QChip, {
                          class: "custom",
                          size: "12px",
                          key: i
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(employee.fullname), 1)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
              ]),
              _: 1
            }),
            createVNode(QSeparator),
            createVNode(QCardActions, { align: "right" }, {
              default: withCtx(() => [
                createVNode(QBtn, {
                  icon: "upload",
                  color: "primary",
                  onClick: ($event) => $options.showEdit()
                }, {
                  default: withCtx(() => [
                    createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, null, 512), [
                  [ClosePopup]
                ])
              ]),
              _: 1
            })
          ], 64)) : createCommentVNode("", true),
          createVNode("div", { class: "text-center" }, [
            $data.isLoad ? (openBlock(), createBlock(QCircularProgress, {
              key: 0,
              indeterminate: "",
              rounded: "",
              size: "50px",
              color: "secondary",
              class: "q-ma-md"
            })) : createCommentVNode("", true)
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.showPdfDialog,
    "onUpdate:modelValue": ($event) => $data.showPdfDialog = $event,
    maximized: $data.maximizedToggle,
    "transition-show": "slide-up",
    "transition-hide": "slide-down"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.isLoad) {
          _push2(ssrRenderComponent(QCard, { class: "bg-primary text-white" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QBar, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        icon: "minimize",
                        onClick: ($event) => $data.maximizedToggle = false,
                        disable: !$data.maximizedToggle
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            if ($data.maximizedToggle) {
                              _push5(ssrRenderComponent(QTooltip, { class: "bg-white text-primary" }, {
                                default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                  if (_push6) {
                                    _push6(`Minimize`);
                                  } else {
                                    return [
                                      createTextVNode("Minimize")
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent5, _scopeId4));
                            } else {
                              _push5(`<!---->`);
                            }
                          } else {
                            return [
                              $data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                                key: 0,
                                class: "bg-white text-primary"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode("Minimize")
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        icon: "crop_square",
                        onClick: ($event) => $data.maximizedToggle = true,
                        disable: $data.maximizedToggle
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            if (!$data.maximizedToggle) {
                              _push5(ssrRenderComponent(QTooltip, { class: "bg-white text-primary" }, {
                                default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                  if (_push6) {
                                    _push6(`Maximize`);
                                  } else {
                                    return [
                                      createTextVNode("Maximize")
                                    ];
                                  }
                                }),
                                _: 1
                              }, _parent5, _scopeId4));
                            } else {
                              _push5(`<!---->`);
                            }
                          } else {
                            return [
                              !$data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                                key: 0,
                                class: "bg-white text-primary"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode("Maximize")
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QBtn, mergeProps({
                        dense: "",
                        flat: "",
                        icon: "close"
                      }, ssrGetDirectiveProps(_ctx, ClosePopup)), {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QTooltip, { class: "bg-white text-primary" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`Close`);
                                } else {
                                  return [
                                    createTextVNode("Close")
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QTooltip, { class: "bg-white text-primary" }, {
                                default: withCtx(() => [
                                  createTextVNode("Close")
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QSpace),
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          icon: "minimize",
                          onClick: ($event) => $data.maximizedToggle = false,
                          disable: !$data.maximizedToggle
                        }, {
                          default: withCtx(() => [
                            $data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                              key: 0,
                              class: "bg-white text-primary"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("Minimize")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 1
                        }, 8, ["onClick", "disable"]),
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          icon: "crop_square",
                          onClick: ($event) => $data.maximizedToggle = true,
                          disable: $data.maximizedToggle
                        }, {
                          default: withCtx(() => [
                            !$data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                              key: 0,
                              class: "bg-white text-primary"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("Maximize")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 1
                        }, 8, ["onClick", "disable"]),
                        withDirectives((openBlock(), createBlock(QBtn, {
                          dense: "",
                          flat: "",
                          icon: "close"
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, { class: "bg-white text-primary" }, {
                              default: withCtx(() => [
                                createTextVNode("Close")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })), [
                          [ClosePopup]
                        ])
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QCardSection, {
                  class: "q-pt-none scroll",
                  style: { "height": "90vh" }
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<div class="pdf-iframe"${_scopeId3}><iframe src="/storage/uploads/docs/regulation/document.pdf"${_scopeId3}></iframe></div>`);
                    } else {
                      return [
                        createVNode("div", { class: "pdf-iframe" }, [
                          createVNode("iframe", { src: "/storage/uploads/docs/regulation/document.pdf" })
                        ])
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QBar, null, {
                    default: withCtx(() => [
                      createVNode(QSpace),
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        icon: "minimize",
                        onClick: ($event) => $data.maximizedToggle = false,
                        disable: !$data.maximizedToggle
                      }, {
                        default: withCtx(() => [
                          $data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                            key: 0,
                            class: "bg-white text-primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("Minimize")
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["onClick", "disable"]),
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        icon: "crop_square",
                        onClick: ($event) => $data.maximizedToggle = true,
                        disable: $data.maximizedToggle
                      }, {
                        default: withCtx(() => [
                          !$data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                            key: 0,
                            class: "bg-white text-primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("Maximize")
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["onClick", "disable"]),
                      withDirectives((openBlock(), createBlock(QBtn, {
                        dense: "",
                        flat: "",
                        icon: "close"
                      }, {
                        default: withCtx(() => [
                          createVNode(QTooltip, { class: "bg-white text-primary" }, {
                            default: withCtx(() => [
                              createTextVNode("Close")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })), [
                        [ClosePopup]
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(QCardSection, {
                    class: "q-pt-none scroll",
                    style: { "height": "90vh" }
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "pdf-iframe" }, [
                        createVNode("iframe", { src: "/storage/uploads/docs/regulation/document.pdf" })
                      ])
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          $data.isLoad ? (openBlock(), createBlock(QCard, {
            key: 0,
            class: "bg-primary text-white"
          }, {
            default: withCtx(() => [
              createVNode(QBar, null, {
                default: withCtx(() => [
                  createVNode(QSpace),
                  createVNode(QBtn, {
                    dense: "",
                    flat: "",
                    icon: "minimize",
                    onClick: ($event) => $data.maximizedToggle = false,
                    disable: !$data.maximizedToggle
                  }, {
                    default: withCtx(() => [
                      $data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                        key: 0,
                        class: "bg-white text-primary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Minimize")
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disable"]),
                  createVNode(QBtn, {
                    dense: "",
                    flat: "",
                    icon: "crop_square",
                    onClick: ($event) => $data.maximizedToggle = true,
                    disable: $data.maximizedToggle
                  }, {
                    default: withCtx(() => [
                      !$data.maximizedToggle ? (openBlock(), createBlock(QTooltip, {
                        key: 0,
                        class: "bg-white text-primary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Maximize")
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disable"]),
                  withDirectives((openBlock(), createBlock(QBtn, {
                    dense: "",
                    flat: "",
                    icon: "close"
                  }, {
                    default: withCtx(() => [
                      createVNode(QTooltip, { class: "bg-white text-primary" }, {
                        default: withCtx(() => [
                          createTextVNode("Close")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, {
                class: "q-pt-none scroll",
                style: { "height": "90vh" }
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "pdf-iframe" }, [
                    createVNode("iframe", { src: "/storage/uploads/docs/regulation/document.pdf" })
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.showEditDialog,
    "onUpdate:modelValue": ($event) => $data.showEditDialog = $event,
    "transition-show": "slide-up",
    "transition-hide": "slide-down"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_knowledge_upload, { id: $props.id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_knowledge_upload, { id: $props.id }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$V = _sfc_main$V.setup;
_sfc_main$V.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/knowledge/KnowledgeDetail.vue");
  return _sfc_setup$V ? _sfc_setup$V(props, ctx) : void 0;
};
const KnowledgeDetail = /* @__PURE__ */ _export_sfc(_sfc_main$V, [["ssrRender", _sfc_ssrRender$V]]);
const _sfc_main$U = {
  components: {
    KnowledgeDetail,
    KnowledgeForm,
    MainFilter,
    NpaForm
  },
  data() {
    return {
      columns: ["-", "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435", "\u0422\u0438\u043F", "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446", "\u041E\u0440\u0433\u0430\u043D \u0423\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F", "\u0414\u0430\u0442\u0430 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F", "\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443"],
      filters: ["name", "agency", "owner_department", "docs", "date_approve", "date_start"],
      items: [],
      images: [],
      params: {},
      page: 1,
      totalPage: 1,
      knowledge_id: null,
      isLoad: true,
      dialogNpa: false,
      dialogAdd: false,
      dialogShow: false,
      docsShowDialog: false
    };
  },
  methods: {
    showItemDialog(value) {
      this.dialogShow = true;
      this.knowledge_id = value;
      this.playInterfaceAudio();
    },
    getList() {
      this.items = [];
      this.params.page = this.page;
      getKnowledgeList(this.params).then((response) => {
        this.items = response.data;
        this.totalPage = response.meta.last_page;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    getFilter() {
      this.$emitter.on("main_filter_event", (filter) => {
        this.params = filter;
        this.params.page = this.page;
        this.getList();
      });
    },
    getDocsImage(id) {
      this.images = [];
      getKnowledgeImage(id).then((response) => {
        response.path.forEach((el) => {
          this.images.push(el.data);
          if (this.images.length > 0) {
            this.docsShowDialog = true;
          }
        });
      });
    },
    playInterfaceAudio() {
    }
  },
  mounted() {
    this.$emitter.on("knowledge_form_dialog", () => {
      this.dialogAdd = false;
      this.getList();
    });
    this.getList();
    this.getFilter();
  }
};
function _sfc_ssrRender$U(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_main_filter = resolveComponent("main-filter");
  const _component_npa_form = resolveComponent("npa-form");
  const _component_knowledge_form = resolveComponent("knowledge-form");
  const _component_knowledge_detail = resolveComponent("knowledge-detail");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    rounded: "",
    color: "purple",
    label: "\u0421\u0441\u044B\u043B\u043A\u0438 \u041D\u041F\u0410",
    icon: "information",
    onClick: ($event) => $data.dialogNpa = true
  }, null, _parent));
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $data.dialogAdd = true
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(_component_main_filter, { filters: $data.filters }, null, _parent));
  _push(ssrRenderComponent(QMarkupTable, {
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><!--[-->`);
        ssrRenderList($data.columns, (column) => {
          _push2(`<th class="text-left"${_scopeId}><span class="text-subtitle2"${_scopeId}>${ssrInterpolate(column)}</span></th>`);
        });
        _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item) => {
          _push2(`<tr${_scopeId}><td style="${ssrRenderStyle({ "width": "60px" })}"${_scopeId}>`);
          _push2(ssrRenderComponent(QBtn, {
            color: "primary",
            icon: "edit",
            round: "",
            size: "xs",
            onClick: ($event) => $options.showItemDialog(item.id)
          }, null, _parent2, _scopeId));
          _push2(`</td><td class="text-left"${_scopeId}><span class="cursor-pointer"${_scopeId}>`);
          _push2(ssrRenderComponent(QIcon, { name: "description" }, null, _parent2, _scopeId));
          _push2(` ${ssrInterpolate(item.name)}</span></td><td class="text-left"${_scopeId}>${ssrInterpolate(item.file_type ? item.file_type.name : "-")}</td><td class="text-left"${_scopeId}><span${_scopeId}>${ssrInterpolate(item.file[0] ? item.file[0].department ? item.file[0].department.name : "" : "-")}</span></td><td class="text-left"${_scopeId}>`);
          if (item.file[0]) {
            _push2(`<span${_scopeId}>${ssrInterpolate(item.file[0].agency)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</td><td class="text-left"${_scopeId}>`);
          if (item.file[0]) {
            _push2(`<span${_scopeId}>${ssrInterpolate(item.file[0].date_approve)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</td><td class="text-left"${_scopeId}>`);
          if (item.file[0]) {
            _push2(`<span${_scopeId}>${ssrInterpolate(item.file[0].date_start)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.columns, (column) => {
                return openBlock(), createBlock("th", { class: "text-left" }, [
                  createVNode("span", { class: "text-subtitle2" }, toDisplayString(column), 1)
                ]);
              }), 256))
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
              return openBlock(), createBlock("tr", null, [
                createVNode("td", { style: { "width": "60px" } }, [
                  createVNode(QBtn, {
                    color: "primary",
                    icon: "edit",
                    round: "",
                    size: "xs",
                    onClick: ($event) => $options.showItemDialog(item.id)
                  }, null, 8, ["onClick"])
                ]),
                createVNode("td", { class: "text-left" }, [
                  createVNode("span", {
                    class: "cursor-pointer",
                    onClick: ($event) => $options.getDocsImage(item.id)
                  }, [
                    createVNode(QIcon, { name: "description" }),
                    createTextVNode(" " + toDisplayString(item.name), 1)
                  ], 8, ["onClick"])
                ]),
                createVNode("td", { class: "text-left" }, toDisplayString(item.file_type ? item.file_type.name : "-"), 1),
                createVNode("td", { class: "text-left" }, [
                  createVNode("span", null, toDisplayString(item.file[0] ? item.file[0].department ? item.file[0].department.name : "" : "-"), 1)
                ]),
                createVNode("td", { class: "text-left" }, [
                  item.file[0] ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.file[0].agency), 1)) : createCommentVNode("", true)
                ]),
                createVNode("td", { class: "text-left" }, [
                  item.file[0] ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.file[0].date_approve), 1)) : createCommentVNode("", true)
                ]),
                createVNode("td", { class: "text-left" }, [
                  item.file[0] ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.file[0].date_start), 1)) : createCommentVNode("", true)
                ])
              ]);
            }), 256))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="row justify-center q-mt-md">`);
  _push(ssrRenderComponent(QPagination, {
    min: 1,
    max: $data.totalPage,
    color: "grey-8",
    onClick: ($event) => $options.getList(),
    modelValue: $data.page,
    "onUpdate:modelValue": ($event) => $data.page = $event
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogNpa,
    "onUpdate:modelValue": ($event) => $data.dialogNpa = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_npa_form, null, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_npa_form)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAdd,
    "onUpdate:modelValue": ($event) => $data.dialogAdd = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_knowledge_form, null, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_knowledge_form)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShow,
    "onUpdate:modelValue": ($event) => $data.dialogShow = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_knowledge_detail, { id: $data.knowledge_id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_knowledge_detail, { id: $data.knowledge_id }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.docsShowDialog,
    "onUpdate:modelValue": ($event) => $data.docsShowDialog = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div class="text-h6"${_scopeId3}>\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B</div>`);
                    _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QBtn, mergeProps({
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode("div", { class: "text-h6" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"),
                      createVNode(QSpace),
                      withDirectives(createVNode(QBtn, {
                        icon: "close",
                        flat: "",
                        round: "",
                        dense: ""
                      }, null, 512), [
                        [ClosePopup]
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, {
                style: { "max-height": "80vh", "height": "100%" },
                class: "scroll"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<!--[-->`);
                    ssrRenderList($data.images, (el, index2) => {
                      _push4(`<div style="${ssrRenderStyle("background-image: url(" + el + "); background-size: contain; background-repeat:no-repeat; height: 1180px ")}" class="docs_image"${_scopeId3}></div>`);
                    });
                    _push4(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.images, (el, index2) => {
                        return openBlock(), createBlock("div", {
                          key: index2,
                          style: "background-image: url(" + el + "); background-size: contain; background-repeat:no-repeat; height: 1180px ",
                          class: "docs_image"
                        }, null, 4);
                      }), 128))
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, { class: "row items-center" }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "text-h6" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"),
                    createVNode(QSpace),
                    withDirectives(createVNode(QBtn, {
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, {
                  style: { "max-height": "80vh", "height": "100%" },
                  class: "scroll"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.images, (el, index2) => {
                      return openBlock(), createBlock("div", {
                        key: index2,
                        style: "background-image: url(" + el + "); background-size: contain; background-repeat:no-repeat; height: 1180px ",
                        class: "docs_image"
                      }, null, 4);
                    }), 128))
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, null, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "row items-center" }, {
                default: withCtx(() => [
                  createVNode("div", { class: "text-h6" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, {
                style: { "max-height": "80vh", "height": "100%" },
                class: "scroll"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.images, (el, index2) => {
                    return openBlock(), createBlock("div", {
                      key: index2,
                      style: "background-image: url(" + el + "); background-size: contain; background-repeat:no-repeat; height: 1180px ",
                      class: "docs_image"
                    }, null, 4);
                  }), 128))
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$U = _sfc_main$U.setup;
_sfc_main$U.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/knowledge/KnowledgeList.vue");
  return _sfc_setup$U ? _sfc_setup$U(props, ctx) : void 0;
};
const KnowledgeList = /* @__PURE__ */ _export_sfc(_sfc_main$U, [["ssrRender", _sfc_ssrRender$U]]);
const Index_vue_vue_type_style_index_0_scoped_53dc19f0_lang = "";
const _sfc_main$T = {
  data() {
    return {
      employees: [],
      dialog: false,
      isDragging: false,
      cursorPos: [0, 0],
      el: null,
      counter: 0.65,
      loading: false
    };
  },
  mounted() {
    window.addEventListener("mouseup", this.onMouseUp);
    let section2 = document.getElementById("section");
    section2.scrollLeft = 280;
  },
  destroyed() {
    window.removeEventListener("mouseup", this.onMouseUp);
  },
  methods: {
    onMouseDown(ev) {
      this.cursorPos = [ev.pageX, ev.pageY];
      this.isDragging = true;
      window.addEventListener("mousemove", this.onMouseHold);
    },
    onMouseUp() {
      window.removeEventListener("mousemove", this.onMouseHold);
      this.isDragging = false;
    },
    onMouseHold(ev) {
      ev.preventDefault();
      requestAnimationFrame(() => {
        const delta = [
          ev.pageX - this.cursorPos[0],
          ev.pageY - this.cursorPos[1]
        ];
        this.cursorPos = [ev.pageX, ev.pageY];
        if (!this.$refs.el)
          return;
        this.$refs.el.scrollBy({
          left: -delta[0],
          top: -delta[1]
        });
      });
    },
    sortProfession(data) {
      let res = data;
      res.sort(function(a, b) {
        if (a.profession.position > b.profession.position) {
          return 1;
        }
        if (a.profession.position < b.profession.position) {
          return -1;
        }
        return 0;
      });
      return res;
    },
    zoomBlock(type) {
      const block = document.querySelector(".structure");
      if (type === "minus") {
        this.counter -= 0.05;
        block.style.zoom = this.counter;
      } else {
        this.counter += 0.05;
        block.style.zoom = this.counter;
      }
    },
    getDeaptmentEmployee(value) {
      this.dialog = true;
      this.loading = true;
    },
    getEmployee(value) {
      this.employees = [];
      let employee = {
        id: null,
        fullname: "",
        profession: {
          name: ""
        }
      };
      this.dialog = true;
      this.employees.push(employee);
    },
    getSenate() {
      this.dialog = true;
      this.employees = [];
    }
  }
};
function _sfc_ssrRender$T(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-53dc19f0><section id="section" style="${ssrRenderStyle([{ "width": "100%", "height": "calc(100vh - 200px)", "overflow": "auto" }, {
    cursor: $data.isDragging ? "grabbing" : "grab",
    scrollSnapType: $data.isDragging ? "" : ""
  }])}" data-v-53dc19f0><div class="zoom_management q-gutter-sm" data-v-53dc19f0>`);
  _push(ssrRenderComponent(QBtn, {
    color: "primary",
    round: "",
    onClick: ($event) => $options.zoomBlock("plus")
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, {
          name: "zoom_in",
          size: "md"
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, {
            name: "zoom_in",
            size: "md"
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QBtn, {
    color: "primary",
    round: "",
    onClick: ($event) => $options.zoomBlock("minus")
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, {
          name: "zoom_out",
          size: "md"
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, {
            name: "zoom_out",
            size: "md"
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div><div class="structure mt-5" data-v-53dc19f0><div class="section-1" data-v-53dc19f0><div class="block-items level-1" data-v-53dc19f0><div class="child left" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0421\u043B\u0443\u0436\u0431\u0430 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441</span><span class="block-item" data-v-53dc19f0>\u0421\u043B\u0443\u0436\u0431\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0430</span></div><span class="block-item center line-1 label" data-v-53dc19f0> \u0421\u043E\u0432\u0435\u0442 \u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440\u043E\u0432 <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child right" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0435\u043A\u0440\u0435\u0442\u0430\u0440\u044C</span></div></div><div class="block-items level-1 last" data-v-53dc19f0><div class="child left" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E \u0437\u0430\u0449\u0438\u0442\u0435 \u0433\u043E\u0441. \u0441\u0435\u043A\u0440\u0435\u0442\u043E\u0432</span><span class="block-item" data-v-53dc19f0>\u0421\u043B\u0443\u0436\u0431\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438</span></div><span class="block-item center line-1 label" data-v-53dc19f0>\u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044C \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child right" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0421\u0435\u043A\u0440\u0435\u0442\u0430\u0440\u0438\u0430\u0442 \u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044F \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F (\u041F\u0440\u0435\u0441\u0441-\u0441\u043B\u0443\u0436\u0431\u0430)</span><span class="block-item" data-v-53dc19f0>\u0421\u043B\u0443\u0436\u0431\u0430 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0440\u0438\u0441\u043A\u0430\u043C\u0438 \u0438 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044F</span></div></div></div><div class="section-2" data-v-53dc19f0><div class="block-items level-2" data-v-53dc19f0><span class="block-item line-2 label" data-v-53dc19f0> \u0423\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440 <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child-wrapper" data-v-53dc19f0><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0437\u0430\u043A\u0443\u043F\u043E\u043A</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u0438\u0432\u043D\u043E-\u0445\u043E\u0437\u044F\u0439\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044F \u0437\u0430 \u0443\u0442\u0438\u043B\u0438\u0437\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u043C\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0430\u043C\u0438</span></div></div></div><div class="block-items level-2" data-v-53dc19f0><span class="block-item line-2 label" data-v-53dc19f0> \u0417\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044F \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F, \u0447\u043B\u0435\u043D \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child-wrapper" data-v-53dc19f0><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0431\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0441\u043A\u043E\u0433\u043E \u0443\u0447\u0435\u0442\u0430, \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0438 \u043D\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0439 \u043E\u0442\u0447\u0435\u0442\u043D\u043E\u0441\u0442\u0438</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u043D\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0445 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432 \u0438 \u043A\u0430\u0437\u043D\u0430\u0447\u0435\u0439\u0441\u0442\u0432\u0430</span></div></div></div><div class="block-items level-2" data-v-53dc19f0><span class="block-item line-2 label" data-v-53dc19f0> \u0417\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044F \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F, \u0447\u043B\u0435\u043D \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child-wrapper" data-v-53dc19f0><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0432\u0435\u0441\u0442\u0438\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u0438 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440\u0442\u0430 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439</span></div></div></div><div class="block-items level-2" data-v-53dc19f0><span class="block-item line-2 label" data-v-53dc19f0> \u0417\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044F \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F, \u0447\u043B\u0435\u043D \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><span class="block-item line-2 label" data-v-53dc19f0> \u0423\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440 <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child-wrapper" data-v-53dc19f0><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C\u0438 \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043F\u0440\u0435\u0442\u0435\u043D\u0437\u0438\u043E\u043D\u043D\u043E-\u0438\u0441\u043A\u043E\u0432\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B</span></div></div></div><div class="block-items level-2 last" data-v-53dc19f0><span class="block-item line-2 label" data-v-53dc19f0>\u0417\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u041F\u0440\u0435\u0434\u0441\u0435\u0434\u0430\u0442\u0435\u043B\u044F \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F, \u0447\u043B\u0435\u043D \u041F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><div class="child-wrapper" data-v-53dc19f0><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043F\u043E \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0441 \u043E\u0442\u0445\u043E\u0434\u0430\u043C\u0438</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043F\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u043E\u0442\u0445\u043E\u0434\u0430\u043C\u0438</span></div><div class="child" data-v-53dc19f0><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u043F\u0430\u0440\u043D\u0438\u043A\u043E\u0432\u044B\u0445 \u0433\u0430\u0437\u043E\u0432</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0442\u043E\u0440\u0433\u043E\u0432\u043B\u0438 \u0432\u044B\u0431\u0440\u043E\u0441\u0430\u043C\u0438</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F, \u0430\u043D\u0430\u043B\u0438\u0437 \u0438 \u043F\u0440\u043E\u0433\u043D\u043E\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043F\u043E \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0443 \u0438 \u0432\u0435\u0434\u0435\u043D\u0438\u044E \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432</span></div><div class="child" data-v-53dc19f0><span class="block-item main line-2 label" data-v-53dc19f0> \u0423\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440 <span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span><span class="line" data-v-53dc19f0></span></span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u043F\u043E \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0441 \u0412\u042D\u0422\u0421 \u0438 \u0412\u042D\u0421\u0421\u0425\u0422</span><span class="block-item" data-v-53dc19f0>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0438\u0435\u043C\u0430 \u0443\u0442\u0438\u043B\u0438\u0437\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439</span></div></div></div></div></div></section></div>`);
}
const _sfc_setup$T = _sfc_main$T.setup;
_sfc_main$T.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/structure/Index.vue");
  return _sfc_setup$T ? _sfc_setup$T(props, ctx) : void 0;
};
const Structure = /* @__PURE__ */ _export_sfc(_sfc_main$T, [["ssrRender", _sfc_ssrRender$T], ["__scopeId", "data-v-53dc19f0"]]);
const _imports_0 = "/build/assets/logo_zd.cf939a46.jpg";
const LoginPage_vue_vue_type_style_index_0_lang = "";
const _sfc_main$S = {
  data() {
    return {
      auth: { username: "", password: "" },
      user: {},
      errors: [],
      show1: false,
      loading: false,
      isLock: false,
      rules: [(val) => val.length <= 25 || "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 25 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"]
    };
  },
  methods: {
    ...mapActions({
      signIn: "auth/signIn"
    }),
    login() {
      this.signIn(this.auth).then(() => {
        this.$router.replace({
          name: "home"
        });
      });
    }
  }
};
function _sfc_ssrRender$S(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "flex justify-center content-center column",
    style: { "height": "100vh" },
    id: "loginForm"
  }, _attrs))}><div class="main-logo flex flex-center q-my-md" style="${ssrRenderStyle({ "width": "400px" })}"><div class="logo flex items-center">`);
  _push(ssrRenderComponent(QAvatar, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<img${ssrRenderAttr("src", _imports_0)}${_scopeId}>`);
      } else {
        return [
          createVNode("img", { src: _imports_0 })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<span class="logo-title q-ml-sm text-overline" style="${ssrRenderStyle({ "font-size": "20px" })}">\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443</span></div></div>`);
  _push(ssrRenderComponent(QCard, {
    flat: "",
    bordered: "",
    class: "q-pa-sm",
    style: { "width": "400px" }
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F</div>`);
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.errors.length > 0) {
                _push3(ssrRenderComponent(QBanner, {
                  dense: "",
                  "inline-actions": "",
                  class: "text-white bg-red"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<span${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (item, index2) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(item[0])} <br${_scopeId3}></span>`);
                        });
                        _push4(`<!--]--></span>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("span", {
                            key: $data.errors.indexOf(error)
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                              return openBlock(), createBlock("span", { key: index2 }, [
                                createTextVNode(toDisplayString(item[0]) + " ", 1),
                                createVNode("br")
                              ]);
                            }), 128))
                          ]);
                        }), 128))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(ssrRenderComponent(QForm, { class: "q-gutter-md" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QInput, {
                      square: "",
                      clearable: "",
                      dense: "",
                      modelValue: $data.auth.username,
                      "onUpdate:modelValue": ($event) => $data.auth.username = $event,
                      type: "text",
                      label: "\u041B\u043E\u0433\u0438\u043D",
                      onKeydown: $options.login,
                      rules: $data.rules,
                      name: "username"
                    }, {
                      prepend: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QIcon, { name: "person" }, null, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QIcon, { name: "person" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QInput, {
                      square: "",
                      clearable: "",
                      dense: "",
                      modelValue: $data.auth.password,
                      "onUpdate:modelValue": ($event) => $data.auth.password = $event,
                      type: !$data.isLock ? "password" : "text",
                      autocomplete: "new-password",
                      label: "\u041F\u0430\u0440\u043E\u043B\u044C",
                      onKeydown: $options.login
                    }, {
                      prepend: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QIcon, { name: "lock" }, null, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QIcon, { name: "lock" })
                          ];
                        }
                      }),
                      append: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QBtn, { flat: "" }, {
                            default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                              if (_push6) {
                                if ($data.isLock) {
                                  _push6(ssrRenderComponent(QIcon, {
                                    name: "visibility",
                                    onClick: ($event) => $data.isLock = false
                                  }, null, _parent6, _scopeId5));
                                } else {
                                  _push6(`<!---->`);
                                }
                                if (!$data.isLock) {
                                  _push6(ssrRenderComponent(QIcon, {
                                    name: "visibility_off",
                                    onClick: ($event) => $data.isLock = true
                                  }, null, _parent6, _scopeId5));
                                } else {
                                  _push6(`<!---->`);
                                }
                              } else {
                                return [
                                  $data.isLock ? (openBlock(), createBlock(QIcon, {
                                    key: 0,
                                    name: "visibility",
                                    onClick: ($event) => $data.isLock = false
                                  }, null, 8, ["onClick"])) : createCommentVNode("", true),
                                  !$data.isLock ? (openBlock(), createBlock(QIcon, {
                                    key: 1,
                                    name: "visibility_off",
                                    onClick: ($event) => $data.isLock = true
                                  }, null, 8, ["onClick"])) : createCommentVNode("", true)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QBtn, { flat: "" }, {
                              default: withCtx(() => [
                                $data.isLock ? (openBlock(), createBlock(QIcon, {
                                  key: 0,
                                  name: "visibility",
                                  onClick: ($event) => $data.isLock = false
                                }, null, 8, ["onClick"])) : createCommentVNode("", true),
                                !$data.isLock ? (openBlock(), createBlock(QIcon, {
                                  key: 1,
                                  name: "visibility_off",
                                  onClick: ($event) => $data.isLock = true
                                }, null, 8, ["onClick"])) : createCommentVNode("", true)
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QInput, {
                        square: "",
                        clearable: "",
                        dense: "",
                        modelValue: $data.auth.username,
                        "onUpdate:modelValue": ($event) => $data.auth.username = $event,
                        type: "text",
                        label: "\u041B\u043E\u0433\u0438\u043D",
                        onKeydown: withKeys($options.login, ["enter"]),
                        rules: $data.rules,
                        name: "username"
                      }, {
                        prepend: withCtx(() => [
                          createVNode(QIcon, { name: "person" })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "onKeydown", "rules"]),
                      createVNode(QInput, {
                        square: "",
                        clearable: "",
                        dense: "",
                        modelValue: $data.auth.password,
                        "onUpdate:modelValue": ($event) => $data.auth.password = $event,
                        type: !$data.isLock ? "password" : "text",
                        autocomplete: "new-password",
                        label: "\u041F\u0430\u0440\u043E\u043B\u044C",
                        onKeydown: withKeys($options.login, ["enter"])
                      }, {
                        prepend: withCtx(() => [
                          createVNode(QIcon, { name: "lock" })
                        ]),
                        append: withCtx(() => [
                          createVNode(QBtn, { flat: "" }, {
                            default: withCtx(() => [
                              $data.isLock ? (openBlock(), createBlock(QIcon, {
                                key: 0,
                                name: "visibility",
                                onClick: ($event) => $data.isLock = false
                              }, null, 8, ["onClick"])) : createCommentVNode("", true),
                              !$data.isLock ? (openBlock(), createBlock(QIcon, {
                                key: 1,
                                name: "visibility_off",
                                onClick: ($event) => $data.isLock = true
                              }, null, 8, ["onClick"])) : createCommentVNode("", true)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "type", "onKeydown"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                $data.errors.length > 0 ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  dense: "",
                  "inline-actions": "",
                  class: "text-white bg-red"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("span", {
                        key: $data.errors.indexOf(error)
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                          return openBlock(), createBlock("span", { key: index2 }, [
                            createTextVNode(toDisplayString(item[0]) + " ", 1),
                            createVNode("br")
                          ]);
                        }), 128))
                      ]);
                    }), 128))
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode(QForm, { class: "q-gutter-md" }, {
                  default: withCtx(() => [
                    createVNode(QInput, {
                      square: "",
                      clearable: "",
                      dense: "",
                      modelValue: $data.auth.username,
                      "onUpdate:modelValue": ($event) => $data.auth.username = $event,
                      type: "text",
                      label: "\u041B\u043E\u0433\u0438\u043D",
                      onKeydown: withKeys($options.login, ["enter"]),
                      rules: $data.rules,
                      name: "username"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "person" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "onKeydown", "rules"]),
                    createVNode(QInput, {
                      square: "",
                      clearable: "",
                      dense: "",
                      modelValue: $data.auth.password,
                      "onUpdate:modelValue": ($event) => $data.auth.password = $event,
                      type: !$data.isLock ? "password" : "text",
                      autocomplete: "new-password",
                      label: "\u041F\u0430\u0440\u043E\u043B\u044C",
                      onKeydown: withKeys($options.login, ["enter"])
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "lock" })
                      ]),
                      append: withCtx(() => [
                        createVNode(QBtn, { flat: "" }, {
                          default: withCtx(() => [
                            $data.isLock ? (openBlock(), createBlock(QIcon, {
                              key: 0,
                              name: "visibility",
                              onClick: ($event) => $data.isLock = false
                            }, null, 8, ["onClick"])) : createCommentVNode("", true),
                            !$data.isLock ? (openBlock(), createBlock(QIcon, {
                              key: 1,
                              name: "visibility_off",
                              onClick: ($event) => $data.isLock = true
                            }, null, 8, ["onClick"])) : createCommentVNode("", true)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "type", "onKeydown"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardActions, { class: "q-px-md" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                unelevated: "",
                color: "light-green-7",
                size: "16px",
                class: "full-width",
                label: "\u0412\u043E\u0439\u0442\u0438",
                onClick: ($event) => $options.login(),
                loading: $data.loading
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  unelevated: "",
                  color: "light-green-7",
                  size: "16px",
                  class: "full-width",
                  label: "\u0412\u043E\u0439\u0442\u0438",
                  onClick: ($event) => $options.login(),
                  loading: $data.loading
                }, null, 8, ["onClick", "loading"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, { class: "text-center q-pa-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<p class="text-grey-6"${_scopeId2}>\u041D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u044B? \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0432 \u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C\u0438 \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F</p>`);
            } else {
              return [
                createVNode("p", { class: "text-grey-6" }, "\u041D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u044B? \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0432 \u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C\u0438 \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.errors.length > 0 ? (openBlock(), createBlock(QBanner, {
                key: 0,
                dense: "",
                "inline-actions": "",
                class: "text-white bg-red"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("span", {
                      key: $data.errors.indexOf(error)
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                        return openBlock(), createBlock("span", { key: index2 }, [
                          createTextVNode(toDisplayString(item[0]) + " ", 1),
                          createVNode("br")
                        ]);
                      }), 128))
                    ]);
                  }), 128))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(QForm, { class: "q-gutter-md" }, {
                default: withCtx(() => [
                  createVNode(QInput, {
                    square: "",
                    clearable: "",
                    dense: "",
                    modelValue: $data.auth.username,
                    "onUpdate:modelValue": ($event) => $data.auth.username = $event,
                    type: "text",
                    label: "\u041B\u043E\u0433\u0438\u043D",
                    onKeydown: withKeys($options.login, ["enter"]),
                    rules: $data.rules,
                    name: "username"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "person" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "onKeydown", "rules"]),
                  createVNode(QInput, {
                    square: "",
                    clearable: "",
                    dense: "",
                    modelValue: $data.auth.password,
                    "onUpdate:modelValue": ($event) => $data.auth.password = $event,
                    type: !$data.isLock ? "password" : "text",
                    autocomplete: "new-password",
                    label: "\u041F\u0430\u0440\u043E\u043B\u044C",
                    onKeydown: withKeys($options.login, ["enter"])
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "lock" })
                    ]),
                    append: withCtx(() => [
                      createVNode(QBtn, { flat: "" }, {
                        default: withCtx(() => [
                          $data.isLock ? (openBlock(), createBlock(QIcon, {
                            key: 0,
                            name: "visibility",
                            onClick: ($event) => $data.isLock = false
                          }, null, 8, ["onClick"])) : createCommentVNode("", true),
                          !$data.isLock ? (openBlock(), createBlock(QIcon, {
                            key: 1,
                            name: "visibility_off",
                            onClick: ($event) => $data.isLock = true
                          }, null, 8, ["onClick"])) : createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "type", "onKeydown"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(QCardActions, { class: "q-px-md" }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                unelevated: "",
                color: "light-green-7",
                size: "16px",
                class: "full-width",
                label: "\u0412\u043E\u0439\u0442\u0438",
                onClick: ($event) => $options.login(),
                loading: $data.loading
              }, null, 8, ["onClick", "loading"])
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "text-center q-pa-none" }, {
            default: withCtx(() => [
              createVNode("p", { class: "text-grey-6" }, "\u041D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u044B? \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0432 \u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C\u0438 \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F")
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div>`);
}
const _sfc_setup$S = _sfc_main$S.setup;
_sfc_main$S.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/auth/LoginPage.vue");
  return _sfc_setup$S ? _sfc_setup$S(props, ctx) : void 0;
};
const LoginPage = /* @__PURE__ */ _export_sfc(_sfc_main$S, [["ssrRender", _sfc_ssrRender$S]]);
mitt();
const _sfc_main$R = {
  setup() {
    return {
      thumbStyle: {
        right: "4px",
        borderRadius: "7px",
        backgroundColor: "#00c168",
        width: "4px",
        opacity: 0.75
      },
      barStyle: {
        right: "2px",
        borderRadius: "9px",
        backgroundColor: "#00c168",
        width: "8px",
        opacity: 0.2
      }
    };
  },
  data() {
    return {
      isLoad: true,
      show: false
    };
  },
  mounted() {
    this.$emitter.on("contentLoaded", (value) => {
      this.isLoad = value;
    });
  }
};
function _sfc_ssrRender$R(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_view = resolveComponent("router-view");
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "page",
    id: "main_content"
  }, _attrs))}><div class="page-title d-flex justify-space-between align-center" id="page_title"><div class="title">${ssrInterpolate(_ctx.$t("main." + _ctx.$route.name))}</div></div><div class="page-content">`);
  _push(ssrRenderComponent(QScrollArea, {
    style: { "height": "calc(100vh - 180px)" },
    "thumb-style": $setup.thumbStyle,
    "bar-style": $setup.barStyle
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.show) {
          _push2(ssrRenderComponent(QBanner, {
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div${_scopeId2}>You have lost connection to the internet. This app is offline.</div><div${_scopeId2}>You have lost connection to the internet. This app is offline.</div><div${_scopeId2}>You have lost connection to the internet. This app is offline.</div><template${_scopeId2}>`);
                _push3(ssrRenderComponent(QBtn, {
                  flat: "",
                  color: "white",
                  label: "x",
                  onClick: ($event) => $data.show = false
                }, null, _parent3, _scopeId2));
                _push3(`</template>`);
              } else {
                return [
                  createVNode("div", null, "You have lost connection to the internet. This app is offline."),
                  createVNode("div", null, "You have lost connection to the internet. This app is offline."),
                  createVNode("div", null, "You have lost connection to the internet. This app is offline."),
                  createVNode("template", null, [
                    createVNode(QBtn, {
                      flat: "",
                      color: "white",
                      label: "x",
                      onClick: ($event) => $data.show = false
                    }, null, 8, ["onClick"])
                  ])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(ssrRenderComponent(_component_router_view, null, null, _parent2, _scopeId));
        _push2(`<div class="text-center"${_scopeId}>`);
        if ($data.isLoad) {
          _push2(ssrRenderComponent(QCircularProgress, {
            indeterminate: "",
            rounded: "",
            size: "50px",
            color: "secondary",
            class: "q-ma-md"
          }, null, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div>`);
      } else {
        return [
          $data.show ? (openBlock(), createBlock(QBanner, {
            key: 0,
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx(() => [
              createVNode("div", null, "You have lost connection to the internet. This app is offline."),
              createVNode("div", null, "You have lost connection to the internet. This app is offline."),
              createVNode("div", null, "You have lost connection to the internet. This app is offline."),
              createVNode("template", null, [
                createVNode(QBtn, {
                  flat: "",
                  color: "white",
                  label: "x",
                  onClick: ($event) => $data.show = false
                }, null, 8, ["onClick"])
              ])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_router_view),
          createVNode("div", { class: "text-center" }, [
            $data.isLoad ? (openBlock(), createBlock(QCircularProgress, {
              key: 0,
              indeterminate: "",
              rounded: "",
              size: "50px",
              color: "secondary",
              class: "q-ma-md"
            })) : createCommentVNode("", true)
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup$R = _sfc_main$R.setup;
_sfc_main$R.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/PageTemplate.vue");
  return _sfc_setup$R ? _sfc_setup$R(props, ctx) : void 0;
};
const PageTemplate = /* @__PURE__ */ _export_sfc(_sfc_main$R, [["ssrRender", _sfc_ssrRender$R]]);
const section = {
  items: [
    {
      name: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F",
      label: " (\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F)",
      code: "home",
      icon: "home",
      link: "/home",
      color: "#54a8ff"
    },
    {
      name: "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439 (\u0412\u041D\u0414)",
      code: "docs_regulation",
      icon: "note",
      link: "/knowledge",
      color: "#ec8d8d"
    },
    {
      name: "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
      code: "docs_trust",
      icon: "note",
      link: "/docs/trust",
      color: "#ec8d8d"
    },
    {
      name: "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u0432",
      code: "docs_contract",
      icon: "note",
      link: "/docs/contract",
      color: "#ec8d8d"
    },
    {
      name: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
      code: "docs_template",
      icon: "note",
      link: "/docs/template",
      color: "#ec8d8d"
    },
    {
      name: "\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",
      code: "learning_materials",
      icon: "note",
      link: "/docs/learning",
      color: "#5c004a"
    },
    {
      name: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438",
      code: "company_structure",
      icon: "schema",
      link: "/structure",
      color: "#5c004a"
    },
    {
      name: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438",
      code: "employees",
      icon: "people",
      link: "/employees",
      color: "#5c004a"
    },
    {
      name: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F",
      code: "feed",
      icon: "edit_calendar",
      link: "/feed",
      color: "#d3346c"
    },
    {
      name: "\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",
      code: "calendar",
      icon: "event",
      link: "/calendar",
      color: "#5c004a"
    },
    {
      name: "\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B",
      code: "project",
      icon: "groups",
      link: "/project",
      color: "#5c004a"
    },
    {
      name: "\u041E\u0442\u0447\u0435\u0442",
      label: "\u043A \u0410\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u043C\u0443 \u0441\u043E\u0432\u0435\u0449\u0430\u043D\u0438\u044E",
      code: "agenda",
      icon: "groups",
      link: "/agenda",
      color: "#5c004a"
    },
    {
      name: "\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F",
      code: "polling",
      icon: "poll",
      link: "/polling",
      color: "#5c004a"
    },
    {
      name: "\u0424\u043E\u0442\u043E/\u0412\u0438\u0434\u0435\u043E\u0433\u0430\u043B\u0435\u0440\u0435\u044F",
      code: "gallery",
      icon: "image",
      link: "/gallery",
      color: "#5c004a"
    },
    {
      name: "\u0417\u0430\u044F\u0432\u043A\u0438",
      code: "application",
      icon: "mail",
      link: "/application",
      color: "#5c004a"
    }
  ]
};
const _sfc_main$Q = {
  data() {
    return {
      items: section.items
    };
  }
};
function _sfc_ssrRender$Q(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}>`);
  _push(ssrRenderComponent(QScrollArea, { style: { "height": "calc(100vh - 100px)" } }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QList, {
          bordered: "",
          separator: ""
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<!--[-->`);
              ssrRenderList($data.items, (item) => {
                _push3(ssrRenderComponent(QItem, mergeProps({
                  clickable: "",
                  class: "menu-item q-pr-sm",
                  to: item.link
                }, ssrGetDirectiveProps(_ctx, Ripple)), {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QItemSection, { avatar: "" }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QIcon, {
                              name: item.icon,
                              style: "color:" + item.color + ";"
                            }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QIcon, {
                                name: item.icon,
                                style: "color:" + item.color + ";"
                              }, null, 8, ["name", "style"])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QItemSection, null, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(`${ssrInterpolate(item.name)} `);
                            _push5(ssrRenderComponent(QItemLabel, { style: { "font-size": "12px" } }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`${ssrInterpolate(item.label)}`);
                                } else {
                                  return [
                                    createTextVNode(toDisplayString(item.label), 1)
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createTextVNode(toDisplayString(item.name) + " ", 1),
                              createVNode(QItemLabel, { style: { "font-size": "12px" } }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.label), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ];
                          }
                        }),
                        _: 2
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QItemSection, { avatar: "" }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: item.icon,
                              style: "color:" + item.color + ";"
                            }, null, 8, ["name", "style"])
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(QItemSection, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.name) + " ", 1),
                            createVNode(QItemLabel, { style: { "font-size": "12px" } }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.label), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024)
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              });
              _push3(`<!--]-->`);
            } else {
              return [
                (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
                  return withDirectives((openBlock(), createBlock(QItem, {
                    clickable: "",
                    class: "menu-item q-pr-sm",
                    to: item.link
                  }, {
                    default: withCtx(() => [
                      createVNode(QItemSection, { avatar: "" }, {
                        default: withCtx(() => [
                          createVNode(QIcon, {
                            name: item.icon,
                            style: "color:" + item.color + ";"
                          }, null, 8, ["name", "style"])
                        ]),
                        _: 2
                      }, 1024),
                      createVNode(QItemSection, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(item.name) + " ", 1),
                          createVNode(QItemLabel, { style: { "font-size": "12px" } }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.label), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    _: 2
                  }, 1032, ["to"])), [
                    [Ripple]
                  ]);
                }), 256))
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QList, {
            bordered: "",
            separator: ""
          }, {
            default: withCtx(() => [
              (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
                return withDirectives((openBlock(), createBlock(QItem, {
                  clickable: "",
                  class: "menu-item q-pr-sm",
                  to: item.link
                }, {
                  default: withCtx(() => [
                    createVNode(QItemSection, { avatar: "" }, {
                      default: withCtx(() => [
                        createVNode(QIcon, {
                          name: item.icon,
                          style: "color:" + item.color + ";"
                        }, null, 8, ["name", "style"])
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(QItemSection, null, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.name) + " ", 1),
                        createVNode(QItemLabel, { style: { "font-size": "12px" } }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.label), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["to"])), [
                  [Ripple]
                ]);
              }), 256))
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div>`);
}
const _sfc_setup$Q = _sfc_main$Q.setup;
_sfc_main$Q.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/menu/MainMenu.vue");
  return _sfc_setup$Q ? _sfc_setup$Q(props, ctx) : void 0;
};
const MainMenu = /* @__PURE__ */ _export_sfc(_sfc_main$Q, [["ssrRender", _sfc_ssrRender$Q]]);
const WeekendsDay_vue_vue_type_style_index_0_scoped_bc9ac081_lang = "";
const _sfc_main$P = {
  data: () => ({
    dates: [
      {
        date: "01-01",
        title: "\u0416\u0430\u043D\u0430 \u0436\u044B\u043B"
      },
      {
        date: "01-02",
        title: "\u0416\u0430\u043D\u0430 \u0436\u044B\u043B"
      },
      {
        date: "01-07",
        title: "\u041F\u0440\u0430\u0432\u043E\u0441\u043B\u0430\u0432\u043D\u043E\u0435 \u0420\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u043E"
      },
      {
        date: "03-08",
        title: "\u041C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0439 \u0436\u0435\u043D\u0441\u043A\u0438\u0439 \u0434\u0435\u043D\u044C"
      },
      {
        date: "03-21",
        title: "\u041D\u0430\u0443\u0440\u044B\u0437 \u043C\u0435\u0439\u0440\u0430\u043C\u044B"
      },
      {
        date: "03-22",
        title: "\u041D\u0430\u0443\u0440\u044B\u0437 \u043C\u0435\u0439\u0440\u0430\u043C\u044B"
      },
      {
        date: "03-23",
        title: "\u041D\u0430\u0443\u0440\u044B\u0437 \u043C\u0435\u0439\u0440\u0430\u043C\u044B"
      },
      {
        date: "05-01",
        title: "\u041F\u0440\u0430\u0437\u0434\u043D\u0438\u043A \u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0430 \u043D\u0430\u0440\u043E\u0434\u0430 \u041A\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043D\u0430"
      },
      {
        date: "05-07",
        title: "\u0414\u0435\u043D\u044C \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u0430 \u041E\u0442\u0435\u0447\u0435\u0441\u0442\u0432\u0430"
      },
      {
        date: "05-09",
        title: "\u0414\u0435\u043D\u044C \u041F\u043E\u0431\u0435\u0434\u044B"
      },
      {
        date: "06-06",
        title: "\u0414\u0435\u043D\u044C \u0441\u0442\u043E\u043B\u0438\u0446\u044B"
      },
      {
        date: "08-30",
        title: "\u0414\u0435\u043D\u044C \u041A\u043E\u043D\u0441\u0442\u0438\u0442\u0443\u0446\u0438\u0438 \u0420\u0435\u0441\u043F\u0443\u0431\u043B\u0438\u043A\u0438 \u041A\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043D"
      },
      {
        date: "10-25",
        title: "\u0414\u0435\u043D\u044C \u0420\u0435\u0441\u043F\u0443\u0431\u043B\u0438\u043A\u0438 \u041A\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043D\u0430"
      },
      {
        date: "12-16",
        title: "\u0414\u0435\u043D\u044C \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438 \u041A\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043D\u0430"
      }
    ],
    menu: false
  }),
  methods: {
    getWeekend() {
      let now = this.$moment().format("MM-DD");
      this.dates = this.dates.filter(function(date) {
        return date.date >= now;
      });
    }
  },
  created() {
    this.getWeekend();
  }
};
function _sfc_ssrRender$P(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-bc9ac081><div class="event" data-v-bc9ac081><span data-v-bc9ac081>${ssrInterpolate(_ctx.$moment(_ctx.dates[0].date).format("D MMMM"))}</span><br data-v-bc9ac081><div data-v-bc9ac081>${ssrInterpolate(_ctx.dates[0].title)}</div></div></div>`);
}
const _sfc_setup$P = _sfc_main$P.setup;
_sfc_main$P.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/WeekendsDay.vue");
  return _sfc_setup$P ? _sfc_setup$P(props, ctx) : void 0;
};
const WeekendsDay = /* @__PURE__ */ _export_sfc(_sfc_main$P, [["ssrRender", _sfc_ssrRender$P], ["__scopeId", "data-v-bc9ac081"]]);
const BirthdayMonth_vue_vue_type_style_index_0_scoped_9f42705c_lang = "";
const _sfc_main$O = {
  data() {
    return {
      employees: [],
      isLoad: false
    };
  },
  methods: {
    async getBirthdayMonth() {
      this.isLoad = true;
      await Api.post("employee/birthday/month").then((res) => {
        this.employees = res.data;
      }).finally(() => {
        this.isLoad = false;
      });
    }
  },
  mounted() {
    this.getBirthdayMonth();
  }
};
function _sfc_ssrRender$O(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<!--[--><div data-v-9f42705c>`);
  if ($data.employees.length > 0) {
    _push(`<div class="birthday__block" data-v-9f42705c><div class="birthday__background" data-v-9f42705c></div>`);
    _push(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent));
    _push(`<span class="pa-4" data-v-9f42705c>\u0418\u043C\u0435\u043D\u0438\u043D\u043D\u0438\u043A\u0438 \u043C\u0435\u0441\u044F\u0446\u0430</span>`);
    _push(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent));
    _push(`<!--[-->`);
    ssrRenderList($data.employees, (item) => {
      _push(`<div class="employee" style="${ssrRenderStyle({ "position": "relative", "z-index": "10" })}" data-v-9f42705c><span class="date" data-v-9f42705c><b data-v-9f42705c>${ssrInterpolate(_ctx.$moment(item.birthdate).format("D MMMM"))}</b></span><div class="fullname" data-v-9f42705c>${ssrInterpolate(item.fullname)}</div><div class="text" data-v-9f42705c>${ssrInterpolate(item.department ? item.department.name : "")} (${ssrInterpolate(item.profession ? item.profession.name : "")})</div><br data-v-9f42705c></div>`);
    });
    _push(`<!--]--></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="text-center" data-v-9f42705c>`);
  if ($data.isLoad) {
    _push(ssrRenderComponent(QCircularProgress, {
      indeterminate: "",
      rounded: "",
      size: "50px",
      color: "red",
      class: "q-ma-md"
    }, null, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(`</div><!--]-->`);
}
const _sfc_setup$O = _sfc_main$O.setup;
_sfc_main$O.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/BirthdayMonth.vue");
  return _sfc_setup$O ? _sfc_setup$O(props, ctx) : void 0;
};
const BirthdayMonth = /* @__PURE__ */ _export_sfc(_sfc_main$O, [["ssrRender", _sfc_ssrRender$O], ["__scopeId", "data-v-9f42705c"]]);
const QuotesDay_vue_vue_type_style_index_0_scoped_db7b8a74_lang = "";
const _sfc_main$N = {
  data() {
    return {
      quote: ""
    };
  },
  methods: {
    async getQuoteLast() {
      await Api.post("quote/getLast").then((res) => {
        this.quote = res.data.text;
      });
    }
  },
  mounted() {
    this.getQuoteLast();
  }
};
function _sfc_ssrRender$N(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-db7b8a74>`);
  if ($data.quote) {
    _push(`<div class="quotes" data-v-db7b8a74><div class="subtitle-2 mb-2" data-v-db7b8a74><i data-v-db7b8a74>\u0426\u0438\u0442\u0430\u0442\u0430 \u0434\u043D\u044F</i></div><div class="quote" data-v-db7b8a74><i data-v-db7b8a74><q data-v-db7b8a74>${ssrInterpolate($data.quote)}</q></i></div></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div>`);
}
const _sfc_setup$N = _sfc_main$N.setup;
_sfc_main$N.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/QuotesDay.vue");
  return _sfc_setup$N ? _sfc_setup$N(props, ctx) : void 0;
};
const QuotesDay = /* @__PURE__ */ _export_sfc(_sfc_main$N, [["ssrRender", _sfc_ssrRender$N], ["__scopeId", "data-v-db7b8a74"]]);
const BookingConference_vue_vue_type_style_index_0_scoped_c5e9f530_lang = "";
const _sfc_main$M = {
  components: {},
  data() {
    return {
      department: null,
      selected: {
        employee_id: null,
        start: null,
        end: null,
        date: null,
        room: "\u041A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446-\u0437\u0430\u043B (6-\u044D\u0442\u0430\u0436)"
      },
      employee: JSON.parse(localStorage.getItem("employee")),
      editAccess: false,
      bookings: [],
      errors: [],
      departments: [],
      loading: false,
      dialog: false,
      rooms: [
        "\u041A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446-\u0437\u0430\u043B (6-\u044D\u0442\u0430\u0436)"
      ]
    };
  },
  methods: {
    handleDateClick() {
    },
    getTodayBooking() {
      Api.post("booking/conference/today").then((res) => {
        this.bookings = res.data;
      });
    },
    store() {
      this.selected.department_id = this.department ? this.department.id : this.department;
      this.loading = true;
      this.errors = [];
      Api.post("booking/conference/store", this.selected).then(() => {
        this.getTodayBooking();
        this.$emitter.emit("bookingConferenceStoreEvent");
        this.loading = false;
        this.dialog = false;
      }).catch((err) => {
        this.errors.push(err.response.data);
        this.loading = false;
      });
    },
    remove(id) {
      Api.post("booking/" + id + "/conference/delete").then(() => {
        this.getTodayBooking();
        this.$emitter.emit("bookingConferenceStoreEvent");
      });
    },
    async getDepartments() {
      await Api.post("department/all").then((res) => {
        this.departments = res.data;
      });
    }
  },
  created() {
    this.getTodayBooking();
    this.getDepartments();
  },
  mounted() {
    this.$emitter.on("bookingConferenceShow", (value) => {
      this.dialog = value;
    });
  }
};
function _sfc_ssrRender$M(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QDialog, mergeProps({
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, { style: { "width": "960px", "max-width": "80vw" } }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.errors.length > 0) {
                _push3(ssrRenderComponent(QCardSection, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(ssrRenderComponent(QBanner, {
                          "inline-actions": "",
                          class: "text-white bg-red",
                          key: $data.errors.indexOf(error)
                        }, {
                          default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<!--[-->`);
                              ssrRenderList(error, (item, index2) => {
                                _push5(`<span data-v-c5e9f530${_scopeId4}>${ssrInterpolate(item[0])} <br data-v-c5e9f530${_scopeId4}></span>`);
                              });
                              _push5(`<!--]-->`);
                            } else {
                              return [
                                (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                                  return openBlock(), createBlock("span", { key: index2 }, [
                                    createTextVNode(toDisplayString(item[0]) + " ", 1),
                                    createVNode("br")
                                  ]);
                                }), 128))
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock(QBanner, {
                            "inline-actions": "",
                            class: "text-white bg-red",
                            key: $data.errors.indexOf(error)
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                                return openBlock(), createBlock("span", { key: index2 }, [
                                  createTextVNode(toDisplayString(item[0]) + " ", 1),
                                  createVNode("br")
                                ]);
                              }), 128))
                            ]),
                            _: 2
                          }, 1024);
                        }), 128))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div class="text-h6" data-v-c5e9f530${_scopeId3}>\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430</div>`);
                    _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QBtn, mergeProps({
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode("div", { class: "text-h6" }, "\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                      createVNode(QSpace),
                      withDirectives(createVNode(QBtn, {
                        icon: "close",
                        flat: "",
                        round: "",
                        dense: ""
                      }, null, 512), [
                        [ClosePopup]
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, {
                style: { "max-height": "65vh" },
                class: "scroll"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div class="q-py-md flex items-center justify-between" data-v-c5e9f530${_scopeId3}><div class="flex column" data-v-c5e9f530${_scopeId3}>`);
                    _push4(ssrRenderComponent(QBtn, {
                      color: "primary",
                      flat: ""
                    }, {
                      default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(`\u0414\u0430\u0442\u0430`);
                        } else {
                          return [
                            createTextVNode("\u0414\u0430\u0442\u0430")
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QDate, {
                      modelValue: $data.selected.date,
                      "onUpdate:modelValue": ($event) => $data.selected.date = $event,
                      color: "primary",
                      label: "fd"
                    }, null, _parent4, _scopeId3));
                    _push4(`</div><div class="flex column" data-v-c5e9f530${_scopeId3}>`);
                    _push4(ssrRenderComponent(QBtn, {
                      color: "primary",
                      flat: ""
                    }, {
                      default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(`\u041D\u0430\u0447\u0430\u043B\u043E`);
                        } else {
                          return [
                            createTextVNode("\u041D\u0430\u0447\u0430\u043B\u043E")
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QTime, {
                      modelValue: $data.selected.start,
                      "onUpdate:modelValue": ($event) => $data.selected.start = $event,
                      format24h: "",
                      color: "primary"
                    }, null, _parent4, _scopeId3));
                    _push4(`</div><div class="flex column" data-v-c5e9f530${_scopeId3}>`);
                    _push4(ssrRenderComponent(QBtn, {
                      color: "primary",
                      flat: ""
                    }, {
                      default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(`\u041A\u043E\u043D\u0435\u0446`);
                        } else {
                          return [
                            createTextVNode("\u041A\u043E\u043D\u0435\u0446")
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QTime, {
                      modelValue: $data.selected.end,
                      "onUpdate:modelValue": ($event) => $data.selected.end = $event,
                      format24h: "",
                      color: "primary"
                    }, null, _parent4, _scopeId3));
                    _push4(`</div></div><div class="q-py-md flex items-center justify-between" data-v-c5e9f530${_scopeId3}>`);
                    _push4(ssrRenderComponent(QSelect, {
                      modelValue: $data.selected.room,
                      "onUpdate:modelValue": ($event) => $data.selected.room = $event,
                      options: $data.rooms,
                      label: "\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
                      style: { "width": "290px" }
                    }, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QSelect, {
                      modelValue: $data.department,
                      "onUpdate:modelValue": ($event) => $data.department = $event,
                      "use-input": "",
                      "input-debounce": "0",
                      label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                      options: $data.departments,
                      onFilter: _ctx.filterFn,
                      "option-value": "id",
                      "option-label": "name",
                      style: { "width": "calc(100% - 320px)" },
                      rules: _ctx.rules
                    }, {
                      "no-option": withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QItem, null, {
                            default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                              if (_push6) {
                                _push6(ssrRenderComponent(QItemSection, { class: "text-grey" }, {
                                  default: withCtx((_7, _push7, _parent7, _scopeId6) => {
                                    if (_push7) {
                                      _push7(` \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 `);
                                    } else {
                                      return [
                                        createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent6, _scopeId5));
                              } else {
                                return [
                                  createVNode(QItemSection, { class: "text-grey" }, {
                                    default: withCtx(() => [
                                      createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QItem, null, {
                              default: withCtx(() => [
                                createVNode(QItemSection, { class: "text-grey" }, {
                                  default: withCtx(() => [
                                    createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(`</div>`);
                    if ($data.bookings.length > 0) {
                      _push4(`<div class="q-py-md" data-v-c5e9f530${_scopeId3}><span data-v-c5e9f530${_scopeId3}>\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043E</span><!--[-->`);
                      ssrRenderList($data.bookings, (item, i) => {
                        _push4(ssrRenderComponent(QBanner, {
                          dense: "",
                          class: "bg-grey-3 q-mb-md",
                          key: i
                        }, {
                          avatar: withCtx((_5, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(QIcon, {
                                name: "schedule",
                                color: "primary"
                              }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(QIcon, {
                                  name: "schedule",
                                  color: "primary"
                                })
                              ];
                            }
                          }),
                          default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` ${ssrInterpolate(_ctx.$moment.unix(item.date).format("YYYY-MM-DD"))} | \u0441 ${ssrInterpolate(item.time_start)} \u043F\u043E ${ssrInterpolate(item.time_end)} | ${ssrInterpolate(item.room)} `);
                              _push5(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent5, _scopeId4));
                              _push5(` ${ssrInterpolate(item.employee ? item.employee.lastname + " " + item.employee.firstname : "-")} | `);
                              if (item.department) {
                                _push5(`<span data-v-c5e9f530${_scopeId4}>${ssrInterpolate(item.department.name)}</span>`);
                              } else {
                                _push5(`<!---->`);
                              }
                              if ($data.editAccess || item.employee.id === $data.employee.id) {
                                _push5(ssrRenderComponent(QBtn, {
                                  round: "",
                                  color: "red",
                                  size: "sm",
                                  icon: "delete",
                                  style: { "float": "right" },
                                  onClick: ($event) => $options.remove(item.id)
                                }, null, _parent5, _scopeId4));
                              } else {
                                _push5(`<!---->`);
                              }
                            } else {
                              return [
                                createTextVNode(" " + toDisplayString(_ctx.$moment.unix(item.date).format("YYYY-MM-DD")) + " | \u0441 " + toDisplayString(item.time_start) + " \u043F\u043E " + toDisplayString(item.time_end) + " | " + toDisplayString(item.room) + " ", 1),
                                createVNode(QSeparator, { class: "q-my-sm" }),
                                createTextVNode(" " + toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : "-") + " | ", 1),
                                item.department ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.department.name), 1)) : createCommentVNode("", true),
                                $data.editAccess || item.employee.id === $data.employee.id ? (openBlock(), createBlock(QBtn, {
                                  key: 1,
                                  round: "",
                                  color: "red",
                                  size: "sm",
                                  icon: "delete",
                                  style: { "float": "right" },
                                  onClick: ($event) => $options.remove(item.id)
                                }, null, 8, ["onClick"])) : createCommentVNode("", true)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      });
                      _push4(`<!--]--></div>`);
                    } else {
                      _push4(`<!---->`);
                    }
                  } else {
                    return [
                      createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                        createVNode("div", { class: "flex column" }, [
                          createVNode(QBtn, {
                            color: "primary",
                            flat: ""
                          }, {
                            default: withCtx(() => [
                              createTextVNode("\u0414\u0430\u0442\u0430")
                            ]),
                            _: 1
                          }),
                          createVNode(QDate, {
                            modelValue: $data.selected.date,
                            "onUpdate:modelValue": ($event) => $data.selected.date = $event,
                            color: "primary",
                            label: "fd"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createVNode("div", { class: "flex column" }, [
                          createVNode(QBtn, {
                            color: "primary",
                            flat: ""
                          }, {
                            default: withCtx(() => [
                              createTextVNode("\u041D\u0430\u0447\u0430\u043B\u043E")
                            ]),
                            _: 1
                          }),
                          createVNode(QTime, {
                            modelValue: $data.selected.start,
                            "onUpdate:modelValue": ($event) => $data.selected.start = $event,
                            format24h: "",
                            color: "primary"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createVNode("div", { class: "flex column" }, [
                          createVNode(QBtn, {
                            color: "primary",
                            flat: ""
                          }, {
                            default: withCtx(() => [
                              createTextVNode("\u041A\u043E\u043D\u0435\u0446")
                            ]),
                            _: 1
                          }),
                          createVNode(QTime, {
                            modelValue: $data.selected.end,
                            "onUpdate:modelValue": ($event) => $data.selected.end = $event,
                            format24h: "",
                            color: "primary"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ]),
                      createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                        createVNode(QSelect, {
                          modelValue: $data.selected.room,
                          "onUpdate:modelValue": ($event) => $data.selected.room = $event,
                          options: $data.rooms,
                          label: "\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
                          style: { "width": "290px" }
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                        createVNode(QSelect, {
                          modelValue: $data.department,
                          "onUpdate:modelValue": ($event) => $data.department = $event,
                          "use-input": "",
                          "input-debounce": "0",
                          label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                          options: $data.departments,
                          onFilter: _ctx.filterFn,
                          "option-value": "id",
                          "option-label": "name",
                          style: { "width": "calc(100% - 320px)" },
                          rules: _ctx.rules
                        }, {
                          "no-option": withCtx(() => [
                            createVNode(QItem, null, {
                              default: withCtx(() => [
                                createVNode(QItemSection, { class: "text-grey" }, {
                                  default: withCtx(() => [
                                    createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "options", "onFilter", "rules"])
                      ]),
                      $data.bookings.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "q-py-md"
                      }, [
                        createVNode("span", null, "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043E"),
                        (openBlock(true), createBlock(Fragment, null, renderList($data.bookings, (item, i) => {
                          return openBlock(), createBlock(QBanner, {
                            dense: "",
                            class: "bg-grey-3 q-mb-md",
                            key: i
                          }, {
                            avatar: withCtx(() => [
                              createVNode(QIcon, {
                                name: "schedule",
                                color: "primary"
                              })
                            ]),
                            default: withCtx(() => [
                              createTextVNode(" " + toDisplayString(_ctx.$moment.unix(item.date).format("YYYY-MM-DD")) + " | \u0441 " + toDisplayString(item.time_start) + " \u043F\u043E " + toDisplayString(item.time_end) + " | " + toDisplayString(item.room) + " ", 1),
                              createVNode(QSeparator, { class: "q-my-sm" }),
                              createTextVNode(" " + toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : "-") + " | ", 1),
                              item.department ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.department.name), 1)) : createCommentVNode("", true),
                              $data.editAccess || item.employee.id === $data.employee.id ? (openBlock(), createBlock(QBtn, {
                                key: 1,
                                round: "",
                                color: "red",
                                size: "sm",
                                icon: "delete",
                                style: { "float": "right" },
                                onClick: ($event) => $options.remove(item.id)
                              }, null, 8, ["onClick"])) : createCommentVNode("", true)
                            ]),
                            _: 2
                          }, 1024);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardActions, { align: "right" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QBtn, {
                      label: "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
                      color: "primary",
                      icon: "save",
                      onClick: ($event) => $options.store()
                    }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QBtn, {
                        label: "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
                        color: "primary",
                        icon: "save",
                        onClick: ($event) => $options.store()
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                $data.errors.length > 0 ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock(QBanner, {
                        "inline-actions": "",
                        class: "text-white bg-red",
                        key: $data.errors.indexOf(error)
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                            return openBlock(), createBlock("span", { key: index2 }, [
                              createTextVNode(toDisplayString(item[0]) + " ", 1),
                              createVNode("br")
                            ]);
                          }), 128))
                        ]),
                        _: 2
                      }, 1024);
                    }), 128))
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "text-h6" }, "\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                    createVNode(QSpace),
                    withDirectives(createVNode(QBtn, {
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, {
                  style: { "max-height": "65vh" },
                  class: "scroll"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                      createVNode("div", { class: "flex column" }, [
                        createVNode(QBtn, {
                          color: "primary",
                          flat: ""
                        }, {
                          default: withCtx(() => [
                            createTextVNode("\u0414\u0430\u0442\u0430")
                          ]),
                          _: 1
                        }),
                        createVNode(QDate, {
                          modelValue: $data.selected.date,
                          "onUpdate:modelValue": ($event) => $data.selected.date = $event,
                          color: "primary",
                          label: "fd"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      createVNode("div", { class: "flex column" }, [
                        createVNode(QBtn, {
                          color: "primary",
                          flat: ""
                        }, {
                          default: withCtx(() => [
                            createTextVNode("\u041D\u0430\u0447\u0430\u043B\u043E")
                          ]),
                          _: 1
                        }),
                        createVNode(QTime, {
                          modelValue: $data.selected.start,
                          "onUpdate:modelValue": ($event) => $data.selected.start = $event,
                          format24h: "",
                          color: "primary"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      createVNode("div", { class: "flex column" }, [
                        createVNode(QBtn, {
                          color: "primary",
                          flat: ""
                        }, {
                          default: withCtx(() => [
                            createTextVNode("\u041A\u043E\u043D\u0435\u0446")
                          ]),
                          _: 1
                        }),
                        createVNode(QTime, {
                          modelValue: $data.selected.end,
                          "onUpdate:modelValue": ($event) => $data.selected.end = $event,
                          format24h: "",
                          color: "primary"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ]),
                    createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                      createVNode(QSelect, {
                        modelValue: $data.selected.room,
                        "onUpdate:modelValue": ($event) => $data.selected.room = $event,
                        options: $data.rooms,
                        label: "\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
                        style: { "width": "290px" }
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                      createVNode(QSelect, {
                        modelValue: $data.department,
                        "onUpdate:modelValue": ($event) => $data.department = $event,
                        "use-input": "",
                        "input-debounce": "0",
                        label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                        options: $data.departments,
                        onFilter: _ctx.filterFn,
                        "option-value": "id",
                        "option-label": "name",
                        style: { "width": "calc(100% - 320px)" },
                        rules: _ctx.rules
                      }, {
                        "no-option": withCtx(() => [
                          createVNode(QItem, null, {
                            default: withCtx(() => [
                              createVNode(QItemSection, { class: "text-grey" }, {
                                default: withCtx(() => [
                                  createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "options", "onFilter", "rules"])
                    ]),
                    $data.bookings.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "q-py-md"
                    }, [
                      createVNode("span", null, "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043E"),
                      (openBlock(true), createBlock(Fragment, null, renderList($data.bookings, (item, i) => {
                        return openBlock(), createBlock(QBanner, {
                          dense: "",
                          class: "bg-grey-3 q-mb-md",
                          key: i
                        }, {
                          avatar: withCtx(() => [
                            createVNode(QIcon, {
                              name: "schedule",
                              color: "primary"
                            })
                          ]),
                          default: withCtx(() => [
                            createTextVNode(" " + toDisplayString(_ctx.$moment.unix(item.date).format("YYYY-MM-DD")) + " | \u0441 " + toDisplayString(item.time_start) + " \u043F\u043E " + toDisplayString(item.time_end) + " | " + toDisplayString(item.room) + " ", 1),
                            createVNode(QSeparator, { class: "q-my-sm" }),
                            createTextVNode(" " + toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : "-") + " | ", 1),
                            item.department ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.department.name), 1)) : createCommentVNode("", true),
                            $data.editAccess || item.employee.id === $data.employee.id ? (openBlock(), createBlock(QBtn, {
                              key: 1,
                              round: "",
                              color: "red",
                              size: "sm",
                              icon: "delete",
                              style: { "float": "right" },
                              onClick: ($event) => $options.remove(item.id)
                            }, null, 8, ["onClick"])) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                createVNode(QCardActions, { align: "right" }, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      label: "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
                      color: "primary",
                      icon: "save",
                      onClick: ($event) => $options.store()
                    }, null, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, { style: { "width": "960px", "max-width": "80vw" } }, {
            default: withCtx(() => [
              $data.errors.length > 0 ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock(QBanner, {
                      "inline-actions": "",
                      class: "text-white bg-red",
                      key: $data.errors.indexOf(error)
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (item, index2) => {
                          return openBlock(), createBlock("span", { key: index2 }, [
                            createTextVNode(toDisplayString(item[0]) + " ", 1),
                            createVNode("br")
                          ]);
                        }), 128))
                      ]),
                      _: 2
                    }, 1024);
                  }), 128))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx(() => [
                  createVNode("div", { class: "text-h6" }, "\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, {
                style: { "max-height": "65vh" },
                class: "scroll"
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                    createVNode("div", { class: "flex column" }, [
                      createVNode(QBtn, {
                        color: "primary",
                        flat: ""
                      }, {
                        default: withCtx(() => [
                          createTextVNode("\u0414\u0430\u0442\u0430")
                        ]),
                        _: 1
                      }),
                      createVNode(QDate, {
                        modelValue: $data.selected.date,
                        "onUpdate:modelValue": ($event) => $data.selected.date = $event,
                        color: "primary",
                        label: "fd"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    createVNode("div", { class: "flex column" }, [
                      createVNode(QBtn, {
                        color: "primary",
                        flat: ""
                      }, {
                        default: withCtx(() => [
                          createTextVNode("\u041D\u0430\u0447\u0430\u043B\u043E")
                        ]),
                        _: 1
                      }),
                      createVNode(QTime, {
                        modelValue: $data.selected.start,
                        "onUpdate:modelValue": ($event) => $data.selected.start = $event,
                        format24h: "",
                        color: "primary"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    createVNode("div", { class: "flex column" }, [
                      createVNode(QBtn, {
                        color: "primary",
                        flat: ""
                      }, {
                        default: withCtx(() => [
                          createTextVNode("\u041A\u043E\u043D\u0435\u0446")
                        ]),
                        _: 1
                      }),
                      createVNode(QTime, {
                        modelValue: $data.selected.end,
                        "onUpdate:modelValue": ($event) => $data.selected.end = $event,
                        format24h: "",
                        color: "primary"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  createVNode("div", { class: "q-py-md flex items-center justify-between" }, [
                    createVNode(QSelect, {
                      modelValue: $data.selected.room,
                      "onUpdate:modelValue": ($event) => $data.selected.room = $event,
                      options: $data.rooms,
                      label: "\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
                      style: { "width": "290px" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                    createVNode(QSelect, {
                      modelValue: $data.department,
                      "onUpdate:modelValue": ($event) => $data.department = $event,
                      "use-input": "",
                      "input-debounce": "0",
                      label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435",
                      options: $data.departments,
                      onFilter: _ctx.filterFn,
                      "option-value": "id",
                      "option-label": "name",
                      style: { "width": "calc(100% - 320px)" },
                      rules: _ctx.rules
                    }, {
                      "no-option": withCtx(() => [
                        createVNode(QItem, null, {
                          default: withCtx(() => [
                            createVNode(QItemSection, { class: "text-grey" }, {
                              default: withCtx(() => [
                                createTextVNode(" \u041D\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 ")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "options", "onFilter", "rules"])
                  ]),
                  $data.bookings.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "q-py-md"
                  }, [
                    createVNode("span", null, "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043E"),
                    (openBlock(true), createBlock(Fragment, null, renderList($data.bookings, (item, i) => {
                      return openBlock(), createBlock(QBanner, {
                        dense: "",
                        class: "bg-grey-3 q-mb-md",
                        key: i
                      }, {
                        avatar: withCtx(() => [
                          createVNode(QIcon, {
                            name: "schedule",
                            color: "primary"
                          })
                        ]),
                        default: withCtx(() => [
                          createTextVNode(" " + toDisplayString(_ctx.$moment.unix(item.date).format("YYYY-MM-DD")) + " | \u0441 " + toDisplayString(item.time_start) + " \u043F\u043E " + toDisplayString(item.time_end) + " | " + toDisplayString(item.room) + " ", 1),
                          createVNode(QSeparator, { class: "q-my-sm" }),
                          createTextVNode(" " + toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : "-") + " | ", 1),
                          item.department ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(item.department.name), 1)) : createCommentVNode("", true),
                          $data.editAccess || item.employee.id === $data.employee.id ? (openBlock(), createBlock(QBtn, {
                            key: 1,
                            round: "",
                            color: "red",
                            size: "sm",
                            icon: "delete",
                            style: { "float": "right" },
                            onClick: ($event) => $options.remove(item.id)
                          }, null, 8, ["onClick"])) : createCommentVNode("", true)
                        ]),
                        _: 2
                      }, 1024);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createVNode(QCardActions, { align: "right" }, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    label: "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
                    color: "primary",
                    icon: "save",
                    onClick: ($event) => $options.store()
                  }, null, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$M = _sfc_main$M.setup;
_sfc_main$M.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/booking/BookingConference.vue");
  return _sfc_setup$M ? _sfc_setup$M(props, ctx) : void 0;
};
const BookingConference = /* @__PURE__ */ _export_sfc(_sfc_main$M, [["ssrRender", _sfc_ssrRender$M], ["__scopeId", "data-v-c5e9f530"]]);
const MainTemplate_vue_vue_type_style_index_0_scoped_b3a195ec_lang = "";
const links = [
  {
    name: "\u041C\u042D\u0413\u041F\u0420 \u0420\u041A",
    link: "https://www.gov.kz/memleket/entities/ecogeo?lang=kk"
  },
  {
    name: "\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0441\u0430\u0439\u0442",
    link: "https://www.example.com/"
  },
  {
    name: "e-Otinish.kz",
    link: "https://eotinish.gov.kz/"
  },
  {
    name: "Documentolog",
    link: "https://docs.example.com/"
  },
  {
    name: "\u041F\u043E\u0447\u0442\u0430",
    link: "https://mail.example.com/"
  },
  {
    name: "e-gov.kz",
    link: "https://egov.kz/cms/ru"
  },
  {
    name: "\u0413\u043E\u0441\u0437\u0430\u043A\u0443\u043F\u043A\u0438",
    link: "https://www.goszakup.gov.kz/"
  },
  {
    name: "\u0418\u041F\u0421 \xAB\u04D8\u0434\u0456\u043B\u0435\u0442\xBB",
    link: "https://adilet.zan.kz/"
  }
];
const _sfc_main$L = {
  components: {
    BirthdayMonth,
    WeekendsDay,
    PageTemplate,
    MainMenu,
    BookingConference,
    QuotesDay
  },
  setup() {
    const leftDrawerOpen = ref(false);
    const rightDrawerOpen = ref(false);
    return {
      links,
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value;
      },
      rightDrawerOpen,
      toggleRightDrawer() {
        rightDrawerOpen.value = !rightDrawerOpen.value;
      }
    };
  },
  data() {
    return {
      bookingConferenceDialog: false,
      employee: JSON.parse(localStorage.getItem("employee")),
      conference: {
        time: ""
      }
    };
  },
  computed: {
    ...mapGetters({
      authenticated: "auth/authenticated",
      user: "auth/user"
    })
  },
  methods: {
    logout() {
      this.$store.dispatch("auth/signOut");
      this.$router.replace("/login");
    },
    async bookingConference() {
      this.bookingConferenceDialog = true;
      await this.$emitter.emit("bookingConferenceShow", true);
    },
    async getLastTodayBooking() {
      await Api.post("booking/conference/today/last").then((res) => {
        if (res.data.time_start) {
          this.conference = {
            time: res.data.time_start
          };
        }
      });
    }
  },
  created() {
    this.getLastTodayBooking();
    let self = this;
    this.$emitter.on("contentLoaded", function(value) {
      self.isLoading = value;
    });
  },
  mounted() {
  }
};
function _sfc_ssrRender$L(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  const _component_main_menu = resolveComponent("main-menu");
  const _component_weekends_day = resolveComponent("weekends-day");
  const _component_quotes_day = resolveComponent("quotes-day");
  const _component_birthday_month = resolveComponent("birthday-month");
  const _component_page_template = resolveComponent("page-template");
  const _component_booking_conference = resolveComponent("booking-conference");
  if (_ctx.user) {
    _push(ssrRenderComponent(QLayout, mergeProps({ view: "hHh lpR fFf" }, _attrs), {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(ssrRenderComponent(QHeader, {
            elevated: "",
            class: "bg-white text-dark",
            "height-hint": "98"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QToolbar, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        icon: "menu",
                        onClick: $setup.toggleLeftDrawer
                      }, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QToolbarTitle, null, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(_component_router_link, { to: "/home" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`<div class="logo flex items-center" data-v-b3a195ec${_scopeId5}>`);
                                  _push6(ssrRenderComponent(QAvatar, null, {
                                    default: withCtx((_7, _push7, _parent7, _scopeId6) => {
                                      if (_push7) {
                                        _push7(`<img${ssrRenderAttr("src", _imports_0)} data-v-b3a195ec${_scopeId6}>`);
                                      } else {
                                        return [
                                          createVNode("img", { src: _imports_0 })
                                        ];
                                      }
                                    }),
                                    _: 1
                                  }, _parent6, _scopeId5));
                                  _push6(`<span class="logo-title q-ml-sm" data-v-b3a195ec${_scopeId5}>\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443</span></div>`);
                                } else {
                                  return [
                                    createVNode("div", { class: "logo flex items-center" }, [
                                      createVNode(QAvatar, null, {
                                        default: withCtx(() => [
                                          createVNode("img", { src: _imports_0 })
                                        ]),
                                        _: 1
                                      }),
                                      createVNode("span", { class: "logo-title q-ml-sm" }, "\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443")
                                    ])
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(_component_router_link, { to: "/home" }, {
                                default: withCtx(() => [
                                  createVNode("div", { class: "logo flex items-center" }, [
                                    createVNode(QAvatar, null, {
                                      default: withCtx(() => [
                                        createVNode("img", { src: _imports_0 })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode("span", { class: "logo-title q-ml-sm" }, "\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443")
                                  ])
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(`<div id="main_links" class="flex flex-center" data-v-b3a195ec${_scopeId3}><div class="flex q-pa-xs q-gutter-x-sm" data-v-b3a195ec${_scopeId3}><!--[-->`);
                      ssrRenderList($setup.links, (item, i) => {
                        _push4(`<div data-v-b3a195ec${_scopeId3}><a${ssrRenderAttr("href", item.link)} target="_blank" data-v-b3a195ec${_scopeId3}>`);
                        _push4(ssrRenderComponent(QBtn, {
                          class: "bg-secondary text-white text-overline q-mb-xs",
                          size: "12px"
                        }, {
                          default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(item.name)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(item.name), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(`</a></div>`);
                      });
                      _push4(`<!--]--></div></div><div class="q-pr-lg" data-v-b3a195ec${_scopeId3}><div id="bookingBtn" class="flex items-center no-wrap" data-v-b3a195ec${_scopeId3}>`);
                      _push4(ssrRenderComponent(QIcon, {
                        left: "",
                        name: "alarm",
                        size: "xs"
                      }, null, _parent4, _scopeId3));
                      _push4(`<div class="title" data-v-b3a195ec${_scopeId3}>\u0411\u0440\u043E\u043D\u044C \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430</div>`);
                      if ($data.conference.time) {
                        _push4(`<div class="time" data-v-b3a195ec${_scopeId3}>${ssrInterpolate($data.conference.time)}</div>`);
                      } else {
                        _push4(`<!---->`);
                      }
                      _push4(`</div></div><div class="row items-center" data-v-b3a195ec${_scopeId3}><a href="#" class="flex column items-end" data-v-b3a195ec${_scopeId3}><span data-v-b3a195ec${_scopeId3}>${ssrInterpolate($data.employee.fullname)}</span>`);
                      if ($data.employee.profession) {
                        _push4(`<span class="text-caption" data-v-b3a195ec${_scopeId3}>( ${ssrInterpolate($data.employee.profession.name)} )</span>`);
                      } else {
                        _push4(`<!---->`);
                      }
                      _push4(`</a>`);
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        color: "secondary"
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QAvatar, { size: "24px" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  if ($data.employee.photo) {
                                    _push6(`<img${ssrRenderAttr("src", $data.employee.photo)} data-v-b3a195ec${_scopeId5}>`);
                                  } else {
                                    _push6(ssrRenderComponent(QIcon, {
                                      size: "sm",
                                      name: "account_circle"
                                    }, null, _parent6, _scopeId5));
                                  }
                                } else {
                                  return [
                                    $data.employee.photo ? (openBlock(), createBlock("img", {
                                      key: 0,
                                      src: $data.employee.photo
                                    }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                                      key: 1,
                                      size: "sm",
                                      name: "account_circle"
                                    }))
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QAvatar, { size: "24px" }, {
                                default: withCtx(() => [
                                  $data.employee.photo ? (openBlock(), createBlock("img", {
                                    key: 0,
                                    src: $data.employee.photo
                                  }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                                    key: 1,
                                    size: "sm",
                                    name: "account_circle"
                                  }))
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QMenu, {
                        "transition-show": "flip-right",
                        "transition-hide": "flip-left",
                        anchor: "center middle",
                        self: "center middle",
                        fit: ""
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QList, { style: { "min-width": "100px" } }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(ssrRenderComponent(QItem, { clickable: "" }, {
                                    default: withCtx((_7, _push7, _parent7, _scopeId6) => {
                                      if (_push7) {
                                        _push7(ssrRenderComponent(QItemSection, null, {
                                          default: withCtx((_8, _push8, _parent8, _scopeId7) => {
                                            if (_push8) {
                                              _push8(ssrRenderComponent(_component_router_link, { to: "/profile" }, {
                                                default: withCtx((_9, _push9, _parent9, _scopeId8) => {
                                                  if (_push9) {
                                                    _push9(`\u041F\u0440\u043E\u0444\u0438\u043B\u044C`);
                                                  } else {
                                                    return [
                                                      createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                                    ];
                                                  }
                                                }),
                                                _: 1
                                              }, _parent8, _scopeId7));
                                            } else {
                                              return [
                                                createVNode(_component_router_link, { to: "/profile" }, {
                                                  default: withCtx(() => [
                                                    createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                                  ]),
                                                  _: 1
                                                })
                                              ];
                                            }
                                          }),
                                          _: 1
                                        }, _parent7, _scopeId6));
                                        _push7(ssrRenderComponent(QIcon, {
                                          size: "1.4rem",
                                          name: "account_circle"
                                        }, null, _parent7, _scopeId6));
                                      } else {
                                        return [
                                          createVNode(QItemSection, null, {
                                            default: withCtx(() => [
                                              createVNode(_component_router_link, { to: "/profile" }, {
                                                default: withCtx(() => [
                                                  createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                                ]),
                                                _: 1
                                              })
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(QIcon, {
                                            size: "1.4rem",
                                            name: "account_circle"
                                          })
                                        ];
                                      }
                                    }),
                                    _: 1
                                  }, _parent6, _scopeId5));
                                  _push6(ssrRenderComponent(QSeparator, null, null, _parent6, _scopeId5));
                                  _push6(ssrRenderComponent(QItem, {
                                    clickable: "",
                                    onClick: ($event) => $options.logout()
                                  }, {
                                    default: withCtx((_7, _push7, _parent7, _scopeId6) => {
                                      if (_push7) {
                                        _push7(ssrRenderComponent(QItemSection, null, {
                                          default: withCtx((_8, _push8, _parent8, _scopeId7) => {
                                            if (_push8) {
                                              _push8(`\u0412\u044B\u0439\u0442\u0438`);
                                            } else {
                                              return [
                                                createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                              ];
                                            }
                                          }),
                                          _: 1
                                        }, _parent7, _scopeId6));
                                        _push7(ssrRenderComponent(QIcon, {
                                          size: "1.4rem",
                                          name: "logout"
                                        }, null, _parent7, _scopeId6));
                                      } else {
                                        return [
                                          createVNode(QItemSection, null, {
                                            default: withCtx(() => [
                                              createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(QIcon, {
                                            size: "1.4rem",
                                            name: "logout"
                                          })
                                        ];
                                      }
                                    }),
                                    _: 1
                                  }, _parent6, _scopeId5));
                                } else {
                                  return [
                                    createVNode(QItem, { clickable: "" }, {
                                      default: withCtx(() => [
                                        createVNode(QItemSection, null, {
                                          default: withCtx(() => [
                                            createVNode(_component_router_link, { to: "/profile" }, {
                                              default: withCtx(() => [
                                                createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                              ]),
                                              _: 1
                                            })
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(QIcon, {
                                          size: "1.4rem",
                                          name: "account_circle"
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QSeparator),
                                    createVNode(QItem, {
                                      clickable: "",
                                      onClick: ($event) => $options.logout()
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QItemSection, null, {
                                          default: withCtx(() => [
                                            createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(QIcon, {
                                          size: "1.4rem",
                                          name: "logout"
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["onClick"])
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QList, { style: { "min-width": "100px" } }, {
                                default: withCtx(() => [
                                  createVNode(QItem, { clickable: "" }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createVNode(_component_router_link, { to: "/profile" }, {
                                            default: withCtx(() => [
                                              createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QIcon, {
                                        size: "1.4rem",
                                        name: "account_circle"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QSeparator),
                                  createVNode(QItem, {
                                    clickable: "",
                                    onClick: ($event) => $options.logout()
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QIcon, {
                                        size: "1.4rem",
                                        name: "logout"
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(`</div><div class="row items-center" data-v-b3a195ec${_scopeId3}>`);
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        color: "secondary",
                        icon: "event"
                      }, null, _parent4, _scopeId3));
                      _push4(`</div>`);
                      _push4(ssrRenderComponent(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        icon: "menu",
                        onClick: $setup.toggleRightDrawer
                      }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          round: "",
                          icon: "menu",
                          onClick: $setup.toggleLeftDrawer
                        }, null, 8, ["onClick"]),
                        createVNode(QToolbarTitle, null, {
                          default: withCtx(() => [
                            createVNode(_component_router_link, { to: "/home" }, {
                              default: withCtx(() => [
                                createVNode("div", { class: "logo flex items-center" }, [
                                  createVNode(QAvatar, null, {
                                    default: withCtx(() => [
                                      createVNode("img", { src: _imports_0 })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode("span", { class: "logo-title q-ml-sm" }, "\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443")
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode("div", {
                          id: "main_links",
                          class: "flex flex-center"
                        }, [
                          createVNode("div", { class: "flex q-pa-xs q-gutter-x-sm" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList($setup.links, (item, i) => {
                              return openBlock(), createBlock("div", { key: i }, [
                                createVNode("a", {
                                  href: item.link,
                                  target: "_blank"
                                }, [
                                  createVNode(QBtn, {
                                    class: "bg-secondary text-white text-overline q-mb-xs",
                                    size: "12px"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(item.name), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ], 8, ["href"])
                              ]);
                            }), 128))
                          ])
                        ]),
                        createVNode("div", { class: "q-pr-lg" }, [
                          createVNode("div", {
                            id: "bookingBtn",
                            class: "flex items-center no-wrap",
                            onClick: ($event) => $options.bookingConference()
                          }, [
                            createVNode(QIcon, {
                              left: "",
                              name: "alarm",
                              size: "xs"
                            }),
                            createVNode("div", { class: "title" }, "\u0411\u0440\u043E\u043D\u044C \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                            $data.conference.time ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "time"
                            }, toDisplayString($data.conference.time), 1)) : createCommentVNode("", true)
                          ], 8, ["onClick"])
                        ]),
                        createVNode("div", { class: "row items-center" }, [
                          createVNode("a", {
                            href: "#",
                            class: "flex column items-end"
                          }, [
                            createVNode("span", null, toDisplayString($data.employee.fullname), 1),
                            $data.employee.profession ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-caption"
                            }, "( " + toDisplayString($data.employee.profession.name) + " )", 1)) : createCommentVNode("", true)
                          ]),
                          createVNode(QBtn, {
                            dense: "",
                            flat: "",
                            round: "",
                            color: "secondary"
                          }, {
                            default: withCtx(() => [
                              createVNode(QAvatar, { size: "24px" }, {
                                default: withCtx(() => [
                                  $data.employee.photo ? (openBlock(), createBlock("img", {
                                    key: 0,
                                    src: $data.employee.photo
                                  }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                                    key: 1,
                                    size: "sm",
                                    name: "account_circle"
                                  }))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(QMenu, {
                            "transition-show": "flip-right",
                            "transition-hide": "flip-left",
                            anchor: "center middle",
                            self: "center middle",
                            fit: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(QList, { style: { "min-width": "100px" } }, {
                                default: withCtx(() => [
                                  createVNode(QItem, { clickable: "" }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createVNode(_component_router_link, { to: "/profile" }, {
                                            default: withCtx(() => [
                                              createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QIcon, {
                                        size: "1.4rem",
                                        name: "account_circle"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QSeparator),
                                  createVNode(QItem, {
                                    clickable: "",
                                    onClick: ($event) => $options.logout()
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QIcon, {
                                        size: "1.4rem",
                                        name: "logout"
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        createVNode("div", { class: "row items-center" }, [
                          createVNode(QBtn, {
                            dense: "",
                            flat: "",
                            round: "",
                            color: "secondary",
                            icon: "event"
                          })
                        ]),
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          round: "",
                          icon: "menu",
                          onClick: $setup.toggleRightDrawer
                        }, null, 8, ["onClick"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QToolbar, null, {
                    default: withCtx(() => [
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        icon: "menu",
                        onClick: $setup.toggleLeftDrawer
                      }, null, 8, ["onClick"]),
                      createVNode(QToolbarTitle, null, {
                        default: withCtx(() => [
                          createVNode(_component_router_link, { to: "/home" }, {
                            default: withCtx(() => [
                              createVNode("div", { class: "logo flex items-center" }, [
                                createVNode(QAvatar, null, {
                                  default: withCtx(() => [
                                    createVNode("img", { src: _imports_0 })
                                  ]),
                                  _: 1
                                }),
                                createVNode("span", { class: "logo-title q-ml-sm" }, "\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443")
                              ])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode("div", {
                        id: "main_links",
                        class: "flex flex-center"
                      }, [
                        createVNode("div", { class: "flex q-pa-xs q-gutter-x-sm" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList($setup.links, (item, i) => {
                            return openBlock(), createBlock("div", { key: i }, [
                              createVNode("a", {
                                href: item.link,
                                target: "_blank"
                              }, [
                                createVNode(QBtn, {
                                  class: "bg-secondary text-white text-overline q-mb-xs",
                                  size: "12px"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.name), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ], 8, ["href"])
                            ]);
                          }), 128))
                        ])
                      ]),
                      createVNode("div", { class: "q-pr-lg" }, [
                        createVNode("div", {
                          id: "bookingBtn",
                          class: "flex items-center no-wrap",
                          onClick: ($event) => $options.bookingConference()
                        }, [
                          createVNode(QIcon, {
                            left: "",
                            name: "alarm",
                            size: "xs"
                          }),
                          createVNode("div", { class: "title" }, "\u0411\u0440\u043E\u043D\u044C \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                          $data.conference.time ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "time"
                          }, toDisplayString($data.conference.time), 1)) : createCommentVNode("", true)
                        ], 8, ["onClick"])
                      ]),
                      createVNode("div", { class: "row items-center" }, [
                        createVNode("a", {
                          href: "#",
                          class: "flex column items-end"
                        }, [
                          createVNode("span", null, toDisplayString($data.employee.fullname), 1),
                          $data.employee.profession ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-caption"
                          }, "( " + toDisplayString($data.employee.profession.name) + " )", 1)) : createCommentVNode("", true)
                        ]),
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          round: "",
                          color: "secondary"
                        }, {
                          default: withCtx(() => [
                            createVNode(QAvatar, { size: "24px" }, {
                              default: withCtx(() => [
                                $data.employee.photo ? (openBlock(), createBlock("img", {
                                  key: 0,
                                  src: $data.employee.photo
                                }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                                  key: 1,
                                  size: "sm",
                                  name: "account_circle"
                                }))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(QMenu, {
                          "transition-show": "flip-right",
                          "transition-hide": "flip-left",
                          anchor: "center middle",
                          self: "center middle",
                          fit: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QList, { style: { "min-width": "100px" } }, {
                              default: withCtx(() => [
                                createVNode(QItem, { clickable: "" }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createVNode(_component_router_link, { to: "/profile" }, {
                                          default: withCtx(() => [
                                            createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QIcon, {
                                      size: "1.4rem",
                                      name: "account_circle"
                                    })
                                  ]),
                                  _: 1
                                }),
                                createVNode(QSeparator),
                                createVNode(QItem, {
                                  clickable: "",
                                  onClick: ($event) => $options.logout()
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QIcon, {
                                      size: "1.4rem",
                                      name: "logout"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["onClick"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      createVNode("div", { class: "row items-center" }, [
                        createVNode(QBtn, {
                          dense: "",
                          flat: "",
                          round: "",
                          color: "secondary",
                          icon: "event"
                        })
                      ]),
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        icon: "menu",
                        onClick: $setup.toggleRightDrawer
                      }, null, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QDrawer, {
            "show-if-above": "",
            modelValue: $setup.leftDrawerOpen,
            "onUpdate:modelValue": ($event) => $setup.leftDrawerOpen = $event,
            side: "left",
            bordered: "",
            width: "260"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_main_menu, null, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(_component_main_menu)
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QDrawer, {
            "show-if-above": "",
            modelValue: $setup.rightDrawerOpen,
            "onUpdate:modelValue": ($event) => $setup.rightDrawerOpen = $event,
            side: "right",
            bordered: "",
            width: "270"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QScrollArea, { style: { "height": "calc(100vh - 100px)" } }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(_component_weekends_day, null, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(_component_quotes_day, null, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(_component_birthday_month, null, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(_component_weekends_day),
                        createVNode(_component_quotes_day),
                        createVNode(_component_birthday_month)
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QScrollArea, { style: { "height": "calc(100vh - 100px)" } }, {
                    default: withCtx(() => [
                      createVNode(_component_weekends_day),
                      createVNode(_component_quotes_day),
                      createVNode(_component_birthday_month)
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QPageContainer, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_page_template, {
                  title: _ctx.$route.name
                }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(_component_page_template, {
                    title: _ctx.$route.name
                  }, null, 8, ["title"])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QFooter, {
            class: "bg-grey-10 text-white",
            id: "main_footer"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QToolbar, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QToolbarTitle, { class: "flex justify-between" }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(`<div class="text-overline" data-v-b3a195ec${_scopeId4}>\u0410\u041E \xAB\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443\xBB</div><div class="text-overline" data-v-b3a195ec${_scopeId4}>\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439</div><div class="text-overline" data-v-b3a195ec${_scopeId4}>2022</div>`);
                          } else {
                            return [
                              createVNode("div", { class: "text-overline" }, "\u0410\u041E \xAB\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443\xBB"),
                              createVNode("div", { class: "text-overline" }, "\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"),
                              createVNode("div", { class: "text-overline" }, "2022")
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QToolbarTitle, { class: "flex justify-between" }, {
                          default: withCtx(() => [
                            createVNode("div", { class: "text-overline" }, "\u0410\u041E \xAB\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443\xBB"),
                            createVNode("div", { class: "text-overline" }, "\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"),
                            createVNode("div", { class: "text-overline" }, "2022")
                          ]),
                          _: 1
                        })
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QToolbar, null, {
                    default: withCtx(() => [
                      createVNode(QToolbarTitle, { class: "flex justify-between" }, {
                        default: withCtx(() => [
                          createVNode("div", { class: "text-overline" }, "\u0410\u041E \xAB\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443\xBB"),
                          createVNode("div", { class: "text-overline" }, "\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"),
                          createVNode("div", { class: "text-overline" }, "2022")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(_component_booking_conference, null, null, _parent2, _scopeId));
        } else {
          return [
            createVNode(QHeader, {
              elevated: "",
              class: "bg-white text-dark",
              "height-hint": "98"
            }, {
              default: withCtx(() => [
                createVNode(QToolbar, null, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      dense: "",
                      flat: "",
                      round: "",
                      icon: "menu",
                      onClick: $setup.toggleLeftDrawer
                    }, null, 8, ["onClick"]),
                    createVNode(QToolbarTitle, null, {
                      default: withCtx(() => [
                        createVNode(_component_router_link, { to: "/home" }, {
                          default: withCtx(() => [
                            createVNode("div", { class: "logo flex items-center" }, [
                              createVNode(QAvatar, null, {
                                default: withCtx(() => [
                                  createVNode("img", { src: _imports_0 })
                                ]),
                                _: 1
                              }),
                              createVNode("span", { class: "logo-title q-ml-sm" }, "\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443")
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode("div", {
                      id: "main_links",
                      class: "flex flex-center"
                    }, [
                      createVNode("div", { class: "flex q-pa-xs q-gutter-x-sm" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList($setup.links, (item, i) => {
                          return openBlock(), createBlock("div", { key: i }, [
                            createVNode("a", {
                              href: item.link,
                              target: "_blank"
                            }, [
                              createVNode(QBtn, {
                                class: "bg-secondary text-white text-overline q-mb-xs",
                                size: "12px"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.name), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ], 8, ["href"])
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("div", { class: "q-pr-lg" }, [
                      createVNode("div", {
                        id: "bookingBtn",
                        class: "flex items-center no-wrap",
                        onClick: ($event) => $options.bookingConference()
                      }, [
                        createVNode(QIcon, {
                          left: "",
                          name: "alarm",
                          size: "xs"
                        }),
                        createVNode("div", { class: "title" }, "\u0411\u0440\u043E\u043D\u044C \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446 \u0437\u0430\u043B\u0430"),
                        $data.conference.time ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "time"
                        }, toDisplayString($data.conference.time), 1)) : createCommentVNode("", true)
                      ], 8, ["onClick"])
                    ]),
                    createVNode("div", { class: "row items-center" }, [
                      createVNode("a", {
                        href: "#",
                        class: "flex column items-end"
                      }, [
                        createVNode("span", null, toDisplayString($data.employee.fullname), 1),
                        $data.employee.profession ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-caption"
                        }, "( " + toDisplayString($data.employee.profession.name) + " )", 1)) : createCommentVNode("", true)
                      ]),
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        color: "secondary"
                      }, {
                        default: withCtx(() => [
                          createVNode(QAvatar, { size: "24px" }, {
                            default: withCtx(() => [
                              $data.employee.photo ? (openBlock(), createBlock("img", {
                                key: 0,
                                src: $data.employee.photo
                              }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                                key: 1,
                                size: "sm",
                                name: "account_circle"
                              }))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(QMenu, {
                        "transition-show": "flip-right",
                        "transition-hide": "flip-left",
                        anchor: "center middle",
                        self: "center middle",
                        fit: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(QList, { style: { "min-width": "100px" } }, {
                            default: withCtx(() => [
                              createVNode(QItem, { clickable: "" }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, null, {
                                    default: withCtx(() => [
                                      createVNode(_component_router_link, { to: "/profile" }, {
                                        default: withCtx(() => [
                                          createTextVNode("\u041F\u0440\u043E\u0444\u0438\u043B\u044C")
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QIcon, {
                                    size: "1.4rem",
                                    name: "account_circle"
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QSeparator),
                              createVNode(QItem, {
                                clickable: "",
                                onClick: ($event) => $options.logout()
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, null, {
                                    default: withCtx(() => [
                                      createTextVNode("\u0412\u044B\u0439\u0442\u0438")
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QIcon, {
                                    size: "1.4rem",
                                    name: "logout"
                                  })
                                ]),
                                _: 1
                              }, 8, ["onClick"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode("div", { class: "row items-center" }, [
                      createVNode(QBtn, {
                        dense: "",
                        flat: "",
                        round: "",
                        color: "secondary",
                        icon: "event"
                      })
                    ]),
                    createVNode(QBtn, {
                      dense: "",
                      flat: "",
                      round: "",
                      icon: "menu",
                      onClick: $setup.toggleRightDrawer
                    }, null, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createVNode(QDrawer, {
              "show-if-above": "",
              modelValue: $setup.leftDrawerOpen,
              "onUpdate:modelValue": ($event) => $setup.leftDrawerOpen = $event,
              side: "left",
              bordered: "",
              width: "260"
            }, {
              default: withCtx(() => [
                createVNode(_component_main_menu)
              ]),
              _: 1
            }, 8, ["modelValue", "onUpdate:modelValue"]),
            createVNode(QDrawer, {
              "show-if-above": "",
              modelValue: $setup.rightDrawerOpen,
              "onUpdate:modelValue": ($event) => $setup.rightDrawerOpen = $event,
              side: "right",
              bordered: "",
              width: "270"
            }, {
              default: withCtx(() => [
                createVNode(QScrollArea, { style: { "height": "calc(100vh - 100px)" } }, {
                  default: withCtx(() => [
                    createVNode(_component_weekends_day),
                    createVNode(_component_quotes_day),
                    createVNode(_component_birthday_month)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue", "onUpdate:modelValue"]),
            createVNode(QPageContainer, null, {
              default: withCtx(() => [
                createVNode(_component_page_template, {
                  title: _ctx.$route.name
                }, null, 8, ["title"])
              ]),
              _: 1
            }),
            createVNode(QFooter, {
              class: "bg-grey-10 text-white",
              id: "main_footer"
            }, {
              default: withCtx(() => [
                createVNode(QToolbar, null, {
                  default: withCtx(() => [
                    createVNode(QToolbarTitle, { class: "flex justify-between" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "text-overline" }, "\u0410\u041E \xAB\u0416\u0430\u0441\u044B\u043B \u0414\u0430\u043C\u0443\xBB"),
                        createVNode("div", { class: "text-overline" }, "\u0414\u0435\u043F\u0430\u0440\u0442\u0430\u043C\u0435\u043D\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"),
                        createVNode("div", { class: "text-overline" }, "2022")
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createVNode(_component_booking_conference)
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$L = _sfc_main$L.setup;
_sfc_main$L.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/MainTemplate.vue");
  return _sfc_setup$L ? _sfc_setup$L(props, ctx) : void 0;
};
const MainTemplate = /* @__PURE__ */ _export_sfc(_sfc_main$L, [["ssrRender", _sfc_ssrRender$L], ["__scopeId", "data-v-b3a195ec"]]);
const index = "";
const _sfc_main$K = {
  props: ["getPhoto", "setPhoto"],
  components: {
    VueCropper
  },
  data() {
    return {
      dialog: false,
      img: "",
      file: null,
      croppedImage: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZyBmaWxsPSIjNTQ1OTVkIj4KICAgIDxwYXRoIGQ9Ik0gMTAgMTEgQyA0LjA4IDExIDIgMTQgMiAxNiBMIDIgMTkgTCAxOCAxOSBMIDE4IDE2IEMgMTggMTQgMTUuOTIgMTEgMTAgMTEgWiIvPgogICAgPGNpcmNsZSBjeD0iMTAiIGN5PSI1LjUiIHI9IjQuNSIvPgogIDwvZz4KPC9zdmc+",
      show: false,
      defaultImage: ""
    };
  },
  methods: {
    uploadPhoto() {
      this.show = true;
      this.img = URL.createObjectURL(this.file);
    },
    getCropData() {
      this.$refs.cropper.getCropData((data) => {
        this.croppedImage = data;
        this.getPhoto(this.croppedImage);
        this.dialog = false;
      });
    }
  },
  mounted() {
    if (this.setPhoto) {
      this.croppedImage = this.setPhoto;
    }
  }
};
function _sfc_ssrRender$K(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_vue_cropper = resolveComponent("vue-cropper");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    flat: "",
    class: "profile_photo q-py-sm flex items-center justify-center",
    style: { "width": "320px", "height": "auto", "cursor": "pointer" },
    onClick: ($event) => $data.dialog = true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<img${ssrRenderAttr("src", $data.croppedImage)} width="300" height="300"${_scopeId}>`);
        _push2(ssrRenderComponent(QBtn, {
          color: "red lighten-2",
          size: "sm",
          label: "\u0424\u043E\u0442\u043E",
          "icon-right": "upload",
          class: "full-width"
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode("img", {
            src: $data.croppedImage,
            width: "300",
            height: "300"
          }, null, 8, ["src"]),
          createVNode(QBtn, {
            color: "red lighten-2",
            size: "sm",
            label: "\u0424\u043E\u0442\u043E",
            "icon-right": "upload",
            class: "full-width"
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, {
          flat: "",
          bordered: ""
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, { class: "text-h5 grey lighten-2" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u0424\u043E\u0442\u043E`);
                  } else {
                    return [
                      createTextVNode("\u0424\u043E\u0442\u043E")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QFile, {
                      label: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E",
                      filled: "",
                      modelValue: $data.file,
                      "onUpdate:modelValue": [($event) => $data.file = $event, ($event) => $options.uploadPhoto()]
                    }, {
                      prepend: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QIcon, { name: "photo" }, null, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QIcon, { name: "photo" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QFile, {
                        label: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E",
                        filled: "",
                        modelValue: $data.file,
                        "onUpdate:modelValue": [($event) => $data.file = $event, ($event) => $options.uploadPhoto()]
                      }, {
                        prepend: withCtx(() => [
                          createVNode(QIcon, { name: "photo" })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              if ($data.show) {
                _push3(ssrRenderComponent(QCardSection, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<div style="${ssrRenderStyle({ "width": "500px", "height": "500px" })}"${_scopeId3}>`);
                      _push4(ssrRenderComponent(_component_vue_cropper, {
                        autoCrop: "",
                        img: $data.img,
                        ref: "cropper",
                        centerBox: "",
                        fixed: "",
                        fixedNumber: [1, 1]
                      }, null, _parent4, _scopeId3));
                      _push4(`</div>`);
                    } else {
                      return [
                        createVNode("div", { style: { "width": "500px", "height": "500px" } }, [
                          createVNode(_component_vue_cropper, {
                            autoCrop: "",
                            img: $data.img,
                            ref: "cropper",
                            centerBox: "",
                            fixed: "",
                            fixedNumber: [1, 1]
                          }, null, 8, ["img"])
                        ])
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QBtn, {
                      class: "full-width",
                      onClick: ($event) => $options.getCropData(),
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      color: "primary",
                      icon: "camera"
                    }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QBtn, {
                        class: "full-width",
                        onClick: ($event) => $options.getCropData(),
                        label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                        color: "primary",
                        icon: "camera"
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, { class: "text-h5 grey lighten-2" }, {
                  default: withCtx(() => [
                    createTextVNode("\u0424\u043E\u0442\u043E")
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode(QFile, {
                      label: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E",
                      filled: "",
                      modelValue: $data.file,
                      "onUpdate:modelValue": [($event) => $data.file = $event, ($event) => $options.uploadPhoto()]
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "photo" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }),
                $data.show ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                  default: withCtx(() => [
                    createVNode("div", { style: { "width": "500px", "height": "500px" } }, [
                      createVNode(_component_vue_cropper, {
                        autoCrop: "",
                        img: $data.img,
                        ref: "cropper",
                        centerBox: "",
                        fixed: "",
                        fixedNumber: [1, 1]
                      }, null, 8, ["img"])
                    ])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      class: "full-width",
                      onClick: ($event) => $options.getCropData(),
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      color: "primary",
                      icon: "camera"
                    }, null, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, {
            flat: "",
            bordered: ""
          }, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "text-h5 grey lighten-2" }, {
                default: withCtx(() => [
                  createTextVNode("\u0424\u043E\u0442\u043E")
                ]),
                _: 1
              }),
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  createVNode(QFile, {
                    label: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E",
                    filled: "",
                    modelValue: $data.file,
                    "onUpdate:modelValue": [($event) => $data.file = $event, ($event) => $options.uploadPhoto()]
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "photo" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              $data.show ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                default: withCtx(() => [
                  createVNode("div", { style: { "width": "500px", "height": "500px" } }, [
                    createVNode(_component_vue_cropper, {
                      autoCrop: "",
                      img: $data.img,
                      ref: "cropper",
                      centerBox: "",
                      fixed: "",
                      fixedNumber: [1, 1]
                    }, null, 8, ["img"])
                  ])
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    class: "full-width",
                    onClick: ($event) => $options.getCropData(),
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    icon: "camera"
                  }, null, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$K = _sfc_main$K.setup;
_sfc_main$K.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ProfileAvatar.vue");
  return _sfc_setup$K ? _sfc_setup$K(props, ctx) : void 0;
};
const ProfileAvatar = /* @__PURE__ */ _export_sfc(_sfc_main$K, [["ssrRender", _sfc_ssrRender$K]]);
const _sfc_main$J = {
  props: ["label"],
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      items: []
    };
  },
  methods: {
    async getList() {
      await getProfessions().then((response) => {
        this.items = response;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$J(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    options: $data.items,
    "option-value": "id",
    "option-label": "name",
    label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C"
  }, _attrs), null, _parent));
}
const _sfc_setup$J = _sfc_main$J.setup;
_sfc_main$J.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectProfession.vue");
  return _sfc_setup$J ? _sfc_setup$J(props, ctx) : void 0;
};
const SelectProfession = /* @__PURE__ */ _export_sfc(_sfc_main$J, [["ssrRender", _sfc_ssrRender$J]]);
const _sfc_main$I = {
  props: ["label"],
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      items: []
    };
  },
  methods: {
    async getList() {
      await getStatus().then((response) => {
        this.items = response;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$I(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    options: $data.items,
    "option-value": "id",
    "option-label": "name",
    label: "\u0421\u0442\u0430\u0442\u0443\u0441"
  }, _attrs), null, _parent));
}
const _sfc_setup$I = _sfc_main$I.setup;
_sfc_main$I.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectEmployeeStatus.vue");
  return _sfc_setup$I ? _sfc_setup$I(props, ctx) : void 0;
};
const SelectEmployeeStatus = /* @__PURE__ */ _export_sfc(_sfc_main$I, [["ssrRender", _sfc_ssrRender$I]]);
const _sfc_main$H = {
  setup() {
    const selected_employee = ref("");
    return { selected_employee };
  },
  props: ["employee"],
  data() {
    return {
      employees: []
    };
  },
  methods: {
    async getEmployee() {
      await getEmployeeNames().then((response) => {
        this.employees = response;
      });
    }
  },
  created() {
    this.getEmployee();
  }
};
function _sfc_ssrRender$H(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.selected_employee,
    "onUpdate:modelValue": ($event) => $setup.selected_employee = $event,
    options: $data.employees,
    "option-value": "id",
    "option-label": (item) => item.lastname + " " + item.firstname + " " + item.middlename,
    label: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A",
    onInput: ($event) => _ctx.$emit("update:modelValue", $event.target.value)
  }, _attrs), null, _parent));
}
const _sfc_setup$H = _sfc_main$H.setup;
_sfc_main$H.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectEmployee.vue");
  return _sfc_setup$H ? _sfc_setup$H(props, ctx) : void 0;
};
const SelectEmployee = /* @__PURE__ */ _export_sfc(_sfc_main$H, [["ssrRender", _sfc_ssrRender$H]]);
const _sfc_main$G = {
  props: ["employeeData"],
  components: {
    SelectEmployeeStatus,
    SelectProfession,
    SelectDepartment,
    ProfileAvatar,
    SelectEmployee
  },
  data() {
    return {
      date: new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().substr(0, 10),
      dateFormatted: this.formatDate(new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().substr(0, 10)),
      menu: false,
      user: {},
      departments: [],
      professions: [],
      statuses: [],
      errors: [],
      employee: {},
      employee_id: this.employeeData.id,
      permission: false,
      photo: "",
      setPhoto: ""
    };
  },
  computed: {
    computedDateFormatted() {
      return this.formatDate(this.date);
    }
  },
  watch: {
    date() {
      this.dateFormatted = this.formatDate(this.date);
    }
  },
  methods: {
    getPhoto(data) {
      this.photo = data;
    },
    formatDate(date) {
      if (!date)
        return null;
      return this.$moment(date).format("YYYY-MM-DD");
    },
    parseDate(date) {
      if (!date)
        return null;
      return this.$moment(date).format("YYYY-MM-DD");
    },
    updateData() {
      this.employee.department_id = this.employee.department ? this.employee.department.id : null;
      this.employee.profession_id = this.employee.department ? this.employee.profession.id : null;
      this.employee.employee_status_id = this.employee.status ? this.employee.status.id : null;
      updateEmployee(this.employee_id, this.employee).then((res) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      });
    },
    async getData() {
      await getEmployee(this.employee_id).then((response) => {
        this.employee = response;
        this.setPhoto = response.photo_base64;
      });
    }
  },
  created() {
    this.getData();
  },
  mounted() {
  }
};
function _sfc_ssrRender$G(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_ProfileAvatar = resolveComponent("ProfileAvatar");
  const _component_select_employee = resolveComponent("select-employee");
  const _component_select_employee_status = resolveComponent("select-employee-status");
  const _component_select_department = resolveComponent("select-department");
  const _component_select_profession = resolveComponent("select-profession");
  _push(ssrRenderComponent(QCard, mergeProps({
    bordered: "",
    flat: "",
    class: "q-mb-lg fullwidth-card"
  }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.setPhoto) {
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_ProfileAvatar, {
                  getPhoto: $options.getPhoto,
                  setPhoto: $data.setPhoto
                }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(_component_ProfileAvatar, {
                    getPhoto: $options.getPhoto,
                    setPhoto: $data.setPhoto
                  }, null, 8, ["getPhoto", "setPhoto"])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_employee, {
                label: "\u0417\u0430\u043C\u0435\u0449\u0430\u044E\u0448\u0438\u0439",
                modelValue: $data.employee.acting,
                "onUpdate:modelValue": ($event) => $data.employee.acting = $event,
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                label: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
                class: "col",
                modelValue: $data.employee.lastname,
                "onUpdate:modelValue": ($event) => $data.employee.lastname = $event
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                label: "\u0418\u043C\u044F",
                class: "col",
                modelValue: $data.employee.firstname,
                "onUpdate:modelValue": ($event) => $data.employee.firstname = $event
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                label: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u0430",
                class: "col",
                modelValue: $data.employee.middlename,
                "onUpdate:modelValue": ($event) => $data.employee.middlename = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_employee_status, {
                modelValue: $data.employee.status,
                "onUpdate:modelValue": ($event) => $data.employee.status = $event,
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(_component_select_department, {
                modelValue: $data.employee.department,
                "onUpdate:modelValue": ($event) => $data.employee.department = $event,
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(_component_select_profession, {
                modelValue: $data.employee.profession,
                "onUpdate:modelValue": ($event) => $data.employee.profession = $event,
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.birthdate,
                "onUpdate:modelValue": ($event) => $data.employee.birthdate = $event,
                type: "date",
                hint: "\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                style: { "width": "200px" }
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.description,
                "onUpdate:modelValue": ($event) => $data.employee.description = $event,
                filled: "",
                type: "textarea",
                label: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(_component_select_employee, {
                    label: "\u0417\u0430\u043C\u0435\u0449\u0430\u044E\u0448\u0438\u0439",
                    modelValue: $data.employee.acting,
                    "onUpdate:modelValue": ($event) => $data.employee.acting = $event,
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(QInput, {
                    label: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
                    class: "col",
                    modelValue: $data.employee.lastname,
                    "onUpdate:modelValue": ($event) => $data.employee.lastname = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QInput, {
                    label: "\u0418\u043C\u044F",
                    class: "col",
                    modelValue: $data.employee.firstname,
                    "onUpdate:modelValue": ($event) => $data.employee.firstname = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QInput, {
                    label: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u0430",
                    class: "col",
                    modelValue: $data.employee.middlename,
                    "onUpdate:modelValue": ($event) => $data.employee.middlename = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(_component_select_employee_status, {
                    modelValue: $data.employee.status,
                    "onUpdate:modelValue": ($event) => $data.employee.status = $event,
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_component_select_department, {
                    modelValue: $data.employee.department,
                    "onUpdate:modelValue": ($event) => $data.employee.department = $event,
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_component_select_profession, {
                    modelValue: $data.employee.profession,
                    "onUpdate:modelValue": ($event) => $data.employee.profession = $event,
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(QInput, {
                    modelValue: $data.employee.birthdate,
                    "onUpdate:modelValue": ($event) => $data.employee.birthdate = $event,
                    type: "date",
                    hint: "\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                    style: { "width": "200px" }
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(QInput, {
                    modelValue: $data.employee.description,
                    "onUpdate:modelValue": ($event) => $data.employee.description = $event,
                    filled: "",
                    type: "textarea",
                    label: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                onClick: ($event) => $options.updateData(),
                color: "primary",
                icon: "save",
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  onClick: ($event) => $options.updateData(),
                  color: "primary",
                  icon: "save",
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                }, null, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          $data.setPhoto ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
            default: withCtx(() => [
              createVNode(_component_ProfileAvatar, {
                getPhoto: $options.getPhoto,
                setPhoto: $data.setPhoto
              }, null, 8, ["getPhoto", "setPhoto"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(_component_select_employee, {
                  label: "\u0417\u0430\u043C\u0435\u0449\u0430\u044E\u0448\u0438\u0439",
                  modelValue: $data.employee.acting,
                  "onUpdate:modelValue": ($event) => $data.employee.acting = $event,
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(QInput, {
                  label: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
                  class: "col",
                  modelValue: $data.employee.lastname,
                  "onUpdate:modelValue": ($event) => $data.employee.lastname = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  label: "\u0418\u043C\u044F",
                  class: "col",
                  modelValue: $data.employee.firstname,
                  "onUpdate:modelValue": ($event) => $data.employee.firstname = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  label: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u0430",
                  class: "col",
                  modelValue: $data.employee.middlename,
                  "onUpdate:modelValue": ($event) => $data.employee.middlename = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(_component_select_employee_status, {
                  modelValue: $data.employee.status,
                  "onUpdate:modelValue": ($event) => $data.employee.status = $event,
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(_component_select_department, {
                  modelValue: $data.employee.department,
                  "onUpdate:modelValue": ($event) => $data.employee.department = $event,
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(_component_select_profession, {
                  modelValue: $data.employee.profession,
                  "onUpdate:modelValue": ($event) => $data.employee.profession = $event,
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(QInput, {
                  modelValue: $data.employee.birthdate,
                  "onUpdate:modelValue": ($event) => $data.employee.birthdate = $event,
                  type: "date",
                  hint: "\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                  style: { "width": "200px" }
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(QInput, {
                  modelValue: $data.employee.description,
                  "onUpdate:modelValue": ($event) => $data.employee.description = $event,
                  filled: "",
                  type: "textarea",
                  label: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QBtn, {
                onClick: ($event) => $options.updateData(),
                color: "primary",
                icon: "save",
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
              }, null, 8, ["onClick"])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$G = _sfc_main$G.setup;
_sfc_main$G.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/profile/ProfileInfo.vue");
  return _sfc_setup$G ? _sfc_setup$G(props, ctx) : void 0;
};
const ProfileInfo = /* @__PURE__ */ _export_sfc(_sfc_main$G, [["ssrRender", _sfc_ssrRender$G]]);
const ProfileContact_vue_vue_type_style_index_0_lang = "";
const _sfc_main$F = {
  props: ["employeeData"],
  components: {},
  data() {
    return {
      employee: {},
      employee_id: this.employeeData.id,
      translations: {
        phoneNumberLabel: "\u041C\u043E\u0431. \u0442\u0435\u043B\u0435\u0444\u043E\u043D"
      }
    };
  },
  methods: {
    updateData() {
      this.employee.department_id = this.employee.department ? this.employee.department.id : null;
      this.employee.profession_id = this.employee.department ? this.employee.profession.id : null;
      this.employee.employee_status_id = this.employee.status ? this.employee.status.id : null;
      updateEmployee(this.employee_id, this.employee).then((res) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      });
    },
    async getData() {
      await getEmployee(this.employee_id).then((response) => {
        this.employee = response;
      });
    }
  },
  created() {
    this.getData();
  }
};
function _sfc_ssrRender$F(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({
    bordered: "",
    flat: "",
    class: "q-mb-lg fullwidth-card"
  }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="q-ma-md q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.tel,
                "onUpdate:modelValue": ($event) => $data.employee.tel = $event,
                label: "\u041C\u043E\u0431. \u0442\u0435\u043B\u0435\u0444\u043E\u043D",
                mask: "(###) ### - ####",
                "unmasked-value": "",
                hint: "\u0428\u0430\u0431\u043B\u043E\u043D: (###) ### - ####",
                class: "col"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.email,
                "onUpdate:modelValue": ($event) => $data.employee.email = $event,
                type: "email",
                class: "col"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "mail" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "mail" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.extension,
                "onUpdate:modelValue": ($event) => $data.employee.extension = $event,
                type: "text",
                class: "col"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "call_end" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "call_end" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.employee.cabinet,
                "onUpdate:modelValue": ($event) => $data.employee.cabinet = $event,
                type: "text",
                class: "col"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "door_front" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "door_front" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                  createVNode(QInput, {
                    modelValue: $data.employee.tel,
                    "onUpdate:modelValue": ($event) => $data.employee.tel = $event,
                    label: "\u041C\u043E\u0431. \u0442\u0435\u043B\u0435\u0444\u043E\u043D",
                    mask: "(###) ### - ####",
                    "unmasked-value": "",
                    hint: "\u0428\u0430\u0431\u043B\u043E\u043D: (###) ### - ####",
                    class: "col"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QInput, {
                    modelValue: $data.employee.email,
                    "onUpdate:modelValue": ($event) => $data.employee.email = $event,
                    type: "email",
                    class: "col"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "mail" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QInput, {
                    modelValue: $data.employee.extension,
                    "onUpdate:modelValue": ($event) => $data.employee.extension = $event,
                    type: "text",
                    class: "col"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "call_end" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QInput, {
                    modelValue: $data.employee.cabinet,
                    "onUpdate:modelValue": ($event) => $data.employee.cabinet = $event,
                    type: "text",
                    class: "col"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "door_front" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                onClick: ($event) => $options.updateData(),
                color: "primary",
                icon: "save",
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  onClick: ($event) => $options.updateData(),
                  color: "primary",
                  icon: "save",
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                }, null, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "q-ma-md q-gutter-sm row" }, [
                createVNode(QInput, {
                  modelValue: $data.employee.tel,
                  "onUpdate:modelValue": ($event) => $data.employee.tel = $event,
                  label: "\u041C\u043E\u0431. \u0442\u0435\u043B\u0435\u0444\u043E\u043D",
                  mask: "(###) ### - ####",
                  "unmasked-value": "",
                  hint: "\u0428\u0430\u0431\u043B\u043E\u043D: (###) ### - ####",
                  class: "col"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  modelValue: $data.employee.email,
                  "onUpdate:modelValue": ($event) => $data.employee.email = $event,
                  type: "email",
                  class: "col"
                }, {
                  prepend: withCtx(() => [
                    createVNode(QIcon, { name: "mail" })
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  modelValue: $data.employee.extension,
                  "onUpdate:modelValue": ($event) => $data.employee.extension = $event,
                  type: "text",
                  class: "col"
                }, {
                  prepend: withCtx(() => [
                    createVNode(QIcon, { name: "call_end" })
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QInput, {
                  modelValue: $data.employee.cabinet,
                  "onUpdate:modelValue": ($event) => $data.employee.cabinet = $event,
                  type: "text",
                  class: "col"
                }, {
                  prepend: withCtx(() => [
                    createVNode(QIcon, { name: "door_front" })
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QBtn, {
                onClick: ($event) => $options.updateData(),
                color: "primary",
                icon: "save",
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
              }, null, 8, ["onClick"])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$F = _sfc_main$F.setup;
_sfc_main$F.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/profile/ProfileContact.vue");
  return _sfc_setup$F ? _sfc_setup$F(props, ctx) : void 0;
};
const ProfileContact = /* @__PURE__ */ _export_sfc(_sfc_main$F, [["ssrRender", _sfc_ssrRender$F]]);
const _sfc_main$E = {
  props: ["employeeData"],
  data() {
    return {
      showPassword: false,
      dialog: false,
      user: {
        name: "",
        password: "",
        password_confirmation: ""
      },
      errors: [],
      errors2: [],
      nameRules: [
        (v) => !!v || "\u043E\u0431\u044A\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043A \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044E"
      ],
      valid: true
    };
  },
  methods: {
    updatePassword() {
      this.errors2 = [];
      Api.post("user/" + this.user.id + "/update/password", this.user).then(() => {
        this.dialog = false;
      }).catch((error) => {
      });
    },
    updateUser() {
      this.errors = [];
      Api.post("user/" + this.user.id + "/update", this.user).then(() => {
        this.$notify({
          group: "foo",
          title: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C",
          text: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D!",
          type: "primary"
        });
      }).catch((error) => {
        this.errors.push(error.response.data.messages);
      });
    },
    getUser() {
      Api.post("user/" + this.employeeData.user_id + "/get").then((res) => {
        this.user = res.data;
      }).finally(() => {
        emitter.emit("contentLoaded", false);
      });
    }
  },
  created() {
    this.getUser();
  }
};
function _sfc_ssrRender$E(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    bordered: "",
    flat: "",
    class: "q-mb-lg fullwidth-card"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="q-gutter-sm row"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.user.name,
                "onUpdate:modelValue": ($event) => $data.user.name = $event,
                type: "text",
                class: "col",
                label: "\u041B\u043E\u0433\u0438\u043D"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "person" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "person" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, {
                onClick: ($event) => $data.dialog = true,
                color: "red",
                label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C",
                size: "md"
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode("div", { class: "q-gutter-sm row" }, [
                  createVNode(QInput, {
                    modelValue: $data.user.name,
                    "onUpdate:modelValue": ($event) => $data.user.name = $event,
                    type: "text",
                    class: "col",
                    label: "\u041B\u043E\u0433\u0438\u043D"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "person" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QBtn, {
                    onClick: ($event) => $data.dialog = true,
                    color: "red",
                    label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C",
                    size: "md"
                  }, null, 8, ["onClick"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "q-gutter-sm row" }, [
                createVNode(QInput, {
                  modelValue: $data.user.name,
                  "onUpdate:modelValue": ($event) => $data.user.name = $event,
                  type: "text",
                  class: "col",
                  label: "\u041B\u043E\u0433\u0438\u043D"
                }, {
                  prepend: withCtx(() => [
                    createVNode(QIcon, { name: "person" })
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QBtn, {
                  onClick: ($event) => $data.dialog = true,
                  color: "red",
                  label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C",
                  size: "md"
                }, null, 8, ["onClick"])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div class="q-gutter-sm"${_scopeId3}>`);
                    _push4(ssrRenderComponent(QInput, {
                      modelValue: $data.user.password,
                      "onUpdate:modelValue": ($event) => $data.user.password = $event,
                      type: "text",
                      class: "col",
                      label: "\u041F\u0430\u0440\u043E\u043B\u044C"
                    }, {
                      prepend: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QIcon, { name: "door_front" }, null, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QIcon, { name: "door_front" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QInput, {
                      modelValue: $data.user.password_confirmation,
                      "onUpdate:modelValue": ($event) => $data.user.password_confirmation = $event,
                      type: "text",
                      class: "col",
                      label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F"
                    }, {
                      prepend: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QIcon, { name: "door_front" }, null, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QIcon, { name: "door_front" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    _push4(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "q-gutter-sm" }, [
                        createVNode(QInput, {
                          modelValue: $data.user.password,
                          "onUpdate:modelValue": ($event) => $data.user.password = $event,
                          type: "text",
                          class: "col",
                          label: "\u041F\u0430\u0440\u043E\u043B\u044C"
                        }, {
                          prepend: withCtx(() => [
                            createVNode(QIcon, { name: "door_front" })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(QInput, {
                          modelValue: $data.user.password_confirmation,
                          "onUpdate:modelValue": ($event) => $data.user.password_confirmation = $event,
                          type: "text",
                          class: "col",
                          label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F"
                        }, {
                          prepend: withCtx(() => [
                            createVNode(QIcon, { name: "door_front" })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QBtn, {
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      icon: "save",
                      color: "primary",
                      onClick: ($event) => $options.updatePassword()
                    }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QBtn, {
                        label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                        icon: "save",
                        color: "primary",
                        onClick: ($event) => $options.updatePassword()
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode("div", { class: "q-gutter-sm" }, [
                      createVNode(QInput, {
                        modelValue: $data.user.password,
                        "onUpdate:modelValue": ($event) => $data.user.password = $event,
                        type: "text",
                        class: "col",
                        label: "\u041F\u0430\u0440\u043E\u043B\u044C"
                      }, {
                        prepend: withCtx(() => [
                          createVNode(QIcon, { name: "door_front" })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(QInput, {
                        modelValue: $data.user.password_confirmation,
                        "onUpdate:modelValue": ($event) => $data.user.password_confirmation = $event,
                        type: "text",
                        class: "col",
                        label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F"
                      }, {
                        prepend: withCtx(() => [
                          createVNode(QIcon, { name: "door_front" })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      icon: "save",
                      color: "primary",
                      onClick: ($event) => $options.updatePassword()
                    }, null, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, null, {
            default: withCtx(() => [
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  createVNode("div", { class: "q-gutter-sm" }, [
                    createVNode(QInput, {
                      modelValue: $data.user.password,
                      "onUpdate:modelValue": ($event) => $data.user.password = $event,
                      type: "text",
                      class: "col",
                      label: "\u041F\u0430\u0440\u043E\u043B\u044C"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "door_front" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(QInput, {
                      modelValue: $data.user.password_confirmation,
                      "onUpdate:modelValue": ($event) => $data.user.password_confirmation = $event,
                      type: "text",
                      class: "col",
                      label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "door_front" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    icon: "save",
                    color: "primary",
                    onClick: ($event) => $options.updatePassword()
                  }, null, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$E = _sfc_main$E.setup;
_sfc_main$E.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/profile/ProfileAuth.vue");
  return _sfc_setup$E ? _sfc_setup$E(props, ctx) : void 0;
};
const ProfileAuth = /* @__PURE__ */ _export_sfc(_sfc_main$E, [["ssrRender", _sfc_ssrRender$E]]);
const _sfc_main$D = {
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      items: []
    };
  },
  methods: {
    async getList() {
      await Api.post("event/status/all").then((res) => {
        this.items = res.data;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$D(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    label: "\u0422\u0438\u043F \u0441\u043E\u0431\u044B\u0442\u0438\u044F",
    clearable: "",
    options: $data.items,
    "option-value": (opt) => opt.id,
    "option-label": (opt) => opt.name
  }, _attrs), null, _parent));
}
const _sfc_setup$D = _sfc_main$D.setup;
_sfc_main$D.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectEventStatus.vue");
  return _sfc_setup$D ? _sfc_setup$D(props, ctx) : void 0;
};
const SelectEventStatus = /* @__PURE__ */ _export_sfc(_sfc_main$D, [["ssrRender", _sfc_ssrRender$D]]);
const _sfc_main$C = {
  setup() {
    const item = ref("");
    return { item };
  },
  methods: {}
};
function _sfc_ssrRender$C(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QFile, mergeProps({
    color: "teal",
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B",
    multiple: ""
  }, _attrs), {
    prepend: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, { name: "cloud_upload" })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$C = _sfc_main$C.setup;
_sfc_main$C.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/UploadFiles.vue");
  return _sfc_setup$C ? _sfc_setup$C(props, ctx) : void 0;
};
const UploadFiles = /* @__PURE__ */ _export_sfc(_sfc_main$C, [["ssrRender", _sfc_ssrRender$C]]);
const EventCalendarDialog_vue_vue_type_style_index_0_scoped_1ab81ddd_lang = "";
const _sfc_main$B = {
  props: ["data"],
  data() {
    return {
      dialog1: false,
      dialog2: false,
      editAccess: false,
      employee: JSON.parse(localStorage.getItem("employee")),
      statuses: [],
      selected: {},
      employees: []
    };
  },
  watch: {
    data: function() {
      this.selected = {};
    }
  },
  methods: {
    getStatuses() {
      Api.post("event/status/all").then((res) => {
        this.statuses = res.data;
      });
    },
    getEmployees() {
      Api.post("employee/all", { filter: true }).then((res) => {
        this.employees = res.data;
      });
    }
  },
  created() {
    this.getStatuses();
    this.getEmployees();
  }
};
function _sfc_ssrRender$B(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6" data-v-1ab81ddd${_scopeId2}>\u0421\u043E\u0431\u044B\u0442\u0438\u0435</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0421\u043E\u0431\u044B\u0442\u0438\u0435"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(` event dialog `);
            } else {
              return [
                createTextVNode(" event dialog ")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0421\u043E\u0431\u044B\u0442\u0438\u0435"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createTextVNode(" event dialog ")
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$B = _sfc_main$B.setup;
_sfc_main$B.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/calendar/EventCalendarDialog.vue");
  return _sfc_setup$B ? _sfc_setup$B(props, ctx) : void 0;
};
const EventCalendarDialog = /* @__PURE__ */ _export_sfc(_sfc_main$B, [["ssrRender", _sfc_ssrRender$B], ["__scopeId", "data-v-1ab81ddd"]]);
const ProfileCalendar_vue_vue_type_style_index_0_scoped_420887d9_lang = "";
const _sfc_main$A = {
  props: ["employeeData"],
  components: {
    FullCalendar,
    SelectEmployee,
    SelectEventStatus,
    UploadFiles,
    EventCalendarDialog
  },
  data() {
    return {
      dateEvent: [],
      initCalendar: true,
      calendarOptions: {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: "dayGridMonth",
        locale: ruLocale,
        dateClick: this.handleDateClick,
        eventClick: this.handleEventClick,
        events: this.handleEventList,
        eventDisplay: "block",
        eventTimeFormat: {
          hour: "2-digit",
          minute: "2-digit",
          meridiem: false
        }
      },
      selected: {
        status: {
          id: 5,
          name: "\u0421\u043E\u0432\u0435\u0449\u0430\u043D\u0438\u0435"
        },
        employee: [JSON.parse(localStorage.getItem("employee"))],
        files: [],
        dates: [],
        text: "",
        time: ""
      },
      dates: [],
      dialogEvent: false,
      updated: true
    };
  },
  methods: {
    handleEventList: function(fetchInfo, successCallback, failureCallback) {
      let self = this;
      Api.post("event/get", { id: JSON.parse(localStorage.getItem("employee")).id }).then((response) => {
        let events = [];
        if (response.data.length > 0) {
          response.data.forEach(function(evt) {
            events.push({
              title: evt.title,
              date: self.$moment(evt.date).format("YYYY-MM-DD HH:mm")
            });
          });
          successCallback(events);
        }
      });
    },
    handleDateClick: function(arg) {
      this.updated = false;
      this.dates.push(arg.dateStr);
      this.selected.dates = [...new Set(this.dates)];
      this.dates = [...new Set(this.dates)];
      this.updated = true;
    },
    handleEventClick(arg) {
      let params = {
        date: this.$moment(arg.event.startStr).format("YYYY-MM-DD"),
        title: arg.event.title,
        id: JSON.parse(localStorage.getItem("employee")).id
      };
      Api.post("event/employee/get", params).then((response) => {
        this.dialogEvent = true;
        this.dateEvent = response.data;
        this.dateEvent.datetime = this.$moment(arg.event.startStr).format("YYYY-MM-DD");
      });
    },
    removeDate(date) {
      this.selected.dates = this.selected.dates.filter(function(item) {
        return item !== date;
      });
      this.dates = this.dates.filter(function(item) {
        return item !== date;
      });
    },
    storeEvent() {
      let params = this.selected;
      let employees = [];
      employees = this.selected.employee.map((el) => el.id);
      params.status_id = this.selected.status ? this.selected.status.name : null;
      this.initCalendar = false;
      const formData = new FormData();
      for (const i of Object.keys(this.selected.files)) {
        formData.append("files[]", this.selected.files[i]);
      }
      formData.append("status", params.status_id);
      formData.append("text", params.text);
      formData.append("employee", employees);
      formData.append("dates", params.dates);
      formData.append("time", params.time);
      Api.post("event/store", formData, { headers: { "Content-Type": "multipart/form-data" } }).then(() => {
        this.dates = [];
        this.selected.files = [];
        this.selected.employee = [JSON.parse(localStorage.getItem("employee")).id];
        this.initCalendar = true;
        this.dialog2 = false;
      }).finally(() => {
        this.initCalendar = true;
      });
    }
  },
  mounted() {
  }
};
function _sfc_ssrRender$A(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_event_status = resolveComponent("select-event-status");
  const _component_upload_files = resolveComponent("upload-files");
  const _component_select_employee = resolveComponent("select-employee");
  const _component_FullCalendar = resolveComponent("FullCalendar");
  const _component_event_calendar_dialog = resolveComponent("event-calendar-dialog");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    bordered: "",
    flat: "",
    class: "q-mb-lg q-pa-sm fullwidth-card"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="list-actions text-right" data-v-420887d9${_scopeId}>`);
        _push2(ssrRenderComponent(QBtn, {
          color: "primary",
          onClick: $options.storeEvent
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C`);
            } else {
              return [
                createTextVNode("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div><div class="row q-pb-md q-gutter-md" data-v-420887d9${_scopeId}><div class="col" data-v-420887d9${_scopeId}>`);
        _push2(ssrRenderComponent(_component_select_event_status, {
          modelValue: $data.selected.status,
          "onUpdate:modelValue": ($event) => $data.selected.status = $event,
          label: "\u0422\u0438\u043F \u0441\u043E\u0431\u044B\u0442\u0438\u044F"
        }, null, _parent2, _scopeId));
        _push2(`</div><div class="col" data-v-420887d9${_scopeId}>`);
        _push2(ssrRenderComponent(_component_upload_files, {
          modelValue: $data.selected.files,
          "onUpdate:modelValue": ($event) => $data.selected.files = $event
        }, null, _parent2, _scopeId));
        _push2(`</div></div><div class="row q-pb-md q-gutter-md" data-v-420887d9${_scopeId}><div class="col" data-v-420887d9${_scopeId}>`);
        _push2(ssrRenderComponent(_component_select_employee, {
          modelValue: $data.selected.employee,
          "onUpdate:modelValue": ($event) => $data.selected.employee = $event,
          multiple: "",
          label: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
        }, null, _parent2, _scopeId));
        _push2(`</div></div><div class="row q-pb-md q-gutter-md" data-v-420887d9${_scopeId}><div class="col" data-v-420887d9${_scopeId}>`);
        _push2(ssrRenderComponent(QInput, {
          type: "textarea",
          filled: "",
          modelValue: $data.selected.text,
          "onUpdate:modelValue": ($event) => $data.selected.text = $event,
          multiple: "",
          label: "\u0422\u0435\u043A\u0441\u0442",
          rows: "4"
        }, null, _parent2, _scopeId));
        _push2(`</div></div>`);
        if ($data.updated) {
          _push2(`<div class="flex flex-row justify-between" data-v-420887d9${_scopeId}>`);
          if ($data.initCalendar) {
            _push2(ssrRenderComponent(_component_FullCalendar, {
              ref: "calendar",
              options: $data.calendarOptions,
              class: "main-calendar",
              style: { "width": "72%" }
            }, null, _parent2, _scopeId));
          } else {
            _push2(`<!---->`);
          }
          _push2(`<div class="col q-pl-md" data-v-420887d9${_scopeId}>`);
          _push2(ssrRenderComponent(QTime, {
            modelValue: $data.selected.time,
            "onUpdate:modelValue": ($event) => $data.selected.time = $event,
            format24h: "",
            color: "primary",
            style: { "width": "20%", "height": "380px", "box-shadow": "none" }
          }, null, _parent2, _scopeId));
          _push2(`<div class="dates_list q-pa-md" data-v-420887d9${_scopeId}><b data-v-420887d9${_scopeId}>\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u044B</b><br data-v-420887d9${_scopeId}><!--[-->`);
          ssrRenderList($data.dates, (date, index2) => {
            _push2(ssrRenderComponent(QChip, {
              key: index2,
              class: "q-mr-sm q-mb-sm"
            }, {
              default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(date)} `);
                  _push3(ssrRenderComponent(QIcon, {
                    size: "xs",
                    round: "",
                    name: "delete",
                    color: "red",
                    class: "cursor-pointer",
                    onClick: ($event) => $options.removeDate(date)
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode(toDisplayString(date) + " ", 1),
                    createVNode(QIcon, {
                      size: "xs",
                      round: "",
                      name: "delete",
                      color: "red",
                      class: "cursor-pointer",
                      onClick: ($event) => $options.removeDate(date)
                    }, null, 8, ["onClick"])
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          });
          _push2(`<!--]--></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          createVNode("div", { class: "list-actions text-right" }, [
            createVNode(QBtn, {
              color: "primary",
              onClick: $options.storeEvent
            }, {
              default: withCtx(() => [
                createTextVNode("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
            createVNode("div", { class: "col" }, [
              createVNode(_component_select_event_status, {
                modelValue: $data.selected.status,
                "onUpdate:modelValue": ($event) => $data.selected.status = $event,
                label: "\u0422\u0438\u043F \u0441\u043E\u0431\u044B\u0442\u0438\u044F"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            createVNode("div", { class: "col" }, [
              createVNode(_component_upload_files, {
                modelValue: $data.selected.files,
                "onUpdate:modelValue": ($event) => $data.selected.files = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ])
          ]),
          createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
            createVNode("div", { class: "col" }, [
              createVNode(_component_select_employee, {
                modelValue: $data.selected.employee,
                "onUpdate:modelValue": ($event) => $data.selected.employee = $event,
                multiple: "",
                label: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ])
          ]),
          createVNode("div", { class: "row q-pb-md q-gutter-md" }, [
            createVNode("div", { class: "col" }, [
              createVNode(QInput, {
                type: "textarea",
                filled: "",
                modelValue: $data.selected.text,
                "onUpdate:modelValue": ($event) => $data.selected.text = $event,
                multiple: "",
                label: "\u0422\u0435\u043A\u0441\u0442",
                rows: "4"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ])
          ]),
          $data.updated ? (openBlock(), createBlock("div", {
            key: 0,
            class: "flex flex-row justify-between"
          }, [
            $data.initCalendar ? (openBlock(), createBlock(_component_FullCalendar, {
              key: 0,
              ref: "calendar",
              options: $data.calendarOptions,
              class: "main-calendar",
              style: { "width": "72%" }
            }, null, 8, ["options"])) : createCommentVNode("", true),
            createVNode("div", { class: "col q-pl-md" }, [
              createVNode(QTime, {
                modelValue: $data.selected.time,
                "onUpdate:modelValue": ($event) => $data.selected.time = $event,
                format24h: "",
                color: "primary",
                style: { "width": "20%", "height": "380px", "box-shadow": "none" }
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              createVNode("div", { class: "dates_list q-pa-md" }, [
                createVNode("b", null, "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u044B"),
                createVNode("br"),
                (openBlock(true), createBlock(Fragment, null, renderList($data.dates, (date, index2) => {
                  return openBlock(), createBlock(QChip, {
                    key: index2,
                    class: "q-mr-sm q-mb-sm"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(date) + " ", 1),
                      createVNode(QIcon, {
                        size: "xs",
                        round: "",
                        name: "delete",
                        color: "red",
                        class: "cursor-pointer",
                        onClick: ($event) => $options.removeDate(date)
                      }, null, 8, ["onClick"])
                    ]),
                    _: 2
                  }, 1024);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogEvent,
    "onUpdate:modelValue": ($event) => $data.dialogEvent = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_event_calendar_dialog, { data: $data.dateEvent }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_event_calendar_dialog, { data: $data.dateEvent }, null, 8, ["data"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$A = _sfc_main$A.setup;
_sfc_main$A.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/profile/ProfileCalendar.vue");
  return _sfc_setup$A ? _sfc_setup$A(props, ctx) : void 0;
};
const ProfileCalendar = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["ssrRender", _sfc_ssrRender$A], ["__scopeId", "data-v-420887d9"]]);
const _sfc_main$z = {
  components: {
    ProfileInfo,
    ProfileContact,
    ProfileAuth,
    ProfileCalendar
  },
  data() {
    return {
      tab: "tab1",
      employeeData: {}
    };
  },
  created() {
    this.employeeData = JSON.parse(localStorage.getItem("employee"));
  }
};
function _sfc_ssrRender$z(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_profile_info = resolveComponent("profile-info");
  const _component_profile_contact = resolveComponent("profile-contact");
  const _component_profile_calendar = resolveComponent("profile-calendar");
  const _component_profile_auth = resolveComponent("profile-auth");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "q-pa-md" }, _attrs))}><div class="q-gutter-y-md">`);
  _push(ssrRenderComponent(QToolbar, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QTabs, {
          modelValue: $data.tab,
          "onUpdate:modelValue": ($event) => $data.tab = $event,
          shrink: "",
          stretch: ""
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QTab, { name: "tab1" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F`);
                  } else {
                    return [
                      createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QTab, { name: "tab2" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B`);
                  } else {
                    return [
                      createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QTab, { name: "tab3" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C`);
                  } else {
                    return [
                      createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QTab, { name: "tab4" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F`);
                  } else {
                    return [
                      createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QTab, { name: "tab1" }, {
                  default: withCtx(() => [
                    createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                  ]),
                  _: 1
                }),
                createVNode(QTab, { name: "tab2" }, {
                  default: withCtx(() => [
                    createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                  ]),
                  _: 1
                }),
                createVNode(QTab, { name: "tab3" }, {
                  default: withCtx(() => [
                    createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                  ]),
                  _: 1
                }),
                createVNode(QTab, { name: "tab4" }, {
                  default: withCtx(() => [
                    createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QSpace, null, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QTabs, {
            modelValue: $data.tab,
            "onUpdate:modelValue": ($event) => $data.tab = $event,
            shrink: "",
            stretch: ""
          }, {
            default: withCtx(() => [
              createVNode(QTab, { name: "tab1" }, {
                default: withCtx(() => [
                  createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                ]),
                _: 1
              }),
              createVNode(QTab, { name: "tab2" }, {
                default: withCtx(() => [
                  createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                ]),
                _: 1
              }),
              createVNode(QTab, { name: "tab3" }, {
                default: withCtx(() => [
                  createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                ]),
                _: 1
              }),
              createVNode(QTab, { name: "tab4" }, {
                default: withCtx(() => [
                  createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "onUpdate:modelValue"]),
          createVNode(QSpace)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QTabPanels, {
    modelValue: $data.tab,
    "onUpdate:modelValue": ($event) => $data.tab = $event,
    animated: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QTabPanel, { name: "tab1" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(_component_profile_info, { employeeData: $data.employeeData }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(_component_profile_info, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QTabPanel, { name: "tab2" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(_component_profile_contact, { employeeData: $data.employeeData }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(_component_profile_contact, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QTabPanel, { name: "tab3" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(_component_profile_calendar, { employeeData: $data.employeeData }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(_component_profile_calendar, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QTabPanel, { name: "tab4" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(_component_profile_auth, { employeeData: $data.employeeData }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(_component_profile_auth, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QTabPanel, { name: "tab1" }, {
            default: withCtx(() => [
              createVNode(_component_profile_info, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
            ]),
            _: 1
          }),
          createVNode(QTabPanel, { name: "tab2" }, {
            default: withCtx(() => [
              createVNode(_component_profile_contact, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
            ]),
            _: 1
          }),
          createVNode(QTabPanel, { name: "tab3" }, {
            default: withCtx(() => [
              createVNode(_component_profile_calendar, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
            ]),
            _: 1
          }),
          createVNode(QTabPanel, { name: "tab4" }, {
            default: withCtx(() => [
              createVNode(_component_profile_auth, { employeeData: $data.employeeData }, null, 8, ["employeeData"])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup$z = _sfc_main$z.setup;
_sfc_main$z.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/profile/ProfileMain.vue");
  return _sfc_setup$z ? _sfc_setup$z(props, ctx) : void 0;
};
const Profile = /* @__PURE__ */ _export_sfc(_sfc_main$z, [["ssrRender", _sfc_ssrRender$z]]);
function getTrustList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/trust/list", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeTrust(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/trust/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function updateTrust(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/trust/" + id + "/update", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getTrust(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/trust/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getTrustHistory(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/trust/" + id + "/history").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
const _sfc_main$y = {
  props: ["type", "id"],
  components: { SelectDepartment, SelectProfession },
  data() {
    return {
      item: {},
      errors: [],
      directions: ["\u0421 \u043F\u0440\u0430\u0432\u043E\u043C", "\u0411\u0435\u0437 \u043F\u0440\u0430\u0432\u0430"],
      doc_types: ["\u0420\u0430\u0437\u043E\u0432\u0430\u044F", "\u041E\u0431\u0449\u0430\u044F (\u0433\u0435\u043D\u0435\u0440\u0430\u043B\u044C\u043D\u0430\u044F)"],
      btnLoading: false,
      showBanner: false
    };
  },
  methods: {
    storeData() {
      this.showBanner = false;
      let params = this.item;
      params.department_id = this.item.department ? this.item.department.id : null;
      params.profession_id = this.item.profession ? this.item.profession.id : null;
      storeTrust(this.item).then((res) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
        emitter.emit("docs_trust_form_dialog");
      }).catch((reject) => {
        this.showBanner = true;
        this.errors = reject;
      });
    },
    updateData() {
      this.showBanner = false;
      let params = this.item;
      params.department_id = this.item.department ? this.item.department.id : null;
      params.profession_id = this.item.profession ? this.item.profession.id : null;
      updateTrust(this.id, this.item).then((res) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
        emitter.emit("docs_trust_form_dialog");
      }).catch((reject) => {
        this.showBanner = true;
        this.errors = reject;
      });
    }
  }
};
function _sfc_ssrRender$y(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_department = resolveComponent("select-department");
  const _component_select_profession = resolveComponent("select-profession");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($props.type === "update") {
                _push3(ssrRenderComponent(QBanner, {
                  dense: "",
                  class: "bg-yellow-1"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(` -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F `);
                    } else {
                      return [
                        createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(`<div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.name,
                "onUpdate:modelValue": ($event) => $data.item.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.agent,
                "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                label: "\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E*"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.warrant_id,
                "onUpdate:modelValue": ($event) => $data.item.warrant_id = $event,
                label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438 *",
                type: "number"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_department, {
                modelValue: $data.item.department,
                "onUpdate:modelValue": ($event) => $data.item.department = $event,
                label: "\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 (\u0421\u041F)"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_profession, {
                modelValue: $data.item.profession,
                "onUpdate:modelValue": ($event) => $data.item.profession = $event,
                label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSelect, {
                modelValue: $data.item.direction,
                "onUpdate:modelValue": ($event) => $data.item.direction = $event,
                label: "\u041F\u0440\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0434\u043E\u0432\u0435\u0440\u0438\u044F",
                filled: "",
                options: $data.directions
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_start,
                "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u043E"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date_end,
                "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0435"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                modelValue: $data.item.date,
                "onUpdate:modelValue": ($event) => $data.item.date = $event,
                filled: "",
                type: "date",
                hint: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSelect, {
                modelValue: $data.item.docs_type,
                "onUpdate:modelValue": ($event) => $data.item.docs_type = $event,
                filled: "",
                options: $data.doc_types,
                label: "\u0412\u0438\u0434 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                modelValue: $data.item.file,
                "onUpdate:modelValue": ($event) => $data.item.file = $event,
                filled: "",
                label: "\u0424\u0430\u0439\u043B"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                $props.type === "update" ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  dense: "",
                  class: "bg-yellow-1"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.name,
                      "onUpdate:modelValue": ($event) => $data.item.name = $event,
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.agent,
                      "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                      label: "\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E*"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.warrant_id,
                      "onUpdate:modelValue": ($event) => $data.item.warrant_id = $event,
                      label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438 *",
                      type: "number"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_department, {
                      modelValue: $data.item.department,
                      "onUpdate:modelValue": ($event) => $data.item.department = $event,
                      label: "\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 (\u0421\u041F)"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_profession, {
                      modelValue: $data.item.profession,
                      "onUpdate:modelValue": ($event) => $data.item.profession = $event,
                      label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QSelect, {
                      modelValue: $data.item.direction,
                      "onUpdate:modelValue": ($event) => $data.item.direction = $event,
                      label: "\u041F\u0440\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0434\u043E\u0432\u0435\u0440\u0438\u044F",
                      filled: "",
                      options: $data.directions
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_start,
                      "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u043E"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date_end,
                      "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0435"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      modelValue: $data.item.date,
                      "onUpdate:modelValue": ($event) => $data.item.date = $event,
                      filled: "",
                      type: "date",
                      hint: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QSelect, {
                      modelValue: $data.item.docs_type,
                      "onUpdate:modelValue": ($event) => $data.item.docs_type = $event,
                      filled: "",
                      options: $data.doc_types,
                      label: "\u0412\u0438\u0434 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      modelValue: $data.item.file,
                      "onUpdate:modelValue": ($event) => $data.item.file = $event,
                      filled: "",
                      label: "\u0424\u0430\u0439\u043B"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        if ($data.showBanner) {
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QBanner, {
                    "inline-actions": "",
                    class: "text-white bg-red",
                    id: "main_banner"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                        return openBlock(), createBlock("div", null, [
                          (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                            return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                          }), 256))
                        ]);
                      }), 256))
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              if ($props.type === "create") {
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              if ($props.type === "update") {
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.updateData,
                  loading: $data.btnLoading
                }, null, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div>`);
            } else {
              return [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                  $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                    key: 1,
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.updateData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true)
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              $props.type === "update" ? (openBlock(), createBlock(QBanner, {
                key: 0,
                dense: "",
                class: "bg-yellow-1"
              }, {
                default: withCtx(() => [
                  createTextVNode(" -\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F ")
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.name,
                    "onUpdate:modelValue": ($event) => $data.item.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.agent,
                    "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                    label: "\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E*"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.warrant_id,
                    "onUpdate:modelValue": ($event) => $data.item.warrant_id = $event,
                    label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438 *",
                    type: "number"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_department, {
                    modelValue: $data.item.department,
                    "onUpdate:modelValue": ($event) => $data.item.department = $event,
                    label: "\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 (\u0421\u041F)"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_profession, {
                    modelValue: $data.item.profession,
                    "onUpdate:modelValue": ($event) => $data.item.profession = $event,
                    label: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QSelect, {
                    modelValue: $data.item.direction,
                    "onUpdate:modelValue": ($event) => $data.item.direction = $event,
                    label: "\u041F\u0440\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0434\u043E\u0432\u0435\u0440\u0438\u044F",
                    filled: "",
                    options: $data.directions
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_start,
                    "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u043E"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date_end,
                    "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0435"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    modelValue: $data.item.date,
                    "onUpdate:modelValue": ($event) => $data.item.date = $event,
                    filled: "",
                    type: "date",
                    hint: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QSelect, {
                    modelValue: $data.item.docs_type,
                    "onUpdate:modelValue": ($event) => $data.item.docs_type = $event,
                    filled: "",
                    options: $data.doc_types,
                    label: "\u0412\u0438\u0434 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    modelValue: $data.item.file,
                    "onUpdate:modelValue": ($event) => $data.item.file = $event,
                    filled: "",
                    label: "\u0424\u0430\u0439\u043B"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          $data.showBanner ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
            default: withCtx(() => [
              createVNode(QBanner, {
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QSpace),
              createVNode("div", { class: "q-gutter-sm" }, [
                $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                  key: 0,
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                  key: 1,
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.updateData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true)
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$y = _sfc_main$y.setup;
_sfc_main$y.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/trust/TrustForm.vue");
  return _sfc_setup$y ? _sfc_setup$y(props, ctx) : void 0;
};
const TrustForm = /* @__PURE__ */ _export_sfc(_sfc_main$y, [["ssrRender", _sfc_ssrRender$y]]);
const _sfc_main$x = {
  props: ["id"],
  components: { TrustForm },
  data() {
    return {
      showPdfDialog: true,
      maximizedToggle: false,
      showEditDialog: false,
      item: {},
      history: []
    };
  },
  methods: {
    showEdit() {
      this.showEditDialog = true;
    },
    getData() {
      getTrust(this.id).then((res) => {
        this.item = res;
      });
      getTrustHistory(this.id).then((res) => {
        this.history = res;
      });
    }
  },
  created() {
    this.getData();
  },
  mounted() {
    this.$emitter.on("docs_trust_form_dialog", () => {
      this.showEditDialog = false;
      this.getData();
    });
  }
};
function _sfc_ssrRender$x(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_trust_form = resolveComponent("trust-form");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    style: { "width": "1200px", "max-width": "80vw" },
    id: "knowledge_card"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "80vh" },
          class: "scroll flex justify-between"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="q-gutter-md" style="${ssrRenderStyle({ "max-width": "700px", "width": "50%" })}"${_scopeId2}><div${_scopeId2}><a${ssrRenderAttr("href", $data.item.file ? $data.item.file.path : "")} target="_blank"${_scopeId2}>`);
              _push3(ssrRenderComponent(QChip, {
                square: "",
                class: "bg-primary text-subtitle1",
                dark: "",
                icon: "description"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`${ssrInterpolate($data.item.name)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString($data.item.name), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</a></div><div${_scopeId2}>\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file.warrant_id : "")}</b></div><div${_scopeId2}>\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file.agent ? $data.item.file.agent : "" : "")}</b></div><div${_scopeId2}>\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file.profession ? $data.item.file.profession.name : "" : "")}</b></div><br${_scopeId2}><div${_scopeId2}>\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 \u0421\u041F: <b${_scopeId2}>${ssrInterpolate($data.item.file ? $data.item.file.department ? $data.item.file.department.name : "" : "")}</b></div><br${_scopeId2}><div${_scopeId2}>\u0414\u0430\u0442\u0430: <b${_scopeId2}>${ssrInterpolate($data.item.file ? _ctx.$moment.unix($data.item.file.date).format("YYYY-MM-DD") : "")}</b></div><div${_scopeId2}>\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: <b${_scopeId2}>c ${ssrInterpolate($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : "")} \u043F\u043E ${ssrInterpolate($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_end).format("YYYY-MM-DD") : "")}</b></div></div>`);
              if ($data.history.length > 0) {
                _push3(`<div class="q-gutter-md" style="${ssrRenderStyle({ "max-width": "700px", "width": "50%" })}"${_scopeId2}><div class="text-subtitle1"${_scopeId2}>\u0418\u0441\u0442\u043E\u0440\u0438\u044F</div><div class="text-subtitle2"${_scopeId2}><!--[-->`);
                ssrRenderList($data.history, (el, index2) => {
                  _push3(ssrRenderComponent(QChip, {
                    class: "custom",
                    key: index2
                  }, {
                    default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<a href="#"${_scopeId3}><b${_scopeId3}>${ssrInterpolate(el.name)} \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 ${ssrInterpolate($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : "")}</b></a>`);
                      } else {
                        return [
                          createVNode("a", { href: "#" }, [
                            createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : ""), 1)
                          ])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                });
                _push3(`<!--]--></div></div>`);
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                createVNode("div", {
                  class: "q-gutter-md",
                  style: { "max-width": "700px", "width": "50%" }
                }, [
                  createVNode("div", null, [
                    createVNode("a", {
                      href: $data.item.file ? $data.item.file.path : "",
                      target: "_blank"
                    }, [
                      createVNode(QChip, {
                        square: "",
                        class: "bg-primary text-subtitle1",
                        dark: "",
                        icon: "description"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString($data.item.name), 1)
                        ]),
                        _: 1
                      })
                    ], 8, ["href"])
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.warrant_id : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.agent ? $data.item.file.agent : "" : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.profession ? $data.item.file.profession.name : "" : ""), 1)
                  ]),
                  createVNode("br"),
                  createVNode("div", null, [
                    createTextVNode("\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 \u0421\u041F: "),
                    createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.department ? $data.item.file.department.name : "" : ""), 1)
                  ]),
                  createVNode("br"),
                  createVNode("div", null, [
                    createTextVNode("\u0414\u0430\u0442\u0430: "),
                    createVNode("b", null, toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date).format("YYYY-MM-DD") : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: "),
                    createVNode("b", null, "c " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : "") + " \u043F\u043E " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_end).format("YYYY-MM-DD") : ""), 1)
                  ])
                ]),
                $data.history.length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "q-gutter-md",
                  style: { "max-width": "700px", "width": "50%" }
                }, [
                  createVNode("div", { class: "text-subtitle1" }, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"),
                  createVNode("div", { class: "text-subtitle2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.history, (el, index2) => {
                      return openBlock(), createBlock(QChip, {
                        class: "custom",
                        key: index2
                      }, {
                        default: withCtx(() => [
                          createVNode("a", { href: "#" }, [
                            createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : ""), 1)
                          ])
                        ]),
                        _: 2
                      }, 1024);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardActions, { align: "right" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                icon: "upload",
                color: "primary",
                onClick: ($event) => $options.showEdit()
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442`);
                  } else {
                    return [
                      createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                flat: "",
                label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                color: "primary"
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  icon: "upload",
                  color: "primary",
                  onClick: ($event) => $options.showEdit()
                }, {
                  default: withCtx(() => [
                    createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardSection, {
            style: { "max-height": "80vh" },
            class: "scroll flex justify-between"
          }, {
            default: withCtx(() => [
              createVNode("div", {
                class: "q-gutter-md",
                style: { "max-width": "700px", "width": "50%" }
              }, [
                createVNode("div", null, [
                  createVNode("a", {
                    href: $data.item.file ? $data.item.file.path : "",
                    target: "_blank"
                  }, [
                    createVNode(QChip, {
                      square: "",
                      class: "bg-primary text-subtitle1",
                      dark: "",
                      icon: "description"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString($data.item.name), 1)
                      ]),
                      _: 1
                    })
                  ], 8, ["href"])
                ]),
                createVNode("div", null, [
                  createTextVNode("\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438: "),
                  createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.warrant_id : ""), 1)
                ]),
                createVNode("div", null, [
                  createTextVNode("\u0424\u0418\u041E \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: "),
                  createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.agent ? $data.item.file.agent : "" : ""), 1)
                ]),
                createVNode("div", null, [
                  createTextVNode("\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0433\u043E: "),
                  createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.profession ? $data.item.file.profession.name : "" : ""), 1)
                ]),
                createVNode("br"),
                createVNode("div", null, [
                  createTextVNode("\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 \u0421\u041F: "),
                  createVNode("b", null, toDisplayString($data.item.file ? $data.item.file.department ? $data.item.file.department.name : "" : ""), 1)
                ]),
                createVNode("br"),
                createVNode("div", null, [
                  createTextVNode("\u0414\u0430\u0442\u0430: "),
                  createVNode("b", null, toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date).format("YYYY-MM-DD") : ""), 1)
                ]),
                createVNode("div", null, [
                  createTextVNode("\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: "),
                  createVNode("b", null, "c " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : "") + " \u043F\u043E " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_end).format("YYYY-MM-DD") : ""), 1)
                ])
              ]),
              $data.history.length > 0 ? (openBlock(), createBlock("div", {
                key: 0,
                class: "q-gutter-md",
                style: { "max-width": "700px", "width": "50%" }
              }, [
                createVNode("div", { class: "text-subtitle1" }, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"),
                createVNode("div", { class: "text-subtitle2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.history, (el, index2) => {
                    return openBlock(), createBlock(QChip, {
                      class: "custom",
                      key: index2
                    }, {
                      default: withCtx(() => [
                        createVNode("a", { href: "#" }, [
                          createVNode("b", null, toDisplayString(el.name) + " \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E \u043D\u0430 " + toDisplayString($data.item.file ? _ctx.$moment.unix($data.item.file.date_expiration_start).format("YYYY-MM-DD") : ""), 1)
                        ])
                      ]),
                      _: 2
                    }, 1024);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardActions, { align: "right" }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                icon: "upload",
                color: "primary",
                onClick: ($event) => $options.showEdit()
              }, {
                default: withCtx(() => [
                  createTextVNode("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442")
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                flat: "",
                label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                color: "primary"
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.showEditDialog,
    "onUpdate:modelValue": ($event) => $data.showEditDialog = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_trust_form, {
          type: "update",
          id: $props.id
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_trust_form, {
            type: "update",
            id: $props.id
          }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$x = _sfc_main$x.setup;
_sfc_main$x.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/trust/TrustDetail.vue");
  return _sfc_setup$x ? _sfc_setup$x(props, ctx) : void 0;
};
const TrustDetail = /* @__PURE__ */ _export_sfc(_sfc_main$x, [["ssrRender", _sfc_ssrRender$x]]);
const _sfc_main$w = {
  components: {
    TrustForm,
    TrustDetail,
    MainFilter
  },
  data() {
    return {
      items: [],
      filters: [],
      search: "",
      page: 1,
      size: 1,
      trust_id: null,
      params: {},
      showFilter: false,
      dialogShow: false,
      dialogAdd: false,
      formType: "create"
    };
  },
  methods: {
    showItemDialog(id) {
      this.dialogShow = true;
      this.trust_id = id;
    },
    getList() {
      this.items = [];
      this.params.page = this.page;
      getTrustList(this.params).then((response) => {
        this.items = response.data;
        this.size = response.meta.last_page;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    this.$emitter.on("docs_trust_form_dialog", () => {
      this.dialogAdd = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$w(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_main_filter = resolveComponent("main-filter");
  const _component_trust_detail = resolveComponent("trust-detail");
  const _component_trust_form = resolveComponent("trust-form");
  _push(`<!--[--><div class="list-actions text-right">`);
  _push(ssrRenderComponent(QBtn, {
    color: "primary",
    round: "",
    icon: "add",
    onClick: ($event) => $data.dialogAdd = true
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(_component_main_filter, { filters: $data.filters }, null, _parent));
  _push(ssrRenderComponent(QMarkupTable, {
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><th class="text-left"${_scopeId}>\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435</th><th class="text-left"${_scopeId}>\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438</th><th class="text-left"${_scopeId}>\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 (\u0421\u041F)</th><th class="text-left"${_scopeId}>\u041F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439</th><th class="text-left"${_scopeId}>\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F</th><th class="text-left"${_scopeId}>\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438</th></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<tr${_scopeId}><td${_scopeId}><span class="cursor-pointer"${_scopeId}>`);
          _push2(ssrRenderComponent(QIcon, { name: "description" }, null, _parent2, _scopeId));
          _push2(` ${ssrInterpolate(item.name)}</span></td><td${_scopeId}>${ssrInterpolate(item.file ? item.file.warrant_id : "")}</td><td${_scopeId}>${ssrInterpolate(item.file ? item.file.department ? item.file.department.name : "-" : "")}</td><td${_scopeId}>${ssrInterpolate(item.file ? item.file.agent : "")}</td><td${_scopeId}> \u0441 ${ssrInterpolate(_ctx.$moment.unix(item.file ? item.file.date_expiration_start : "").format("YYYY-MM-DD"))} \u043F\u043E ${ssrInterpolate(_ctx.$moment.unix(item.file ? item.file.date_expiration_end : "").format("YYYY-MM-DD"))}</td><td${_scopeId}>\u0441 ${ssrInterpolate(_ctx.$moment.unix(item.file ? item.file.date : "").format("YYYY-MM-DD"))}</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              createVNode("th", { class: "text-left" }, "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435"),
              createVNode("th", { class: "text-left" }, "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u0438"),
              createVNode("th", { class: "text-left" }, "\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u043E\u0440 (\u0421\u041F)"),
              createVNode("th", { class: "text-left" }, "\u041F\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439"),
              createVNode("th", { class: "text-left" }, "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F"),
              createVNode("th", { class: "text-left" }, "\u0414\u0430\u0442\u0430 \u0432\u044B\u0434\u0430\u0447\u0438")
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
              return openBlock(), createBlock("tr", { key: index2 }, [
                createVNode("td", null, [
                  createVNode("span", {
                    class: "cursor-pointer",
                    onClick: ($event) => $options.showItemDialog(item.id)
                  }, [
                    createVNode(QIcon, { name: "description" }),
                    createTextVNode(" " + toDisplayString(item.name), 1)
                  ], 8, ["onClick"])
                ]),
                createVNode("td", null, toDisplayString(item.file ? item.file.warrant_id : ""), 1),
                createVNode("td", null, toDisplayString(item.file ? item.file.department ? item.file.department.name : "-" : ""), 1),
                createVNode("td", null, toDisplayString(item.file ? item.file.agent : ""), 1),
                createVNode("td", null, " \u0441 " + toDisplayString(_ctx.$moment.unix(item.file ? item.file.date_expiration_start : "").format("YYYY-MM-DD")) + " \u043F\u043E " + toDisplayString(_ctx.$moment.unix(item.file ? item.file.date_expiration_end : "").format("YYYY-MM-DD")), 1),
                createVNode("td", null, "\u0441 " + toDisplayString(_ctx.$moment.unix(item.file ? item.file.date : "").format("YYYY-MM-DD")), 1)
              ]);
            }), 128))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="row justify-center q-mt-md">`);
  _push(ssrRenderComponent(QPagination, {
    min: 1,
    max: $data.size,
    color: "grey-8",
    onClick: ($event) => $options.getList(),
    modelValue: $data.page,
    "onUpdate:modelValue": ($event) => $data.page = $event
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShow,
    "onUpdate:modelValue": ($event) => $data.dialogShow = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_trust_detail, { id: $data.trust_id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_trust_detail, { id: $data.trust_id }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAdd,
    "onUpdate:modelValue": ($event) => $data.dialogAdd = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_trust_form, { type: $data.formType }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_trust_form, { type: $data.formType }, null, 8, ["type"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$w = _sfc_main$w.setup;
_sfc_main$w.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/trust/TrustList.vue");
  return _sfc_setup$w ? _sfc_setup$w(props, ctx) : void 0;
};
const TrustList = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["ssrRender", _sfc_ssrRender$w]]);
function getContractList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/list", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getContract(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/" + id + "/get").then((response) => {
      console.log(response);
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getContractAddition(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/" + id + "/additional/get").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getContractPayment(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/" + id + "/payment/get").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeContractPayment(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/payment/store", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function deleteContractPayment(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/payment/" + id + "/delete").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getContractAgents() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/agent/list").then((response) => {
      console.log(response);
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeContract(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/contract/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject(e.response.data);
      emitter.emit("contentLoaded", false);
    });
  });
}
const _sfc_main$v = {
  props: ["id"],
  components: { SelectDepartment, SelectProfession },
  data() {
    return {
      item: {},
      errors: [],
      agents: [],
      directions: ["\u0421 \u043F\u0440\u0430\u0432\u043E\u043C", "\u0411\u0435\u0437 \u043F\u0440\u0430\u0432\u0430"],
      doc_types: ["\u0420\u0430\u0437\u043E\u0432\u0430\u044F", "\u041E\u0431\u0449\u0430\u044F (\u0433\u0435\u043D\u0435\u0440\u0430\u043B\u044C\u043D\u0430\u044F)"],
      btnLoading: false,
      showBanner: false
    };
  },
  methods: {
    getAgents() {
      getContractAgents().then((res) => {
        this.agents = res;
      });
    },
    storeData() {
      this.showBanner = false;
      let params = this.item;
      params.department_id = this.item.department ? this.item.department.id : null;
      params.agent_id = this.item.agent ? this.item.agent.id : null;
      params.id = this.id;
      storeContract(params).then((res) => {
        this.$emitter.emit("contract_form_dialog");
      }).catch((reject) => {
        this.showBanner = true;
        this.errors = reject;
      });
    }
  },
  created() {
    this.getAgents();
  }
};
function _sfc_ssrRender$v(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_department = resolveComponent("select-department");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0414\u043E\u0433\u043E\u0432\u043E\u0440</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.name,
                "onUpdate:modelValue": ($event) => $data.item.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSelect, {
                modelValue: $data.item.agent,
                "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                "option-label": "name",
                "option-value": "id",
                label: "\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442",
                filled: "",
                options: $data.agents
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.amount,
                "onUpdate:modelValue": ($event) => $data.item.amount = $event,
                label: "\u0421\u0443\u043C\u043C\u0430"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_department, {
                label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                modelValue: $data.item.department,
                "onUpdate:modelValue": ($event) => $data.item.department = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                type: "date",
                filled: "",
                modelValue: $data.item.date_service,
                "onUpdate:modelValue": ($event) => $data.item.date_service = $event,
                hint: "\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                type: "date",
                filled: "",
                modelValue: $data.item.date,
                "onUpdate:modelValue": ($event) => $data.item.date = $event,
                hint: "\u0414\u0430\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                type: "date",
                filled: "",
                modelValue: $data.item.date_start,
                "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                type: "date",
                filled: "",
                modelValue: $data.item.date_end,
                "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md q-gutter-sm"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                modelValue: $data.item.file,
                "onUpdate:modelValue": ($event) => $data.item.file = $event,
                filled: "",
                label: "\u0424\u0430\u0439\u043B"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.name,
                      "onUpdate:modelValue": ($event) => $data.item.name = $event,
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QSelect, {
                      modelValue: $data.item.agent,
                      "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                      "option-label": "name",
                      "option-value": "id",
                      label: "\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442",
                      filled: "",
                      options: $data.agents
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.amount,
                      "onUpdate:modelValue": ($event) => $data.item.amount = $event,
                      label: "\u0421\u0443\u043C\u043C\u0430"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_department, {
                      label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                      modelValue: $data.item.department,
                      "onUpdate:modelValue": ($event) => $data.item.department = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      type: "date",
                      filled: "",
                      modelValue: $data.item.date_service,
                      "onUpdate:modelValue": ($event) => $data.item.date_service = $event,
                      hint: "\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      type: "date",
                      filled: "",
                      modelValue: $data.item.date,
                      "onUpdate:modelValue": ($event) => $data.item.date = $event,
                      hint: "\u0414\u0430\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      type: "date",
                      filled: "",
                      modelValue: $data.item.date_start,
                      "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                      hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      type: "date",
                      filled: "",
                      modelValue: $data.item.date_end,
                      "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                      hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      modelValue: $data.item.file,
                      "onUpdate:modelValue": ($event) => $data.item.file = $event,
                      filled: "",
                      label: "\u0424\u0430\u0439\u043B"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        if ($data.showBanner) {
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QBanner, {
                    "inline-actions": "",
                    class: "text-white bg-red",
                    id: "main_banner"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                        return openBlock(), createBlock("div", null, [
                          (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                            return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                          }), 256))
                        ]);
                      }), 256))
                    ]),
                    _: 1
                  })
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              _push3(ssrRenderComponent(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.btnLoading
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  createVNode(QBtn, {
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.name,
                    "onUpdate:modelValue": ($event) => $data.item.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QSelect, {
                    modelValue: $data.item.agent,
                    "onUpdate:modelValue": ($event) => $data.item.agent = $event,
                    "option-label": "name",
                    "option-value": "id",
                    label: "\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442",
                    filled: "",
                    options: $data.agents
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.amount,
                    "onUpdate:modelValue": ($event) => $data.item.amount = $event,
                    label: "\u0421\u0443\u043C\u043C\u0430"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_department, {
                    label: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430",
                    modelValue: $data.item.department,
                    "onUpdate:modelValue": ($event) => $data.item.department = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    type: "date",
                    filled: "",
                    modelValue: $data.item.date_service,
                    "onUpdate:modelValue": ($event) => $data.item.date_service = $event,
                    hint: "\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    type: "date",
                    filled: "",
                    modelValue: $data.item.date,
                    "onUpdate:modelValue": ($event) => $data.item.date = $event,
                    hint: "\u0414\u0430\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    type: "date",
                    filled: "",
                    modelValue: $data.item.date_start,
                    "onUpdate:modelValue": ($event) => $data.item.date_start = $event,
                    hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    type: "date",
                    filled: "",
                    modelValue: $data.item.date_end,
                    "onUpdate:modelValue": ($event) => $data.item.date_end = $event,
                    hint: "\u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md q-gutter-sm" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    modelValue: $data.item.file,
                    "onUpdate:modelValue": ($event) => $data.item.file = $event,
                    filled: "",
                    label: "\u0424\u0430\u0439\u043B"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          $data.showBanner ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
            default: withCtx(() => [
              createVNode(QBanner, {
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QSpace),
              createVNode("div", { class: "q-gutter-sm" }, [
                createVNode(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$v = _sfc_main$v.setup;
_sfc_main$v.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/contract/ContractForm.vue");
  return _sfc_setup$v ? _sfc_setup$v(props, ctx) : void 0;
};
const ContractForm = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["ssrRender", _sfc_ssrRender$v]]);
const _sfc_main$u = {
  props: ["id"],
  data() {
    return {
      columns: ["\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", "\u0414\u0430\u0442\u0430", "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435", "\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442", "\u0421\u0443\u043C\u043C\u0430", "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F (\u0441, \u043F\u043E)"],
      items: []
    };
  },
  methods: {
    getList() {
      this.items = [];
      console.log(this.id);
      getContractAddition(this.id).then((res) => {
        this.items = res;
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$u(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  if ($data.items.length > 0) {
    _push(ssrRenderComponent(QMarkupTable, mergeProps({
      flat: "",
      bordered: "",
      "wrap-cells": true,
      style: { "width": "100%" }
    }, _attrs), {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<thead${_scopeId}><tr${_scopeId}><!--[-->`);
          ssrRenderList($data.columns, (column) => {
            _push2(`<th class="text-left"${_scopeId}><span class="text-subtitle2"${_scopeId}>${ssrInterpolate(column)}</span></th>`);
          });
          _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
          ssrRenderList($data.items, (item) => {
            _push2(`<tr${_scopeId}><td class="text-left cursor-pointer"${_scopeId}> \u2116 ${ssrInterpolate(item.contract_id)}</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.date)}</td><td class="text-left"${_scopeId}>`);
            if (item.file) {
              _push2(`<a${ssrRenderAttr("href", item.file)} target="_blank" download${_scopeId}>${ssrInterpolate(item.name)}</a>`);
            } else {
              _push2(`<span${_scopeId}>${ssrInterpolate(item.name)}</span>`);
            }
            _push2(`</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.agent ? item.agent.name : "")} | ${ssrInterpolate(item.agent ? item.agent.bin : "")}</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.amount)} \u20B8</td><td class="text-left"${_scopeId}>c ${ssrInterpolate(item.date_start)} \u043F\u043E ${ssrInterpolate(item.date_end)}</td></tr>`);
          });
          _push2(`<!--]--></tbody>`);
        } else {
          return [
            createVNode("thead", null, [
              createVNode("tr", null, [
                (openBlock(true), createBlock(Fragment, null, renderList($data.columns, (column) => {
                  return openBlock(), createBlock("th", { class: "text-left" }, [
                    createVNode("span", { class: "text-subtitle2" }, toDisplayString(column), 1)
                  ]);
                }), 256))
              ])
            ]),
            createVNode("tbody", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
                return openBlock(), createBlock("tr", { key: _ctx.i }, [
                  createVNode("td", { class: "text-left cursor-pointer" }, " \u2116 " + toDisplayString(item.contract_id), 1),
                  createVNode("td", { class: "text-left" }, toDisplayString(item.date), 1),
                  createVNode("td", { class: "text-left" }, [
                    item.file ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: item.file,
                      target: "_blank",
                      download: ""
                    }, toDisplayString(item.name), 9, ["href"])) : (openBlock(), createBlock("span", { key: 1 }, toDisplayString(item.name), 1))
                  ]),
                  createVNode("td", { class: "text-left" }, toDisplayString(item.agent ? item.agent.name : "") + " | " + toDisplayString(item.agent ? item.agent.bin : ""), 1),
                  createVNode("td", { class: "text-left" }, toDisplayString(item.amount) + " \u20B8", 1),
                  createVNode("td", { class: "text-left" }, "c " + toDisplayString(item.date_start) + " \u043F\u043E " + toDisplayString(item.date_end), 1)
                ]);
              }), 128))
            ])
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$u = _sfc_main$u.setup;
_sfc_main$u.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/contract/ContractAddition.vue");
  return _sfc_setup$u ? _sfc_setup$u(props, ctx) : void 0;
};
const ContractAddition = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["ssrRender", _sfc_ssrRender$u]]);
const _sfc_main$t = {
  props: ["id"],
  data() {
    return {
      items: [],
      item: {},
      total_completed: 0,
      total_not_completed: 0
    };
  },
  methods: {
    formatMoney(value) {
      return Intl.NumberFormat("kz-KZ", { style: "currency", currency: "KZT" }).format(value);
    },
    getList() {
      getContractPayment(this.id).then((res) => {
        this.items = res.payment;
        this.total_completed = res.total_completed;
        this.total_not_completed = res.total_not_completed;
      });
    },
    addPayment() {
      let params = this.item;
      params.contract_id = this.id;
      storeContractPayment(params).then(() => {
        this.getList();
      });
    },
    removePayment(id) {
      deleteContractPayment(id).then(() => {
        this.getList();
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$t(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "payment" }, _attrs))}><div class="d-flex"><div><div class="text-subtitle1"><b>\u041E\u043F\u043B\u0430\u0442\u0430 \u043F\u043E \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0443</b></div><div class="wrapper item">`);
  if ($data.items.length > 0) {
    _push(ssrRenderComponent(QMarkupTable, null, {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<thead${_scopeId}><tr${_scopeId}><td${_scopeId}>\u0414\u0430\u0442\u0430</td><td${_scopeId}>\u0421\u0443\u043C\u043C\u0430</td><td${_scopeId}>-</td></tr></thead><tbody${_scopeId}><!--[-->`);
          ssrRenderList($data.items, (pay, i) => {
            _push2(`<tr${_scopeId}>`);
            if (pay.docs_contract_id === $props.id) {
              _push2(`<!--[--><td class="text-left"${_scopeId}>${ssrInterpolate(_ctx.$moment.unix(pay.date).format("YYYY-MM-DD"))}</td><td class="text-left"${_scopeId}>${ssrInterpolate($options.formatMoney(pay.amount))}</td><td class="text-left"${_scopeId}>`);
              _push2(ssrRenderComponent(QBtn, {
                color: "red",
                round: "",
                size: "xs",
                onClick: ($event) => $options.removePayment(pay.id),
                icon: "delete"
              }, null, _parent2, _scopeId));
              _push2(`</td><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</tr>`);
          });
          _push2(`<!--]--></tbody>`);
        } else {
          return [
            createVNode("thead", null, [
              createVNode("tr", null, [
                createVNode("td", null, "\u0414\u0430\u0442\u0430"),
                createVNode("td", null, "\u0421\u0443\u043C\u043C\u0430"),
                createVNode("td", null, "-")
              ])
            ]),
            createVNode("tbody", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.items, (pay, i) => {
                return openBlock(), createBlock("tr", { key: i }, [
                  pay.docs_contract_id === $props.id ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("td", { class: "text-left" }, toDisplayString(_ctx.$moment.unix(pay.date).format("YYYY-MM-DD")), 1),
                    createVNode("td", { class: "text-left" }, toDisplayString($options.formatMoney(pay.amount)), 1),
                    createVNode("td", { class: "text-left" }, [
                      createVNode(QBtn, {
                        color: "red",
                        round: "",
                        size: "xs",
                        onClick: ($event) => $options.removePayment(pay.id),
                        icon: "delete"
                      }, null, 8, ["onClick"])
                    ])
                  ], 64)) : createCommentVNode("", true)
                ]);
              }), 128))
            ])
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(`</div></div>`);
  _push(ssrRenderComponent(QSeparator, { class: "q-my-md" }, null, _parent));
  _push(`<div><div class="label"> \u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</div><div class="label item2">${ssrInterpolate($data.total_completed === 0 ? "-" : $options.formatMoney($data.total_completed))}</div></div><div><div class="label">\u041D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</div><div class="label item2">${ssrInterpolate($options.formatMoney($data.total_not_completed))}</div></div></div><div class="row q-pb-md q-gutter-sm q-pt-md"><div class="col">`);
  _push(ssrRenderComponent(QInput, {
    type: "date",
    filled: "",
    modelValue: $data.item.date,
    "onUpdate:modelValue": ($event) => $data.item.date = $event,
    dense: "",
    hint: "\u0414\u0430\u0442\u0430"
  }, null, _parent));
  _push(`</div><div class="col">`);
  _push(ssrRenderComponent(QInput, {
    filled: "",
    modelValue: $data.item.amount,
    "onUpdate:modelValue": ($event) => $data.item.amount = $event,
    label: "\u0421\u0443\u043C\u043C\u0430",
    dense: ""
  }, null, _parent));
  _push(`</div><div class="col">`);
  _push(ssrRenderComponent(QBtn, {
    icon: "add",
    class: "bg-primary",
    size: "md",
    "text-color": "white",
    onClick: $options.addPayment
  }, null, _parent));
  _push(`</div></div></div>`);
}
const _sfc_setup$t = _sfc_main$t.setup;
_sfc_main$t.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/contract/ContractPayment.vue");
  return _sfc_setup$t ? _sfc_setup$t(props, ctx) : void 0;
};
const ContractPayment = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["ssrRender", _sfc_ssrRender$t]]);
const _sfc_main$s = {
  components: { ContractAddition, ContractForm, ContractPayment },
  props: ["id"],
  data() {
    return {
      isLoad: true,
      dialogShow: false,
      item: {}
    };
  },
  methods: {
    getData() {
      getContract(this.id).then((res) => {
        this.item = res;
        this.isLoad = false;
      });
    },
    showEdit() {
      this.dialogShow = true;
    }
  },
  created() {
    this.getData();
  }
};
function _sfc_ssrRender$s(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_contract_payment = resolveComponent("contract-payment");
  const _component_contract_addition = resolveComponent("contract-addition");
  const _component_contract_form = resolveComponent("contract-form");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, {
    style: { "width": "1200px", "max-width": "80%" },
    id: "knowledge_card"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if (!$data.isLoad) {
          _push2(`<!--[-->`);
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="text-h6"${_scopeId2}>\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0430</div>`);
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, mergeProps({
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0430"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardSection, {
            style: { "max-height": "80vh", "height": "100%" },
            class: "scroll flex justify-between"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="q-gutter-md q-mb-lg" style="${ssrRenderStyle({ "width": "50%" })}"${_scopeId2}><div class="text-h6"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($data.item.name)}</b></div><div${_scopeId2}>\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430: <b${_scopeId2}>${ssrInterpolate($data.item.contract_id ? "\u2116" + $data.item.contract_id : "")}</b></div><div${_scopeId2}>\u0414\u0430\u0442\u0430: <b${_scopeId2}>${ssrInterpolate($data.item.date ? $data.item.date : "")}</b></div><div${_scopeId2}>\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: <b${_scopeId2}>${ssrInterpolate($data.item.agent ? $data.item.agent.name : "-")}</b></div><div${_scopeId2}>\u0421\u0443\u043C\u043C\u0430: <b${_scopeId2}>${ssrInterpolate($data.item.amount ? $data.item.amount + " \u20B8" : "-")}</b></div><div${_scopeId2}>\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: \u0441 <b${_scopeId2}>${ssrInterpolate($data.item.date_start ? $data.item.date_start : "")}</b> \u043F\u043E <b${_scopeId2}>${ssrInterpolate($data.item.date_end ? $data.item.date_end : "-")}</b></div><div${_scopeId2}>\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432: <b${_scopeId2}>${ssrInterpolate($data.item.date_service ? $data.item.date_service : "-")}</b></div><div${_scopeId2}>\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: <b${_scopeId2}>${ssrInterpolate($data.item.department ? $data.item.department.name : "-")}</b></div></div><div class="q-gutter-md q-mb-lg" style="${ssrRenderStyle({ "width": "50%" })}"${_scopeId2}>`);
                if ($data.item.id) {
                  _push3(ssrRenderComponent(_component_contract_payment, {
                    id: $data.item.id,
                    class: "mt-5"
                  }, null, _parent3, _scopeId2));
                } else {
                  _push3(`<!---->`);
                }
                _push3(`</div>`);
                if ($data.item.id) {
                  _push3(ssrRenderComponent(_component_contract_addition, {
                    id: $data.item.id
                  }, null, _parent3, _scopeId2));
                } else {
                  _push3(`<!---->`);
                }
              } else {
                return [
                  createVNode("div", {
                    class: "q-gutter-md q-mb-lg",
                    style: { "width": "50%" }
                  }, [
                    createVNode("div", { class: "text-h6" }, [
                      createVNode("b", null, toDisplayString($data.item.name), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430: "),
                      createVNode("b", null, toDisplayString($data.item.contract_id ? "\u2116" + $data.item.contract_id : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0414\u0430\u0442\u0430: "),
                      createVNode("b", null, toDisplayString($data.item.date ? $data.item.date : ""), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: "),
                      createVNode("b", null, toDisplayString($data.item.agent ? $data.item.agent.name : "-"), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0421\u0443\u043C\u043C\u0430: "),
                      createVNode("b", null, toDisplayString($data.item.amount ? $data.item.amount + " \u20B8" : "-"), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: \u0441 "),
                      createVNode("b", null, toDisplayString($data.item.date_start ? $data.item.date_start : ""), 1),
                      createTextVNode(" \u043F\u043E "),
                      createVNode("b", null, toDisplayString($data.item.date_end ? $data.item.date_end : "-"), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432: "),
                      createVNode("b", null, toDisplayString($data.item.date_service ? $data.item.date_service : "-"), 1)
                    ]),
                    createVNode("div", null, [
                      createTextVNode("\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: "),
                      createVNode("b", null, toDisplayString($data.item.department ? $data.item.department.name : "-"), 1)
                    ])
                  ]),
                  createVNode("div", {
                    class: "q-gutter-md q-mb-lg",
                    style: { "width": "50%" }
                  }, [
                    $data.item.id ? (openBlock(), createBlock(_component_contract_payment, {
                      key: 0,
                      id: $data.item.id,
                      class: "mt-5"
                    }, null, 8, ["id"])) : createCommentVNode("", true)
                  ]),
                  $data.item.id ? (openBlock(), createBlock(_component_contract_addition, {
                    key: 0,
                    id: $data.item.id
                  }, null, 8, ["id"])) : createCommentVNode("", true)
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QSeparator, null, null, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardActions, { align: "right" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QBtn, {
                  icon: "upload",
                  color: "primary",
                  onClick: ($event) => $options.showEdit()
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`\u0414\u043E\u043F. \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435`);
                    } else {
                      return [
                        createTextVNode("\u0414\u043E\u043F. \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, mergeProps({
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QBtn, {
                    icon: "upload",
                    color: "primary",
                    onClick: ($event) => $options.showEdit()
                  }, {
                    default: withCtx(() => [
                      createTextVNode("\u0414\u043E\u043F. \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    flat: "",
                    label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    color: "primary"
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
          _push2(`<!--]-->`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<div class="text-center"${_scopeId}>`);
        if ($data.isLoad) {
          _push2(ssrRenderComponent(QCircularProgress, {
            indeterminate: "",
            rounded: "",
            size: "50px",
            color: "secondary",
            class: "q-ma-md"
          }, null, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div>`);
      } else {
        return [
          !$data.isLoad ? (openBlock(), createBlock(Fragment, { key: 0 }, [
            createVNode(QCardSection, { class: "row items-center" }, {
              default: withCtx(() => [
                createVNode("div", { class: "text-h6" }, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0430"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ]),
              _: 1
            }),
            createVNode(QSeparator),
            createVNode(QCardSection, {
              style: { "max-height": "80vh", "height": "100%" },
              class: "scroll flex justify-between"
            }, {
              default: withCtx(() => [
                createVNode("div", {
                  class: "q-gutter-md q-mb-lg",
                  style: { "width": "50%" }
                }, [
                  createVNode("div", { class: "text-h6" }, [
                    createVNode("b", null, toDisplayString($data.item.name), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430: "),
                    createVNode("b", null, toDisplayString($data.item.contract_id ? "\u2116" + $data.item.contract_id : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0414\u0430\u0442\u0430: "),
                    createVNode("b", null, toDisplayString($data.item.date ? $data.item.date : ""), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: "),
                    createVNode("b", null, toDisplayString($data.item.agent ? $data.item.agent.name : "-"), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0421\u0443\u043C\u043C\u0430: "),
                    createVNode("b", null, toDisplayString($data.item.amount ? $data.item.amount + " \u20B8" : "-"), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F: \u0441 "),
                    createVNode("b", null, toDisplayString($data.item.date_start ? $data.item.date_start : ""), 1),
                    createTextVNode(" \u043F\u043E "),
                    createVNode("b", null, toDisplayString($data.item.date_end ? $data.item.date_end : "-"), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u0421\u0440\u043E\u043A \u043E\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u0443\u0441\u043B\u0443\u0433 (\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442), \u043F\u043E\u0441\u0442\u0430\u0432\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432: "),
                    createVNode("b", null, toDisplayString($data.item.date_service ? $data.item.date_service : "-"), 1)
                  ]),
                  createVNode("div", null, [
                    createTextVNode("\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442: "),
                    createVNode("b", null, toDisplayString($data.item.department ? $data.item.department.name : "-"), 1)
                  ])
                ]),
                createVNode("div", {
                  class: "q-gutter-md q-mb-lg",
                  style: { "width": "50%" }
                }, [
                  $data.item.id ? (openBlock(), createBlock(_component_contract_payment, {
                    key: 0,
                    id: $data.item.id,
                    class: "mt-5"
                  }, null, 8, ["id"])) : createCommentVNode("", true)
                ]),
                $data.item.id ? (openBlock(), createBlock(_component_contract_addition, {
                  key: 0,
                  id: $data.item.id
                }, null, 8, ["id"])) : createCommentVNode("", true)
              ]),
              _: 1
            }),
            createVNode(QSeparator),
            createVNode(QCardActions, { align: "right" }, {
              default: withCtx(() => [
                createVNode(QBtn, {
                  icon: "upload",
                  color: "primary",
                  onClick: ($event) => $options.showEdit()
                }, {
                  default: withCtx(() => [
                    createTextVNode("\u0414\u043E\u043F. \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435")
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  flat: "",
                  label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                  color: "primary"
                }, null, 512), [
                  [ClosePopup]
                ])
              ]),
              _: 1
            })
          ], 64)) : createCommentVNode("", true),
          createVNode("div", { class: "text-center" }, [
            $data.isLoad ? (openBlock(), createBlock(QCircularProgress, {
              key: 0,
              indeterminate: "",
              rounded: "",
              size: "50px",
              color: "secondary",
              class: "q-ma-md"
            })) : createCommentVNode("", true)
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShow,
    "onUpdate:modelValue": ($event) => $data.dialogShow = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_contract_form, { id: $props.id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_contract_form, { id: $props.id }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$s = _sfc_main$s.setup;
_sfc_main$s.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/contract/ContractDetail.vue");
  return _sfc_setup$s ? _sfc_setup$s(props, ctx) : void 0;
};
const ContractDetail = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["ssrRender", _sfc_ssrRender$s]]);
const _sfc_main$r = {
  components: {
    ContractForm,
    ContractDetail,
    MainFilter
  },
  data() {
    return {
      columns: ["\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430", "\u0414\u0430\u0442\u0430", "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435", "\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442", "\u0421\u0443\u043C\u043C\u0430", "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F (\u0441, \u043F\u043E)"],
      items: [],
      filters: ["date", "contract_id", "group"],
      params: {},
      data: {},
      formType: "create",
      contract_id: null,
      dialogAddItem: false,
      dialogShowItem: false
    };
  },
  methods: {
    getFilter() {
      this.$emitter.on("main_filter_event", (filter) => {
        this.params = filter;
        this.params.page = this.page;
        this.getList();
      });
    },
    showData(id) {
      this.dialogShowItem = true;
      this.contract_id = id;
    },
    getList() {
      getContractList(this.params).then((response) => {
        this.items = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    exportExcel() {
      Api.get("export/docs/contract", {
        params: this.params,
        responseType: "arraybuffer"
      }).then((response) => {
        FileDownload(response.data, "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0430.xlsx");
      });
    }
  },
  created() {
    this.getList();
    this.getFilter();
  },
  mounted() {
    this.$emitter.on("contract_form_dialog", () => {
      this.dialogAddItem = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$r(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_main_filter = resolveComponent("main-filter");
  const _component_contract_form = resolveComponent("contract-form");
  const _component_contract_detail = resolveComponent("contract-detail");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    color: "success",
    onClick: $options.exportExcel,
    rounded: "",
    icon: "file_download"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`\u042D\u043A\u0441\u043F\u043E\u0440\u0442`);
      } else {
        return [
          createTextVNode("\u042D\u043A\u0441\u043F\u043E\u0440\u0442")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QBtn, {
    color: "primary",
    round: "",
    icon: "add",
    onClick: ($event) => $data.dialogAddItem = true
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(_component_main_filter, { filters: $data.filters }, null, _parent));
  _push(ssrRenderComponent(QMarkupTable, {
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><!--[-->`);
        ssrRenderList($data.columns, (column) => {
          _push2(`<th class="text-left"${_scopeId}><span class="text-subtitle2"${_scopeId}>${ssrInterpolate(column)}</span></th>`);
        });
        _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item) => {
          _push2(`<tr${_scopeId}><td class="text-left cursor-pointer"${_scopeId}> \u2116 ${ssrInterpolate(item.contract_id)}</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.date)}</td><td class="text-left"${_scopeId}>`);
          if (item.file) {
            _push2(`<a${ssrRenderAttr("href", item.file)} target="_blank" download${_scopeId}>${ssrInterpolate(item.name)}</a>`);
          } else {
            _push2(`<span${_scopeId}>${ssrInterpolate(item.name)}</span>`);
          }
          _push2(`</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.agent ? item.agent.name : "")} | ${ssrInterpolate(item.agent ? item.agent.bin : "")}</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.amount)} \u20B8</td><td class="text-left"${_scopeId}>c ${ssrInterpolate(item.date_start)} \u043F\u043E ${ssrInterpolate(item.date_end)}</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.columns, (column) => {
                return openBlock(), createBlock("th", { class: "text-left" }, [
                  createVNode("span", { class: "text-subtitle2" }, toDisplayString(column), 1)
                ]);
              }), 256))
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
              return openBlock(), createBlock("tr", { key: _ctx.i }, [
                createVNode("td", {
                  class: "text-left cursor-pointer",
                  onClick: ($event) => $options.showData(item.id)
                }, " \u2116 " + toDisplayString(item.contract_id), 9, ["onClick"]),
                createVNode("td", { class: "text-left" }, toDisplayString(item.date), 1),
                createVNode("td", { class: "text-left" }, [
                  item.file ? (openBlock(), createBlock("a", {
                    key: 0,
                    href: item.file,
                    target: "_blank",
                    download: ""
                  }, toDisplayString(item.name), 9, ["href"])) : (openBlock(), createBlock("span", { key: 1 }, toDisplayString(item.name), 1))
                ]),
                createVNode("td", { class: "text-left" }, toDisplayString(item.agent ? item.agent.name : "") + " | " + toDisplayString(item.agent ? item.agent.bin : ""), 1),
                createVNode("td", { class: "text-left" }, toDisplayString(item.amount) + " \u20B8", 1),
                createVNode("td", { class: "text-left" }, "c " + toDisplayString(item.date_start) + " \u043F\u043E " + toDisplayString(item.date_end), 1)
              ]);
            }), 128))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAddItem,
    "onUpdate:modelValue": ($event) => $data.dialogAddItem = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_contract_form, { type: $data.formType }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_contract_form, { type: $data.formType }, null, 8, ["type"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShowItem,
    "onUpdate:modelValue": ($event) => $data.dialogShowItem = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_contract_detail, { id: $data.contract_id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_contract_detail, { id: $data.contract_id }, null, 8, ["id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$r = _sfc_main$r.setup;
_sfc_main$r.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/contract/ContractList.vue");
  return _sfc_setup$r ? _sfc_setup$r(props, ctx) : void 0;
};
const ContractList = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["ssrRender", _sfc_ssrRender$r]]);
function getSampleList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/template/list", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeSample(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/template/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function deleteSample(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/docs/template/" + id + "/delete").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
const _sfc_main$q = {
  data() {
    return {
      item: {},
      errors: [],
      loadingBtn: false,
      showBanner: false
    };
  },
  methods: {
    storeData() {
      this.showBanner = false;
      this.loadingBtn = true;
      storeSample(this.item).then((response) => {
        emitter.emit("sample_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => {
        this.loadingBtn = false;
      });
    }
  }
};
function _sfc_ssrRender$q(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.name,
                "onUpdate:modelValue": ($event) => $data.item.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.file,
                "onUpdate:modelValue": ($event) => $data.item.file = $event,
                label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.name,
                      "onUpdate:modelValue": ($event) => $data.item.name = $event,
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.file,
                      "onUpdate:modelValue": ($event) => $data.item.file = $event,
                      label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e[0])}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e[0]), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("span", null, toDisplayString(e[0]), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-right flex"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              _push3(ssrRenderComponent(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.loadingBtn
              }, null, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "text-right flex" }, [
                  createVNode(QSpace),
                  createVNode("div", { class: "q-gutter-sm" }, [
                    createVNode(QBtn, {
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      color: "primary",
                      onClick: $options.storeData,
                      loading: $data.loadingBtn
                    }, null, 8, ["onClick", "loading"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.name,
                    "onUpdate:modelValue": ($event) => $data.item.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.file,
                    "onUpdate:modelValue": ($event) => $data.item.file = $event,
                    label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e[0]), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "text-right flex" }, [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  createVNode(QBtn, {
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.loadingBtn
                  }, null, 8, ["onClick", "loading"])
                ])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$q = _sfc_main$q.setup;
_sfc_main$q.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/sample/SampleForm.vue");
  return _sfc_setup$q ? _sfc_setup$q(props, ctx) : void 0;
};
const SampleForm = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["ssrRender", _sfc_ssrRender$q]]);
const _sfc_main$p = {
  components: { SampleForm },
  data() {
    return {
      items: [],
      search: "",
      editAccess: false,
      dialogAdd: false
    };
  },
  methods: {
    getList() {
      getSampleList(this.params).then((response) => {
        this.items = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    removeData(id) {
      deleteSample(id).then((response) => {
        this.getList();
      });
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    emitter.on("sample_dialog", () => {
      this.dialogAdd = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$p(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_sample_form = resolveComponent("sample-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $data.dialogAdd = true
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(QMarkupTable, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><th class="text-left"${_scopeId}>\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u044F</th><th class="text-left"${_scopeId}>\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438</th><th class="text-left"${_scopeId}>\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435</th></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<tr${_scopeId}>`);
          if (item.files) {
            _push2(`<!--[--><td${_scopeId}><a${ssrRenderAttr("href", item.files ? item.files.file : "")} target="_blank" download${_scopeId}>`);
            _push2(ssrRenderComponent(QChip, {
              style: { "cursor": "pointer" },
              class: "custom subtitle-1"
            }, {
              default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(QIcon, {
                    class: "q-mr-2",
                    name: "description"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(item.name)}`);
                } else {
                  return [
                    createVNode(QIcon, {
                      class: "q-mr-2",
                      name: "description"
                    }),
                    createTextVNode(" " + toDisplayString(item.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            _push2(`</a></td><td${_scopeId}>${ssrInterpolate(_ctx.$moment(item.created_at).format("YYYY-MM-DD HH:mm:ss"))}</td><td${_scopeId}>`);
            _push2(ssrRenderComponent(QBtn, {
              color: "red",
              icon: "delete",
              round: "",
              size: "sm",
              onClick: ($event) => $options.removeData(item.id)
            }, null, _parent2, _scopeId));
            _push2(`</td><!--]-->`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              createVNode("th", { class: "text-left" }, "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u044F"),
              createVNode("th", { class: "text-left" }, "\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438"),
              createVNode("th", { class: "text-left" }, "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435")
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
              return openBlock(), createBlock("tr", { key: index2 }, [
                item.files ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createVNode("td", null, [
                    createVNode("a", {
                      href: item.files ? item.files.file : "",
                      target: "_blank",
                      download: ""
                    }, [
                      createVNode(QChip, {
                        style: { "cursor": "pointer" },
                        class: "custom subtitle-1"
                      }, {
                        default: withCtx(() => [
                          createVNode(QIcon, {
                            class: "q-mr-2",
                            name: "description"
                          }),
                          createTextVNode(" " + toDisplayString(item.name), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ], 8, ["href"])
                  ]),
                  createVNode("td", null, toDisplayString(_ctx.$moment(item.created_at).format("YYYY-MM-DD HH:mm:ss")), 1),
                  createVNode("td", null, [
                    createVNode(QBtn, {
                      color: "red",
                      icon: "delete",
                      round: "",
                      size: "sm",
                      onClick: ($event) => $options.removeData(item.id)
                    }, null, 8, ["onClick"])
                  ])
                ], 64)) : createCommentVNode("", true)
              ]);
            }), 128))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAdd,
    "onUpdate:modelValue": ($event) => $data.dialogAdd = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_sample_form, null, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_sample_form)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$p = _sfc_main$p.setup;
_sfc_main$p.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/sample/SampleList.vue");
  return _sfc_setup$p ? _sfc_setup$p(props, ctx) : void 0;
};
const TemplateList = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["ssrRender", _sfc_ssrRender$p]]);
function getLearningCatalog(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/learning/catalog", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getLearningCatalogDetail(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/learning/catalog/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeLearning(params) {
  return new Promise((resolve, reject) => {
    Api.post("/learning/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeLearningCatalog(params) {
  return new Promise((resolve, reject) => {
    Api.post("/learning/catalog/store", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function storeLearningDetailViewer(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/learning/viewer/store", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
const _sfc_main$o = {
  props: ["catalog"],
  data() {
    return {
      item: {
        catalog: this.catalog,
        catalog_id: this.catalog.id,
        file: null
      },
      errors: [],
      catalogs: [],
      additional_files: [],
      showBanner: false,
      showInput: false,
      btnLoading: false
    };
  },
  methods: {
    addMore() {
      this.additional_files.push({
        name: "",
        file: null
      });
    },
    removeMore(i) {
      this.additional_files.splice(i, 1);
    },
    storeData() {
      this.btnLoading = true;
      this.showBanner = false;
      this.item.additional_files = this.additional_files;
      let formData = new FormData();
      for (let i = 0; i < this.additional_files.length; i++) {
        formData.append("addition_files[]", this.additional_files[i].file);
        formData.append("addition_names[]", this.additional_files[i].name);
      }
      formData.append("addition_file_count", this.additional_files.length);
      formData.append("file", this.item.file);
      formData.append("name", this.item.name);
      formData.append("catalog_id", this.item.catalog.id);
      storeLearning(formData).then((response) => {
        emitter.emit("learning_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => [
        this.btnLoading = false
      ]);
    },
    getCatalog() {
      getLearningCatalog(this.params).then((response) => {
        this.catalogs = response;
      });
    },
    addCatalog() {
      storeLearningCatalog({ catalog: this.item.text }).then((response) => {
        this.getCatalog();
        this.item.catalog = response.data;
        emitter.emit("learning_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => [
        this.btnLoading = false
      ]);
    }
  },
  created() {
    this.getCatalog();
  }
};
function _sfc_ssrRender$o(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                modelValue: $data.item.name,
                "onUpdate:modelValue": ($event) => $data.item.name = $event,
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSelect, {
                filled: "",
                modelValue: $data.item.catalog,
                "onUpdate:modelValue": ($event) => $data.item.catalog = $event,
                options: $data.catalogs,
                "option-value": "id",
                "option-label": (item) => item.name,
                label: "\u0420\u0430\u0437\u0434\u0435\u043B"
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
              _push3(ssrRenderComponent(QBtn, {
                icon: !$data.showInput ? "add" : "remove",
                color: "primary",
                onClick: ($event) => $data.showInput = !$data.showInput
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
              if ($data.showInput) {
                _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
                _push3(ssrRenderComponent(QInput, {
                  filled: "",
                  modelValue: $data.item.text,
                  "onUpdate:modelValue": ($event) => $data.item.text = $event,
                  label: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B *"
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
                _push3(ssrRenderComponent(QBtn, {
                  icon: "add",
                  color: "primary",
                  onClick: $options.addCatalog
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else {
                _push3(`<!---->`);
              }
              _push3(`<div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col col-md-6"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                filled: "",
                modelValue: $data.item.file,
                "onUpdate:modelValue": ($event) => $data.item.file = $event,
                label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              if ($data.item.file && typeof this.item.file === "string") {
                _push3(`<a${ssrRenderAttr("href", $data.item.file)} target="_blank"${_scopeId2}>`);
                _push3(ssrRenderComponent(QBtn, {
                  icon: "description",
                  label: "\u0424\u0430\u0439\u043B",
                  color: "dark"
                }, null, _parent3, _scopeId2));
                _push3(`</a>`);
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div></div>`);
              _push3(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent3, _scopeId2));
              _push3(`<span${_scopeId2}>\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B</span><div class="q-pb-sm"${_scopeId2}><!--[-->`);
              ssrRenderList($data.additional_files, (el, index2) => {
                _push3(`<div class="q-gutter-sm row"${_scopeId2}>`);
                _push3(ssrRenderComponent(QInput, {
                  filled: "",
                  dense: "",
                  label: "\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                  modelValue: el.name,
                  "onUpdate:modelValue": ($event) => el.name = $event,
                  class: "q-mb-sm col"
                }, {
                  append: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QBtn, {
                        onClick: ($event) => $options.removeMore(index2),
                        color: "red",
                        size: "xs",
                        rounded: ""
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QIcon, {
                              name: "remove",
                              size: "xs"
                            }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QIcon, {
                                name: "remove",
                                size: "xs"
                              })
                            ];
                          }
                        }),
                        _: 2
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QBtn, {
                          onClick: ($event) => $options.removeMore(index2),
                          color: "red",
                          size: "xs",
                          rounded: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "remove",
                              size: "xs"
                            })
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QFile, {
                  filled: "",
                  dense: "",
                  modelValue: el.file,
                  "onUpdate:modelValue": ($event) => el.file = $event,
                  label: "\u0424\u0430\u0439\u043B",
                  class: "col"
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              });
              _push3(`<!--]--></div>`);
              _push3(ssrRenderComponent(QBtn, {
                color: "primary",
                onClick: $options.addMore,
                size: "md"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(` \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C `);
                    _push4(ssrRenderComponent(QIcon, { name: "add" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                      createVNode(QIcon, { name: "add" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.name,
                      "onUpdate:modelValue": ($event) => $data.item.name = $event,
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QSelect, {
                      filled: "",
                      modelValue: $data.item.catalog,
                      "onUpdate:modelValue": ($event) => $data.item.catalog = $event,
                      options: $data.catalogs,
                      "option-value": "id",
                      "option-label": (item) => item.name,
                      label: "\u0420\u0430\u0437\u0434\u0435\u043B"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "option-label"])
                  ]),
                  createVNode(QBtn, {
                    icon: !$data.showInput ? "add" : "remove",
                    color: "primary",
                    onClick: ($event) => $data.showInput = !$data.showInput
                  }, null, 8, ["icon", "onClick"])
                ]),
                $data.showInput ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "row q-pb-md"
                }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      modelValue: $data.item.text,
                      "onUpdate:modelValue": ($event) => $data.item.text = $event,
                      label: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B *"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode(QBtn, {
                    icon: "add",
                    color: "primary",
                    onClick: $options.addCatalog
                  }, null, 8, ["onClick"])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col col-md-6" }, [
                    createVNode(QFile, {
                      color: "teal",
                      filled: "",
                      modelValue: $data.item.file,
                      "onUpdate:modelValue": ($event) => $data.item.file = $event,
                      label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    $data.item.file && typeof this.item.file === "string" ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: $data.item.file,
                      target: "_blank"
                    }, [
                      createVNode(QBtn, {
                        icon: "description",
                        label: "\u0424\u0430\u0439\u043B",
                        color: "dark"
                      })
                    ], 8, ["href"])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode(QSeparator, { class: "q-my-sm" }),
                createVNode("span", null, "\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B"),
                createVNode("div", { class: "q-pb-sm" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.additional_files, (el, index2) => {
                    return openBlock(), createBlock("div", {
                      key: index2,
                      class: "q-gutter-sm row"
                    }, [
                      createVNode(QInput, {
                        filled: "",
                        dense: "",
                        label: "\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                        modelValue: el.name,
                        "onUpdate:modelValue": ($event) => el.name = $event,
                        class: "q-mb-sm col"
                      }, {
                        append: withCtx(() => [
                          createVNode(QBtn, {
                            onClick: ($event) => $options.removeMore(index2),
                            color: "red",
                            size: "xs",
                            rounded: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(QIcon, {
                                name: "remove",
                                size: "xs"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 2
                      }, 1032, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(QFile, {
                        filled: "",
                        dense: "",
                        modelValue: el.file,
                        "onUpdate:modelValue": ($event) => el.file = $event,
                        label: "\u0424\u0430\u0439\u043B",
                        class: "col"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]);
                  }), 128))
                ]),
                createVNode(QBtn, {
                  color: "primary",
                  onClick: $options.addMore,
                  size: "md"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                    createVNode(QIcon, { name: "add" })
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              _push3(ssrRenderComponent(QBtn, {
                label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                color: "primary",
                onClick: $options.storeData,
                loading: $data.btnLoading
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  createVNode(QBtn, {
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.name,
                    "onUpdate:modelValue": ($event) => $data.item.name = $event,
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QSelect, {
                    filled: "",
                    modelValue: $data.item.catalog,
                    "onUpdate:modelValue": ($event) => $data.item.catalog = $event,
                    options: $data.catalogs,
                    "option-value": "id",
                    "option-label": (item) => item.name,
                    label: "\u0420\u0430\u0437\u0434\u0435\u043B"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "option-label"])
                ]),
                createVNode(QBtn, {
                  icon: !$data.showInput ? "add" : "remove",
                  color: "primary",
                  onClick: ($event) => $data.showInput = !$data.showInput
                }, null, 8, ["icon", "onClick"])
              ]),
              $data.showInput ? (openBlock(), createBlock("div", {
                key: 0,
                class: "row q-pb-md"
              }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    modelValue: $data.item.text,
                    "onUpdate:modelValue": ($event) => $data.item.text = $event,
                    label: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B *"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode(QBtn, {
                  icon: "add",
                  color: "primary",
                  onClick: $options.addCatalog
                }, null, 8, ["onClick"])
              ])) : createCommentVNode("", true),
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col col-md-6" }, [
                  createVNode(QFile, {
                    color: "teal",
                    filled: "",
                    modelValue: $data.item.file,
                    "onUpdate:modelValue": ($event) => $data.item.file = $event,
                    label: "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", { class: "col" }, [
                  $data.item.file && typeof this.item.file === "string" ? (openBlock(), createBlock("a", {
                    key: 0,
                    href: $data.item.file,
                    target: "_blank"
                  }, [
                    createVNode(QBtn, {
                      icon: "description",
                      label: "\u0424\u0430\u0439\u043B",
                      color: "dark"
                    })
                  ], 8, ["href"])) : createCommentVNode("", true)
                ])
              ]),
              createVNode(QSeparator, { class: "q-my-sm" }),
              createVNode("span", null, "\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B"),
              createVNode("div", { class: "q-pb-sm" }, [
                (openBlock(true), createBlock(Fragment, null, renderList($data.additional_files, (el, index2) => {
                  return openBlock(), createBlock("div", {
                    key: index2,
                    class: "q-gutter-sm row"
                  }, [
                    createVNode(QInput, {
                      filled: "",
                      dense: "",
                      label: "\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                      modelValue: el.name,
                      "onUpdate:modelValue": ($event) => el.name = $event,
                      class: "q-mb-sm col"
                    }, {
                      append: withCtx(() => [
                        createVNode(QBtn, {
                          onClick: ($event) => $options.removeMore(index2),
                          color: "red",
                          size: "xs",
                          rounded: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "remove",
                              size: "xs"
                            })
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 2
                    }, 1032, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(QFile, {
                      filled: "",
                      dense: "",
                      modelValue: el.file,
                      "onUpdate:modelValue": ($event) => el.file = $event,
                      label: "\u0424\u0430\u0439\u043B",
                      class: "col"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]);
                }), 128))
              ]),
              createVNode(QBtn, {
                color: "primary",
                onClick: $options.addMore,
                size: "md"
              }, {
                default: withCtx(() => [
                  createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                  createVNode(QIcon, { name: "add" })
                ]),
                _: 1
              }, 8, ["onClick"])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QSpace),
              createVNode("div", { class: "q-gutter-sm" }, [
                createVNode(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$o = _sfc_main$o.setup;
_sfc_main$o.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/learning/LearningForm.vue");
  return _sfc_setup$o ? _sfc_setup$o(props, ctx) : void 0;
};
const LearningForm = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["ssrRender", _sfc_ssrRender$o]]);
const _sfc_main$n = {
  components: { LearningForm },
  data() {
    return {
      items: [],
      dialogAdd: false,
      catalog: {}
    };
  },
  methods: {
    getList() {
      getLearningCatalog().then((response) => {
        this.items = response;
      }).catch((reject) => {
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$n(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_learning_form = resolveComponent("learning-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $data.dialogAdd = true
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(QList, {
    bordered: "",
    separator: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(ssrRenderComponent(QItem, mergeProps({
            clickable: "",
            key: index2,
            to: "/docs/learning/" + item.id + "/show"
          }, ssrGetDirectiveProps(_ctx, Ripple)), {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QItemSection, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<div class="item flex items-center justify-between"${_scopeId3}><span${_scopeId3}>`);
                      _push4(ssrRenderComponent(QIcon, {
                        name: "folder",
                        size: "60px",
                        color: "warning"
                      }, null, _parent4, _scopeId3));
                      _push4(` ${ssrInterpolate(item.name)}</span>`);
                      _push4(ssrRenderComponent(QBadge, {
                        rounded: "",
                        color: "black",
                        label: "3"
                      }, null, _parent4, _scopeId3));
                      _push4(`</div>`);
                    } else {
                      return [
                        createVNode("div", { class: "item flex items-center justify-between" }, [
                          createVNode("span", null, [
                            createVNode(QIcon, {
                              name: "folder",
                              size: "60px",
                              color: "warning"
                            }),
                            createTextVNode(" " + toDisplayString(item.name), 1)
                          ]),
                          createVNode(QBadge, {
                            rounded: "",
                            color: "black",
                            label: "3"
                          })
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createVNode("div", { class: "item flex items-center justify-between" }, [
                        createVNode("span", null, [
                          createVNode(QIcon, {
                            name: "folder",
                            size: "60px",
                            color: "warning"
                          }),
                          createTextVNode(" " + toDisplayString(item.name), 1)
                        ]),
                        createVNode(QBadge, {
                          rounded: "",
                          color: "black",
                          label: "3"
                        })
                      ])
                    ]),
                    _: 2
                  }, 1024)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
        });
        _push2(`<!--]-->`);
      } else {
        return [
          (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
            return withDirectives((openBlock(), createBlock(QItem, {
              clickable: "",
              key: index2,
              to: "/docs/learning/" + item.id + "/show"
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, null, {
                  default: withCtx(() => [
                    createVNode("div", { class: "item flex items-center justify-between" }, [
                      createVNode("span", null, [
                        createVNode(QIcon, {
                          name: "folder",
                          size: "60px",
                          color: "warning"
                        }),
                        createTextVNode(" " + toDisplayString(item.name), 1)
                      ]),
                      createVNode(QBadge, {
                        rounded: "",
                        color: "black",
                        label: "3"
                      })
                    ])
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 2
            }, 1032, ["to"])), [
              [Ripple]
            ]);
          }), 128))
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAdd,
    "onUpdate:modelValue": ($event) => $data.dialogAdd = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_learning_form, { catalog: $data.catalog }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_learning_form, { catalog: $data.catalog }, null, 8, ["catalog"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$n = _sfc_main$n.setup;
_sfc_main$n.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/learning/LearningList.vue");
  return _sfc_setup$n ? _sfc_setup$n(props, ctx) : void 0;
};
const LearningList = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["ssrRender", _sfc_ssrRender$n]]);
const _sfc_main$m = {
  props: ["id"],
  components: { LearningForm },
  data() {
    return {
      items: [],
      catalog: [],
      columns: ["-", "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435", "\u0414\u043E\u043F. \u0444\u0430\u0439\u043B\u044B", "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435", "-"],
      dialogDeleteCatalog: false,
      dialogAdd: false,
      showSelect: false
    };
  },
  methods: {
    getList() {
      this.items = [];
      getLearningCatalogDetail(this.id).then((response) => {
        this.catalog = response.catalog;
        this.items = response.files;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    storeViewer(id) {
      storeLearningDetailViewer({ learning_id: id }).then((response) => {
        this.getList();
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    removeData(id) {
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    emitter.on("learning_dialog", () => {
      this.dialogAdd = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$m(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_learning_form = resolveComponent("learning-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $data.dialogAdd = true
  }, null, _parent));
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "red",
    icon: "delete",
    onClick: ($event) => $data.dialogDeleteCatalog = true
  }, null, _parent));
  _push(`</div></div>`);
  if ($data.items.length > 0) {
    _push(ssrRenderComponent(QMarkupTable, {
      flat: "",
      bordered: "",
      cell: "",
      "wrap-cells": true
    }, {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<thead${_scopeId}><tr${_scopeId}><!--[-->`);
          ssrRenderList($data.columns, (column) => {
            _push2(`<th class="text-left"${_scopeId}><span class="text-subtitle2"${_scopeId}>${ssrInterpolate(column)}</span></th>`);
          });
          _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
          ssrRenderList($data.items, (item) => {
            _push2(`<tr${_scopeId}><td class="text-left" style="${ssrRenderStyle({ "width": "60px" })}"${_scopeId}>`);
            _push2(ssrRenderComponent(QBtn, {
              color: "primary",
              icon: "edit",
              round: "",
              size: "xs",
              onClick: ($event) => $options.removeData(item.id)
            }, null, _parent2, _scopeId));
            _push2(`</td><td class="text-left"${_scopeId}><a${ssrRenderAttr("href", item.file.file)} target="_blank"${_scopeId}><span class="text-subtitle1"${_scopeId}>`);
            _push2(ssrRenderComponent(QIcon, {
              name: "description",
              size: "sm"
            }, null, _parent2, _scopeId));
            _push2(` `);
            _push2(ssrRenderComponent(QChip, null, {
              default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(item.file ? item.file.name : "")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.file ? item.file.name : ""), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            _push2(`</span></a></td><td class="text-left"${_scopeId}><!--[-->`);
            ssrRenderList(item.files, (af, i) => {
              _push2(`<div class="q-pl-xs"${_scopeId}>`);
              _push2(ssrRenderComponent(QIcon, {
                name: "description",
                size: "xs"
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(QChip, null, {
                default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<a target="_blank"${ssrRenderAttr("href", af.file)}${_scopeId2}>${ssrInterpolate(af.name)}</a><br${_scopeId2}>`);
                  } else {
                    return [
                      createVNode("a", {
                        target: "_blank",
                        href: af.file
                      }, toDisplayString(af.name), 9, ["href"]),
                      createVNode("br")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</div>`);
            });
            _push2(`<!--]--></td><td class="text-left"${_scopeId}><div class="q-gutter-md"${_scopeId}>`);
            if (!item.file.checked) {
              _push2(ssrRenderComponent(QCheckbox, {
                label: "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D(\u0430)",
                modelValue: item.file.checked,
                "onUpdate:modelValue": [($event) => item.file.checked = $event, ($event) => $options.storeViewer(item.file.id)]
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(QChip, { size: "12px" }, {
                default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`\u0412\u044B \u043E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u044B`);
                  } else {
                    return [
                      createTextVNode("\u0412\u044B \u043E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u044B")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            }
            _push2(`</div></td>`);
            if (item.file.viewers.length > 0) {
              _push2(`<td class="text-left" style="${ssrRenderStyle({ "width": "200px" })}"${_scopeId}>`);
              _push2(ssrRenderComponent(QSelect, {
                label: "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435",
                filled: "",
                dense: "",
                options: item.file.viewers,
                "option-label": (opt) => Object(opt).lastname + " " + Object(opt).firstname
              }, null, _parent2, _scopeId));
              _push2(`</td>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</tr>`);
          });
          _push2(`<!--]--></tbody>`);
        } else {
          return [
            createVNode("thead", null, [
              createVNode("tr", null, [
                (openBlock(true), createBlock(Fragment, null, renderList($data.columns, (column) => {
                  return openBlock(), createBlock("th", { class: "text-left" }, [
                    createVNode("span", { class: "text-subtitle2" }, toDisplayString(column), 1)
                  ]);
                }), 256))
              ])
            ]),
            createVNode("tbody", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
                return openBlock(), createBlock("tr", null, [
                  createVNode("td", {
                    class: "text-left",
                    style: { "width": "60px" }
                  }, [
                    createVNode(QBtn, {
                      color: "primary",
                      icon: "edit",
                      round: "",
                      size: "xs",
                      onClick: ($event) => $options.removeData(item.id)
                    }, null, 8, ["onClick"])
                  ]),
                  createVNode("td", { class: "text-left" }, [
                    createVNode("a", {
                      href: item.file.file,
                      target: "_blank"
                    }, [
                      createVNode("span", { class: "text-subtitle1" }, [
                        createVNode(QIcon, {
                          name: "description",
                          size: "sm"
                        }),
                        createTextVNode(),
                        createVNode(QChip, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.file ? item.file.name : ""), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ])
                    ], 8, ["href"])
                  ]),
                  createVNode("td", { class: "text-left" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(item.files, (af, i) => {
                      return openBlock(), createBlock("div", {
                        key: i,
                        class: "q-pl-xs"
                      }, [
                        createVNode(QIcon, {
                          name: "description",
                          size: "xs"
                        }),
                        createVNode(QChip, null, {
                          default: withCtx(() => [
                            createVNode("a", {
                              target: "_blank",
                              href: af.file
                            }, toDisplayString(af.name), 9, ["href"]),
                            createVNode("br")
                          ]),
                          _: 2
                        }, 1024)
                      ]);
                    }), 128))
                  ]),
                  createVNode("td", { class: "text-left" }, [
                    createVNode("div", { class: "q-gutter-md" }, [
                      !item.file.checked ? (openBlock(), createBlock(QCheckbox, {
                        key: 0,
                        label: "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D(\u0430)",
                        modelValue: item.file.checked,
                        "onUpdate:modelValue": [($event) => item.file.checked = $event, ($event) => $options.storeViewer(item.file.id)]
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (openBlock(), createBlock(QChip, {
                        key: 1,
                        size: "12px"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("\u0412\u044B \u043E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u044B")
                        ]),
                        _: 1
                      }))
                    ])
                  ]),
                  item.file.viewers.length > 0 ? (openBlock(), createBlock("td", {
                    key: 0,
                    class: "text-left",
                    style: { "width": "200px" }
                  }, [
                    createVNode(QSelect, {
                      label: "\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435",
                      filled: "",
                      dense: "",
                      options: item.file.viewers,
                      "option-label": (opt) => Object(opt).lastname + " " + Object(opt).firstname
                    }, null, 8, ["options", "option-label"])
                  ])) : createCommentVNode("", true)
                ]);
              }), 256))
            ])
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogDeleteCatalog,
    "onUpdate:modelValue": ($event) => $data.dialogDeleteCatalog = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div${_scopeId3}>\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?</div>`);
                    _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QBtn, mergeProps({
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                      createVNode(QSpace),
                      withDirectives(createVNode(QBtn, {
                        icon: "close",
                        flat: "",
                        round: "",
                        dense: ""
                      }, null, 512), [
                        [ClosePopup]
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QBtn, {
                      label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                      onClick: $options.removeData,
                      color: "red"
                    }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QBtn, {
                        label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                        onClick: $options.removeData,
                        color: "red"
                      }, null, 8, ["onClick"])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                    createVNode(QSpace),
                    withDirectives(createVNode(QBtn, {
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                      onClick: $options.removeData,
                      color: "red"
                    }, null, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, null, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx(() => [
                  createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    onClick: $options.removeData,
                    color: "red"
                  }, null, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogAdd,
    "onUpdate:modelValue": ($event) => $data.dialogAdd = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_learning_form, { catalog: $data.catalog }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_learning_form, { catalog: $data.catalog }, null, 8, ["catalog"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$m = _sfc_main$m.setup;
_sfc_main$m.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/learning/LearningDetail.vue");
  return _sfc_setup$m ? _sfc_setup$m(props, ctx) : void 0;
};
const LearningDetail = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["ssrRender", _sfc_ssrRender$m]]);
const _sfc_main$l = {
  data() {
    return {
      text: ""
    };
  }
};
function _sfc_ssrRender$l(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QEditor, mergeProps({
    modelValue: $data.text,
    "onUpdate:modelValue": ($event) => $data.text = $event,
    dense: _ctx.$q.screen.lt.md,
    toolbar: [
      [
        {
          label: _ctx.$q.lang.editor.align,
          icon: _ctx.$q.iconSet.editor.align,
          fixedLabel: true,
          list: "only-icons",
          options: ["left", "center", "right", "justify"]
        },
        {
          label: _ctx.$q.lang.editor.align,
          icon: _ctx.$q.iconSet.editor.align,
          fixedLabel: true,
          options: ["left", "center", "right", "justify"]
        }
      ],
      ["bold", "italic", "strike", "underline", "subscript", "superscript"],
      ["token", "hr", "link", "custom_btn"],
      ["print", "fullscreen"],
      [
        {
          label: _ctx.$q.lang.editor.formatting,
          icon: _ctx.$q.iconSet.editor.formatting,
          list: "no-icons",
          options: [
            "p",
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "code"
          ]
        },
        {
          label: _ctx.$q.lang.editor.fontSize,
          icon: _ctx.$q.iconSet.editor.fontSize,
          fixedLabel: true,
          fixedIcon: true,
          list: "no-icons",
          options: [
            "size-1",
            "size-2",
            "size-3",
            "size-4",
            "size-5",
            "size-6",
            "size-7"
          ]
        },
        {
          label: _ctx.$q.lang.editor.defaultFont,
          icon: _ctx.$q.iconSet.editor.font,
          fixedIcon: true,
          list: "no-icons",
          options: [
            "default_font",
            "arial",
            "arial_black",
            "comic_sans",
            "courier_new",
            "impact",
            "lucida_grande",
            "times_new_roman",
            "verdana"
          ]
        },
        "removeFormat"
      ],
      ["quote", "unordered", "ordered", "outdent", "indent"],
      ["undo", "redo"],
      ["viewsource"]
    ],
    fonts: {
      arial: "Arial",
      arial_black: "Arial Black",
      comic_sans: "Comic Sans MS",
      courier_new: "Courier New",
      impact: "Impact",
      lucida_grande: "Lucida Grande",
      times_new_roman: "Times New Roman",
      verdana: "Verdana"
    }
  }, _attrs), null, _parent));
}
const _sfc_setup$l = _sfc_main$l.setup;
_sfc_main$l.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/TextEditor.vue");
  return _sfc_setup$l ? _sfc_setup$l(props, ctx) : void 0;
};
const TextEditor = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["ssrRender", _sfc_ssrRender$l]]);
const _sfc_main$k = {
  data() {
    return {
      showBanner: false,
      loading: false,
      errors: [],
      employee: {
        description: ""
      }
    };
  },
  components: { TextEditor, SelectDepartment, SelectProfession, SelectEmployeeStatus },
  methods: {
    storeData() {
      this.loading = true;
      this.showBanner = false;
      this.employee.department = this.employee.department ? this.employee.department.id : null;
      this.employee.profession = this.employee.profession ? this.employee.profession.id : null;
      storeEmployee(this.employee).then((res) => {
        this.showBanner = false;
      }).catch((reject) => {
        this.showBanner = true;
        this.errors = reject;
      }).finally(() => {
        this.loading = false;
      });
    }
  }
};
function _sfc_ssrRender$k(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_department = resolveComponent("select-department");
  const _component_select_profession = resolveComponent("select-profession");
  const _component_text_editor = resolveComponent("text-editor");
  _push(`<!--[--><div class="q-ma-md q-gutter-sm row">`);
  _push(ssrRenderComponent(QInput, {
    filled: "",
    label: "\u041B\u043E\u0433\u0438\u043D",
    modelValue: $data.employee.login,
    "onUpdate:modelValue": ($event) => $data.employee.login = $event
  }, null, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    label: "\u041F\u0430\u0440\u043E\u043B\u044C",
    modelValue: $data.employee.password,
    "onUpdate:modelValue": ($event) => $data.employee.password = $event,
    maxlength: "20"
  }, null, _parent));
  _push(`</div><div class="q-ma-md q-gutter-sm row">`);
  _push(ssrRenderComponent(QInput, {
    filled: "",
    label: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F",
    class: "col",
    modelValue: $data.employee.lastname,
    "onUpdate:modelValue": ($event) => $data.employee.lastname = $event
  }, null, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    label: "\u0418\u043C\u044F",
    class: "col",
    modelValue: $data.employee.firstname,
    "onUpdate:modelValue": ($event) => $data.employee.firstname = $event
  }, null, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    label: "\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u0430",
    class: "col",
    modelValue: $data.employee.middlename,
    "onUpdate:modelValue": ($event) => $data.employee.middlename = $event
  }, null, _parent));
  _push(`</div><div class="q-ma-md q-gutter-sm row">`);
  _push(ssrRenderComponent(_component_select_department, {
    modelValue: $data.employee.department,
    "onUpdate:modelValue": ($event) => $data.employee.department = $event,
    class: "col",
    label: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435"
  }, null, _parent));
  _push(ssrRenderComponent(_component_select_profession, {
    modelValue: $data.employee.profession,
    "onUpdate:modelValue": ($event) => $data.employee.profession = $event,
    class: "col"
  }, null, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    modelValue: $data.employee.cabinet,
    "onUpdate:modelValue": ($event) => $data.employee.cabinet = $event,
    type: "text",
    class: "col",
    label: "\u043A\u0430\u0431\u0438\u043D\u0435\u0442"
  }, {
    prepend: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, { name: "door_front" }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, { name: "door_front" })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div><div class="q-ma-md q-gutter-sm row">`);
  _push(ssrRenderComponent(QInput, {
    filled: "",
    modelValue: $data.employee.email,
    "onUpdate:modelValue": ($event) => $data.employee.email = $event,
    type: "email",
    class: "col",
    label: "email"
  }, {
    prepend: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, { name: "mail" }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, { name: "mail" })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    modelValue: $data.employee.extension,
    "onUpdate:modelValue": ($event) => $data.employee.extension = $event,
    type: "text",
    class: "col",
    label: "\u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440"
  }, {
    prepend: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, { name: "call_end" }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, { name: "call_end" })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QInput, {
    filled: "",
    modelValue: $data.employee.phone,
    "onUpdate:modelValue": ($event) => $data.employee.phone = $event,
    label: "\u041C\u043E\u0431. \u0442\u0435\u043B\u0435\u0444\u043E\u043D",
    mask: "(###) ### - ####",
    "unmasked-value": "",
    hint: "\u0428\u0430\u0431\u043B\u043E\u043D: (###) ### - ####",
    class: "col"
  }, null, _parent));
  _push(ssrRenderComponent(QInput, {
    modelValue: $data.employee.birthdate,
    "onUpdate:modelValue": ($event) => $data.employee.birthdate = $event,
    type: "date",
    hint: "\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    style: { "width": "200px" }
  }, null, _parent));
  _push(`</div><div class="q-ma-md q-gutter-sm row">`);
  _push(ssrRenderComponent(_component_text_editor, {
    modelValue: $data.employee.description,
    "onUpdate:modelValue": ($event) => $data.employee.description = $event,
    class: "col"
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QCardSection, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.showBanner) {
          _push2(ssrRenderComponent(QBanner, {
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<!--[-->`);
                ssrRenderList($data.errors, (error) => {
                  _push3(`<div${_scopeId2}><!--[-->`);
                  ssrRenderList(error, (e) => {
                    _push3(`<div${_scopeId2}>${ssrInterpolate(e[0])}</div>`);
                  });
                  _push3(`<!--]--></div>`);
                });
                _push3(`<!--]-->`);
              } else {
                return [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("div", null, toDisplayString(e[0]), 1);
                      }), 256))
                    ]);
                  }), 256))
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          $data.showBanner ? (openBlock(), createBlock(QBanner, {
            key: 0,
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx(() => [
              (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                return openBlock(), createBlock("div", null, [
                  (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                    return openBlock(), createBlock("div", null, toDisplayString(e[0]), 1);
                  }), 256))
                ]);
              }), 256))
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QCardSection, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QBtn, {
          color: "primary",
          label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          onClick: ($event) => $options.storeData(),
          loading: $data.loading
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QIcon, {
                name: "save",
                class: "q-ml-sm"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QIcon, {
                  name: "save",
                  class: "q-ml-sm"
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QBtn, {
            color: "primary",
            label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
            onClick: ($event) => $options.storeData(),
            loading: $data.loading
          }, {
            default: withCtx(() => [
              createVNode(QIcon, {
                name: "save",
                class: "q-ml-sm"
              })
            ]),
            _: 1
          }, 8, ["onClick", "loading"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$k = _sfc_main$k.setup;
_sfc_main$k.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/employee/EmployeeCreate.vue");
  return _sfc_setup$k ? _sfc_setup$k(props, ctx) : void 0;
};
const EmployeeCreate = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["ssrRender", _sfc_ssrRender$k]]);
const _sfc_main$j = {
  components: { ProfileInfo, ProfileContact, ProfileAuth, EmployeeCreate },
  props: ["id", "type", "employee"],
  data() {
    return {
      tab: "tab1"
    };
  },
  methods: {}
};
function _sfc_ssrRender$j(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_profile_info = resolveComponent("profile-info");
  const _component_profile_contact = resolveComponent("profile-contact");
  const _component_profile_auth = resolveComponent("profile-auth");
  const _component_employee_create = resolveComponent("employee-create");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "80vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($props.type === "update") {
                _push3(`<div class="q-pa-md"${_scopeId2}><div class="q-gutter-y-md"${_scopeId2}><div class="q-pa-md"${_scopeId2}>`);
                _push3(ssrRenderComponent(QToolbar, { class: "bg-primary text-white shadow-2 rounded-borders" }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QTabs, {
                        modelValue: $data.tab,
                        "onUpdate:modelValue": ($event) => $data.tab = $event,
                        shrink: "",
                        stretch: ""
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QTab, { name: "tab1" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F`);
                                } else {
                                  return [
                                    createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                            _push5(ssrRenderComponent(QTab, { name: "tab2" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B`);
                                } else {
                                  return [
                                    createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                            _push5(ssrRenderComponent(QTab, { name: "tab3" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C`);
                                } else {
                                  return [
                                    createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                            _push5(ssrRenderComponent(QTab, { name: "tab4" }, {
                              default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                                if (_push6) {
                                  _push6(`\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F`);
                                } else {
                                  return [
                                    createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                                  ];
                                }
                              }),
                              _: 1
                            }, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QTab, { name: "tab1" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab2" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab3" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab4" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                                ]),
                                _: 1
                              })
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QBtn, {
                        flat: "",
                        label: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C"
                      }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QTabs, {
                          modelValue: $data.tab,
                          "onUpdate:modelValue": ($event) => $data.tab = $event,
                          shrink: "",
                          stretch: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QTab, { name: "tab1" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab2" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab3" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab4" }, {
                              default: withCtx(() => [
                                createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(QSpace),
                        createVNode(QBtn, {
                          flat: "",
                          label: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C"
                        })
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(`</div>`);
                _push3(ssrRenderComponent(QTabPanels, {
                  modelValue: $data.tab,
                  "onUpdate:modelValue": ($event) => $data.tab = $event,
                  animated: ""
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QTabPanel, { name: "tab1" }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(_component_profile_info, { employeeData: $props.employee }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(_component_profile_info, { employeeData: $props.employee }, null, 8, ["employeeData"])
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QTabPanel, { name: "tab2" }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(_component_profile_contact, { employeeData: $props.employee }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(_component_profile_contact, { employeeData: $props.employee }, null, 8, ["employeeData"])
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(QTabPanel, { name: "tab4" }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(_component_profile_auth, { employeeData: $props.employee }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(_component_profile_auth, { employeeData: $props.employee }, null, 8, ["employeeData"])
                            ];
                          }
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QTabPanel, { name: "tab1" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_info, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        }),
                        createVNode(QTabPanel, { name: "tab2" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_contact, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        }),
                        createVNode(QTabPanel, { name: "tab4" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_auth, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        })
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(`</div></div>`);
              } else {
                _push3(`<!---->`);
              }
              if ($props.type === "show" && $props.employee) {
                _push3(`<div class="content row"${_scopeId2}><div class="main-photo"${_scopeId2}><img${ssrRenderAttr("src", $props.employee.photo)} width="300"${_scopeId2}><div class="my-4 text-center"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($props.employee.status ? $props.employee.status.name : "-")}</b></div></div><div class="q-pa-md"${_scopeId2}><div class="title my-2"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($props.employee.fullname)}</b></div><div class="my-4 plate"${_scopeId2}> \u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C: <b${_scopeId2}>${ssrInterpolate($props.employee.profession ? $props.employee.profession.name : "-")}</b></div><div class="my-4 plate"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($props.employee.department ? $props.employee.department.name : "-")}</b></div><div class="my-4 plate"${_scopeId2}> \u041A\u0430\u0431\u0438\u043D\u0435\u0442: <b${_scopeId2}>${ssrInterpolate($props.employee.cabinet ? "\u2116" + $props.employee.cabinet : "-")}</b></div><div class="my-4 plate"${_scopeId2}> \u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440: <b${_scopeId2}>${ssrInterpolate($props.employee.extension ? $props.employee.extension : "-")}</b></div><div class="my-4 plate"${_scopeId2}> \u041C\u043E\u0431. \u043D\u043E\u043C\u0435\u0440: <b${_scopeId2}>${ssrInterpolate($props.employee.phone ? $props.employee.phone : "-")}</b></div><div class="my-4 plate"${_scopeId2}> E-mail: <b${_scopeId2}>${ssrInterpolate($props.employee.email ? $props.employee.email : "-")}</b></div><div class="my-4 plate"${_scopeId2}>${ssrInterpolate($props.employee.text)}</div></div></div>`);
              } else {
                _push3(`<!---->`);
              }
              if ($props.type === "create") {
                _push3(`<div class="q-pa-md"${_scopeId2}>`);
                _push3(ssrRenderComponent(_component_employee_create, null, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $props.type === "update" ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "q-pa-md"
                }, [
                  createVNode("div", { class: "q-gutter-y-md" }, [
                    createVNode("div", { class: "q-pa-md" }, [
                      createVNode(QToolbar, { class: "bg-primary text-white shadow-2 rounded-borders" }, {
                        default: withCtx(() => [
                          createVNode(QTabs, {
                            modelValue: $data.tab,
                            "onUpdate:modelValue": ($event) => $data.tab = $event,
                            shrink: "",
                            stretch: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(QTab, { name: "tab1" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab2" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab3" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                                ]),
                                _: 1
                              }),
                              createVNode(QTab, { name: "tab4" }, {
                                default: withCtx(() => [
                                  createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"]),
                          createVNode(QSpace),
                          createVNode(QBtn, {
                            flat: "",
                            label: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C"
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode(QTabPanels, {
                      modelValue: $data.tab,
                      "onUpdate:modelValue": ($event) => $data.tab = $event,
                      animated: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(QTabPanel, { name: "tab1" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_info, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        }),
                        createVNode(QTabPanel, { name: "tab2" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_contact, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        }),
                        createVNode(QTabPanel, { name: "tab4" }, {
                          default: withCtx(() => [
                            createVNode(_component_profile_auth, { employeeData: $props.employee }, null, 8, ["employeeData"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ])) : createCommentVNode("", true),
                $props.type === "show" && $props.employee ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "content row"
                }, [
                  createVNode("div", { class: "main-photo" }, [
                    createVNode("img", {
                      src: $props.employee.photo,
                      width: "300"
                    }, null, 8, ["src"]),
                    createVNode("div", { class: "my-4 text-center" }, [
                      createVNode("b", null, toDisplayString($props.employee.status ? $props.employee.status.name : "-"), 1)
                    ])
                  ]),
                  createVNode("div", { class: "q-pa-md" }, [
                    createVNode("div", { class: "title my-2" }, [
                      createVNode("b", null, toDisplayString($props.employee.fullname), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createTextVNode(" \u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C: "),
                      createVNode("b", null, toDisplayString($props.employee.profession ? $props.employee.profession.name : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createVNode("b", null, toDisplayString($props.employee.department ? $props.employee.department.name : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createTextVNode(" \u041A\u0430\u0431\u0438\u043D\u0435\u0442: "),
                      createVNode("b", null, toDisplayString($props.employee.cabinet ? "\u2116" + $props.employee.cabinet : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createTextVNode(" \u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440: "),
                      createVNode("b", null, toDisplayString($props.employee.extension ? $props.employee.extension : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createTextVNode(" \u041C\u043E\u0431. \u043D\u043E\u043C\u0435\u0440: "),
                      createVNode("b", null, toDisplayString($props.employee.phone ? $props.employee.phone : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, [
                      createTextVNode(" E-mail: "),
                      createVNode("b", null, toDisplayString($props.employee.email ? $props.employee.email : "-"), 1)
                    ]),
                    createVNode("div", { class: "my-4 plate" }, toDisplayString($props.employee.text), 1)
                  ])
                ])) : createCommentVNode("", true),
                $props.type === "create" ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "q-pa-md"
                }, [
                  createVNode(_component_employee_create)
                ])) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, { class: "text-right" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($props.type === "show") {
                _push3(ssrRenderComponent(QBtn, {
                  color: "primary",
                  onClick: ($event) => $props.type = "update"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QIcon, { name: "edit" }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QIcon, { name: "edit" })
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              if ($props.type === "update") {
                _push3(ssrRenderComponent(QBtn, {
                  color: "primary",
                  onClick: ($event) => $props.type = "show"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QIcon, { name: "description" }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QIcon, { name: "description" })
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $props.type === "show" ? (openBlock(), createBlock(QBtn, {
                  key: 0,
                  color: "primary",
                  onClick: ($event) => $props.type = "update"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, { name: "edit" })
                  ]),
                  _: 1
                }, 8, ["onClick"])) : createCommentVNode("", true),
                $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                  key: 1,
                  color: "primary",
                  onClick: ($event) => $props.type = "show"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, { name: "description" })
                  ]),
                  _: 1
                }, 8, ["onClick"])) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "80vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              $props.type === "update" ? (openBlock(), createBlock("div", {
                key: 0,
                class: "q-pa-md"
              }, [
                createVNode("div", { class: "q-gutter-y-md" }, [
                  createVNode("div", { class: "q-pa-md" }, [
                    createVNode(QToolbar, { class: "bg-primary text-white shadow-2 rounded-borders" }, {
                      default: withCtx(() => [
                        createVNode(QTabs, {
                          modelValue: $data.tab,
                          "onUpdate:modelValue": ($event) => $data.tab = $event,
                          shrink: "",
                          stretch: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QTab, { name: "tab1" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041E\u0431\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab2" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab3" }, {
                              default: withCtx(() => [
                                createTextVNode("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C")
                              ]),
                              _: 1
                            }),
                            createVNode(QTab, { name: "tab4" }, {
                              default: withCtx(() => [
                                createTextVNode("\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(QSpace),
                        createVNode(QBtn, {
                          flat: "",
                          label: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C"
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  createVNode(QTabPanels, {
                    modelValue: $data.tab,
                    "onUpdate:modelValue": ($event) => $data.tab = $event,
                    animated: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(QTabPanel, { name: "tab1" }, {
                        default: withCtx(() => [
                          createVNode(_component_profile_info, { employeeData: $props.employee }, null, 8, ["employeeData"])
                        ]),
                        _: 1
                      }),
                      createVNode(QTabPanel, { name: "tab2" }, {
                        default: withCtx(() => [
                          createVNode(_component_profile_contact, { employeeData: $props.employee }, null, 8, ["employeeData"])
                        ]),
                        _: 1
                      }),
                      createVNode(QTabPanel, { name: "tab4" }, {
                        default: withCtx(() => [
                          createVNode(_component_profile_auth, { employeeData: $props.employee }, null, 8, ["employeeData"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])) : createCommentVNode("", true),
              $props.type === "show" && $props.employee ? (openBlock(), createBlock("div", {
                key: 1,
                class: "content row"
              }, [
                createVNode("div", { class: "main-photo" }, [
                  createVNode("img", {
                    src: $props.employee.photo,
                    width: "300"
                  }, null, 8, ["src"]),
                  createVNode("div", { class: "my-4 text-center" }, [
                    createVNode("b", null, toDisplayString($props.employee.status ? $props.employee.status.name : "-"), 1)
                  ])
                ]),
                createVNode("div", { class: "q-pa-md" }, [
                  createVNode("div", { class: "title my-2" }, [
                    createVNode("b", null, toDisplayString($props.employee.fullname), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createTextVNode(" \u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C: "),
                    createVNode("b", null, toDisplayString($props.employee.profession ? $props.employee.profession.name : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createVNode("b", null, toDisplayString($props.employee.department ? $props.employee.department.name : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createTextVNode(" \u041A\u0430\u0431\u0438\u043D\u0435\u0442: "),
                    createVNode("b", null, toDisplayString($props.employee.cabinet ? "\u2116" + $props.employee.cabinet : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createTextVNode(" \u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440: "),
                    createVNode("b", null, toDisplayString($props.employee.extension ? $props.employee.extension : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createTextVNode(" \u041C\u043E\u0431. \u043D\u043E\u043C\u0435\u0440: "),
                    createVNode("b", null, toDisplayString($props.employee.phone ? $props.employee.phone : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, [
                    createTextVNode(" E-mail: "),
                    createVNode("b", null, toDisplayString($props.employee.email ? $props.employee.email : "-"), 1)
                  ]),
                  createVNode("div", { class: "my-4 plate" }, toDisplayString($props.employee.text), 1)
                ])
              ])) : createCommentVNode("", true),
              $props.type === "create" ? (openBlock(), createBlock("div", {
                key: 2,
                class: "q-pa-md"
              }, [
                createVNode(_component_employee_create)
              ])) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "text-right" }, {
            default: withCtx(() => [
              $props.type === "show" ? (openBlock(), createBlock(QBtn, {
                key: 0,
                color: "primary",
                onClick: ($event) => $props.type = "update"
              }, {
                default: withCtx(() => [
                  createVNode(QIcon, { name: "edit" })
                ]),
                _: 1
              }, 8, ["onClick"])) : createCommentVNode("", true),
              $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                key: 1,
                color: "primary",
                onClick: ($event) => $props.type = "show"
              }, {
                default: withCtx(() => [
                  createVNode(QIcon, { name: "description" })
                ]),
                _: 1
              }, 8, ["onClick"])) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$j = _sfc_main$j.setup;
_sfc_main$j.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/employee/EmployeeForm.vue");
  return _sfc_setup$j ? _sfc_setup$j(props, ctx) : void 0;
};
const EmployeeForm = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["ssrRender", _sfc_ssrRender$j]]);
const _sfc_main$i = {
  components: {
    EmployeeForm,
    MainFilter
  },
  data() {
    return {
      dialog: false,
      items: [],
      filters: ["employee", "department", "profession"],
      showFilter: false,
      show: false,
      toggleExport: false,
      page: 1,
      totalPage: 1,
      params: {},
      employeeData: {},
      employee_id: null,
      type: "create"
    };
  },
  methods: {
    showData(value) {
      this.employee_id = value.id;
      this.employeeData = value.data;
      this.dialog = true;
      this.type = value.type;
    },
    getList() {
      this.items = [];
      this.params.page = this.page;
      getEmployeeList(this.params).then((response) => {
        this.items = response.data;
        this.totalPage = response.meta.last_page;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    downloadExcel() {
      Api.get("export/employee", { responseType: "arraybuffer" }).then((response) => {
        FileDownload(response.data, "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438.xlsx");
      });
    },
    getFilter() {
      this.$emitter.on("main_filter_event", (filter) => {
        this.params = filter;
        this.params.page = this.page;
        this.getList();
      });
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    this.getFilter();
  }
};
function _sfc_ssrRender$i(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_main_filter = resolveComponent("main-filter");
  const _component_employee_form = resolveComponent("employee-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $options.showData({ type: "create" })
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(_component_main_filter, { filters: $data.filters }, null, _parent));
  _push(ssrRenderComponent(QMarkupTable, {
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><th class="text-left"${_scopeId}>\u0424\u043E\u0442\u043E</th><th class="text-left"${_scopeId}>\u0424\u0418\u041E</th><th class="text-left"${_scopeId}>\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C</th><th class="text-left"${_scopeId}>\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435</th><th class="text-left"${_scopeId}>\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440</th><th class="text-left"${_scopeId}>\u2116 \u041A\u0430\u0431\u0438\u043D\u0435\u0442\u0430</th><th class="text-left"${_scopeId}>\u0421\u0442\u0430\u0442\u0443\u0441</th></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<tr${_scopeId}><td${_scopeId}>`);
          _push2(ssrRenderComponent(QAvatar, {
            size: "80px",
            onClick: ($event) => $options.showData({ id: item.id, data: item, type: "show" }),
            class: "cursor-pointer"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (item.photo) {
                  _push3(`<img${ssrRenderAttr("src", item.photo)}${_scopeId2}>`);
                } else {
                  _push3(ssrRenderComponent(QIcon, {
                    size: "lg",
                    name: "account_circle"
                  }, null, _parent3, _scopeId2));
                }
              } else {
                return [
                  item.photo ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: item.photo
                  }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                    key: 1,
                    size: "lg",
                    name: "account_circle"
                  }))
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(`</td><td${_scopeId}><span class="cursor-pointer"${_scopeId}>${ssrInterpolate(item.fullname)}</span></td><td${_scopeId}>${ssrInterpolate(item.profession ? item.profession.name : "-")}</td><td${_scopeId}>${ssrInterpolate(item.department ? item.department.name : "-")}</td><td${_scopeId}>`);
          if (item.extension) {
            _push2(ssrRenderComponent(QIcon, { name: "phone" }, null, _parent2, _scopeId));
          } else {
            _push2(`<!---->`);
          }
          _push2(` ${ssrInterpolate(item.extension ? item.extension : "-")}</td><td${_scopeId}>${ssrInterpolate(item.cabinet ? item.cabinet : "-")}</td><td${_scopeId}>${ssrInterpolate(item.status ? item.status.name : "-")}</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              createVNode("th", { class: "text-left" }, "\u0424\u043E\u0442\u043E"),
              createVNode("th", { class: "text-left" }, "\u0424\u0418\u041E"),
              createVNode("th", { class: "text-left" }, "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C"),
              createVNode("th", { class: "text-left" }, "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435"),
              createVNode("th", { class: "text-left" }, "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043D\u043E\u043C\u0435\u0440"),
              createVNode("th", { class: "text-left" }, "\u2116 \u041A\u0430\u0431\u0438\u043D\u0435\u0442\u0430"),
              createVNode("th", { class: "text-left" }, "\u0421\u0442\u0430\u0442\u0443\u0441")
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
              return openBlock(), createBlock("tr", { key: index2 }, [
                createVNode("td", null, [
                  createVNode(QAvatar, {
                    size: "80px",
                    onClick: ($event) => $options.showData({ id: item.id, data: item, type: "show" }),
                    class: "cursor-pointer"
                  }, {
                    default: withCtx(() => [
                      item.photo ? (openBlock(), createBlock("img", {
                        key: 0,
                        src: item.photo
                      }, null, 8, ["src"])) : (openBlock(), createBlock(QIcon, {
                        key: 1,
                        size: "lg",
                        name: "account_circle"
                      }))
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                createVNode("td", null, [
                  createVNode("span", {
                    onClick: ($event) => $options.showData({ id: item.id, data: item, type: "show" }),
                    class: "cursor-pointer"
                  }, toDisplayString(item.fullname), 9, ["onClick"])
                ]),
                createVNode("td", null, toDisplayString(item.profession ? item.profession.name : "-"), 1),
                createVNode("td", null, toDisplayString(item.department ? item.department.name : "-"), 1),
                createVNode("td", null, [
                  item.extension ? (openBlock(), createBlock(QIcon, {
                    key: 0,
                    name: "phone"
                  })) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(item.extension ? item.extension : "-"), 1)
                ]),
                createVNode("td", null, toDisplayString(item.cabinet ? item.cabinet : "-"), 1),
                createVNode("td", null, toDisplayString(item.status ? item.status.name : "-"), 1)
              ]);
            }), 128))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="row justify-center q-mt-md">`);
  _push(ssrRenderComponent(QPagination, {
    min: 1,
    max: $data.totalPage,
    color: "grey-8",
    onClick: ($event) => $options.getList(),
    modelValue: $data.page,
    "onUpdate:modelValue": ($event) => $data.page = $event
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_employee_form, {
          type: $data.type,
          id: $data.employee_id,
          employee: $data.employeeData
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_employee_form, {
            type: $data.type,
            id: $data.employee_id,
            employee: $data.employeeData
          }, null, 8, ["type", "id", "employee"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$i = _sfc_main$i.setup;
_sfc_main$i.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/employee/EmployeeList.vue");
  return _sfc_setup$i ? _sfc_setup$i(props, ctx) : void 0;
};
const EmployeeList = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["ssrRender", _sfc_ssrRender$i]]);
function getApplicationList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/list", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    }).finally(() => {
      emitter.emit("contentLoaded", false);
    });
  });
}
function getApplicationCategory() {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/category/all").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function storeApplication(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/store", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function updateApplication(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/" + id + "/update", params, { headers: { "Content-Type": "multipart/form-data" } }).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function getApplication(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function getApplicationComment(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/" + id + "/comment/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
function storeApplicationComment(id, params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/application/" + id + "/comment/send", params).then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject(e.response.data);
    });
  });
}
const _sfc_main$h = {
  props: ["id"],
  data() {
    return {
      item: {
        comment: ""
      },
      items: []
    };
  },
  methods: {
    getData() {
      getApplicationComment(this.id).then((res) => {
        this.items = res;
      });
    },
    storeData() {
      storeApplicationComment(this.id, this.item).then(() => {
        this.getData();
      });
    }
  },
  created() {
    this.getData();
  }
};
function _sfc_ssrRender$h(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCardSection, _attrs, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="text-subtitle1"${_scopeId}>\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439</span><div class="q-gutter-md"${_scopeId}>`);
        _push2(ssrRenderComponent(QInput, {
          filled: "",
          modelValue: $data.item.comment,
          "onUpdate:modelValue": ($event) => $data.item.comment = $event,
          label: "\u0442\u0435\u043A\u0441\u0442"
        }, {
          append: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QIcon, {
                name: "send",
                onClick: ($event) => $options.storeData(),
                class: "cursor-pointer"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QIcon, {
                  name: "send",
                  onClick: ($event) => $options.storeData(),
                  class: "cursor-pointer"
                }, null, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div><br${_scopeId}><div class="q-gutter-md"${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item) => {
          _push2(ssrRenderComponent(QBanner, {
            class: "bg-indigo-1",
            dense: "",
            rounded: ""
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="text-caption flex justify-between"${_scopeId2}><span${_scopeId2}>${ssrInterpolate(item.employee ? item.employee.lastname + " " + item.employee.firstname : "")}</span> <span${_scopeId2}>${ssrInterpolate(item.created_at)}</span></div><div class="text-body2"${_scopeId2}>${ssrInterpolate(item.comment)}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-caption flex justify-between" }, [
                    createVNode("span", null, toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : ""), 1),
                    createTextVNode(),
                    createVNode("span", null, toDisplayString(item.created_at), 1)
                  ]),
                  createVNode("div", { class: "text-body2" }, toDisplayString(item.comment), 1)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
        });
        _push2(`<!--]--></div>`);
      } else {
        return [
          createVNode("span", { class: "text-subtitle1" }, "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439"),
          createVNode("div", { class: "q-gutter-md" }, [
            createVNode(QInput, {
              filled: "",
              modelValue: $data.item.comment,
              "onUpdate:modelValue": ($event) => $data.item.comment = $event,
              label: "\u0442\u0435\u043A\u0441\u0442"
            }, {
              append: withCtx(() => [
                createVNode(QIcon, {
                  name: "send",
                  onClick: ($event) => $options.storeData(),
                  class: "cursor-pointer"
                }, null, 8, ["onClick"])
              ]),
              _: 1
            }, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          createVNode("br"),
          createVNode("div", { class: "q-gutter-md" }, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
              return openBlock(), createBlock(QBanner, {
                class: "bg-indigo-1",
                dense: "",
                rounded: ""
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "text-caption flex justify-between" }, [
                    createVNode("span", null, toDisplayString(item.employee ? item.employee.lastname + " " + item.employee.firstname : ""), 1),
                    createTextVNode(),
                    createVNode("span", null, toDisplayString(item.created_at), 1)
                  ]),
                  createVNode("div", { class: "text-body2" }, toDisplayString(item.comment), 1)
                ]),
                _: 2
              }, 1024);
            }), 256))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$h = _sfc_main$h.setup;
_sfc_main$h.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/application/ApplicationComment.vue");
  return _sfc_setup$h ? _sfc_setup$h(props, ctx) : void 0;
};
const ApplicationComment = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["ssrRender", _sfc_ssrRender$h]]);
const _sfc_main$g = {
  props: ["id", "type"],
  components: {
    ApplicationComment
  },
  data() {
    return {
      btnLoading: false,
      showBanner: false,
      errors: [],
      departments: [],
      item: {
        department: null,
        text: "",
        files: [],
        status: {}
      }
    };
  },
  methods: {
    updateData(status) {
      updateApplication(this.id, { status }).then((res) => {
        this.getData();
      });
    },
    getData() {
      getApplication(this.id).then((res) => {
        this.item = res;
        this.item.department = res.category;
      });
    },
    storeData() {
      this.showBanner = false;
      this.btnLoading = true;
      this.item.category = this.item.department ? this.item.department.id : null;
      const formData = new FormData();
      for (const i of Object.keys(this.item.files)) {
        formData.append("files[]", this.item.files[i]);
      }
      for (let [key, value] of Object.entries(this.item)) {
        formData.append(key, value);
      }
      storeApplication(formData).then((response) => {
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
        emitter.emit("application_dialog");
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => {
        this.btnLoading = false;
      });
    },
    getCategory() {
      getApplicationCategory().then((response) => {
        console.log(response);
        this.departments = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  created() {
    this.getCategory();
    if (this.type === "update") {
      this.getData();
    }
  }
};
function _sfc_ssrRender$g(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_v_chip = resolveComponent("v-chip");
  const _component_application_comment = resolveComponent("application-comment");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u0417\u0430\u044F\u0432\u043A\u0430</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u0417\u0430\u044F\u0432\u043A\u0430"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($props.type === "create") {
                _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else {
                _push3(`<!---->`);
              }
              if ($props.type === "update") {
                _push3(`<div class="row q-gutter-sm"${_scopeId2}>`);
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                if ($data.item.status.id === 1) {
                  _push3(ssrRenderComponent(QBtn, {
                    label: "\u0412\u0437\u044F\u0442\u044C \u0432 \u0440\u0430\u0431\u043E\u0442\u0443",
                    color: "warning",
                    onClick: ($event) => $options.updateData(2),
                    loading: $data.btnLoading
                  }, null, _parent3, _scopeId2));
                } else {
                  _push3(`<!---->`);
                }
                if ($data.item.status.id === 2) {
                  _push3(ssrRenderComponent(QBtn, {
                    label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0443",
                    color: "success",
                    onClick: ($event) => $options.updateData(3),
                    loading: $data.btnLoading
                  }, null, _parent3, _scopeId2));
                } else {
                  _push3(`<!---->`);
                }
                if ($data.item.status.id === 3) {
                  _push3(ssrRenderComponent(_component_v_chip, {
                    class: "primary",
                    dark: "",
                    color: "white"
                  }, {
                    default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u043E`);
                      } else {
                        return [
                          createTextVNode("\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u043E")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  _push3(`<!---->`);
                }
                _push3(`</div>`);
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $props.type === "create" ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "q-gutter-sm"
                }, [
                  createVNode(QBtn, {
                    label: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
                    color: "primary",
                    onClick: $options.storeData,
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])
                ])) : createCommentVNode("", true),
                $props.type === "update" ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "row q-gutter-sm"
                }, [
                  createVNode(QSpace),
                  $data.item.status.id === 1 ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u0412\u0437\u044F\u0442\u044C \u0432 \u0440\u0430\u0431\u043E\u0442\u0443",
                    color: "warning",
                    onClick: ($event) => $options.updateData(2),
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                  $data.item.status.id === 2 ? (openBlock(), createBlock(QBtn, {
                    key: 1,
                    label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0443",
                    color: "success",
                    onClick: ($event) => $options.updateData(3),
                    loading: $data.btnLoading
                  }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                  $data.item.status.id === 3 ? (openBlock(), createBlock(_component_v_chip, {
                    key: 2,
                    class: "primary",
                    dark: "",
                    color: "white"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u043E")
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "70vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QEditor, {
                modelValue: $data.item.text,
                "onUpdate:modelValue": ($event) => $data.item.text = $event,
                "min-height": "5rem"
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSelect, {
                label: "\u041A\u043E\u043C\u0443",
                modelValue: $data.item.department,
                "onUpdate:modelValue": ($event) => $data.item.department = $event,
                options: $data.departments,
                "option-value": "id",
                "option-label": "name"
              }, null, _parent3, _scopeId2));
              _push3(`</div><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QFile, {
                color: "teal",
                multiple: "",
                filled: "",
                modelValue: $data.item.files,
                "onUpdate:modelValue": ($event) => $data.item.files = $event,
                label: "\u0424\u0430\u0439\u043B"
              }, {
                prepend: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm q-pa-sm"${_scopeId2}><!--[-->`);
              ssrRenderList($data.item.files, (file) => {
                _push3(`<a target="_blank"${ssrRenderAttr("href", file.path)}${_scopeId2}>`);
                _push3(ssrRenderComponent(QBadge, { class: "q-mt-sm" }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QIcon, {
                        name: "description",
                        size: "sm"
                      }, null, _parent4, _scopeId3));
                      _push4(` ${ssrInterpolate(file.name)}`);
                    } else {
                      return [
                        createVNode(QIcon, {
                          name: "description",
                          size: "sm"
                        }),
                        createTextVNode(" " + toDisplayString(file.name), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
                _push3(`</a>`);
              });
              _push3(`<!--]--></div></div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QEditor, {
                      modelValue: $data.item.text,
                      "onUpdate:modelValue": ($event) => $data.item.text = $event,
                      "min-height": "5rem"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QSelect, {
                      label: "\u041A\u043E\u043C\u0443",
                      modelValue: $data.item.department,
                      "onUpdate:modelValue": ($event) => $data.item.department = $event,
                      options: $data.departments,
                      "option-value": "id",
                      "option-label": "name"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode(QFile, {
                      color: "teal",
                      multiple: "",
                      filled: "",
                      modelValue: $data.item.files,
                      "onUpdate:modelValue": ($event) => $data.item.files = $event,
                      label: "\u0424\u0430\u0439\u043B"
                    }, {
                      prepend: withCtx(() => [
                        createVNode(QIcon, { name: "cloud_upload" })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode("div", { class: "q-gutter-sm q-pa-sm" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList($data.item.files, (file) => {
                        return openBlock(), createBlock("a", {
                          target: "_blank",
                          href: file.path
                        }, [
                          createVNode(QBadge, { class: "q-mt-sm" }, {
                            default: withCtx(() => [
                              createVNode(QIcon, {
                                name: "description",
                                size: "sm"
                              }),
                              createTextVNode(" " + toDisplayString(file.name), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ], 8, ["href"]);
                      }), 256))
                    ])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        if ($props.type === "update") {
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_application_comment, { id: $props.id }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(_component_application_comment, { id: $props.id }, null, 8, ["id"])
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u0417\u0430\u044F\u0432\u043A\u0430"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $props.type === "create" ? (openBlock(), createBlock("div", {
                key: 0,
                class: "q-gutter-sm"
              }, [
                createVNode(QBtn, {
                  label: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
                  color: "primary",
                  onClick: $options.storeData,
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])
              ])) : createCommentVNode("", true),
              $props.type === "update" ? (openBlock(), createBlock("div", {
                key: 1,
                class: "row q-gutter-sm"
              }, [
                createVNode(QSpace),
                $data.item.status.id === 1 ? (openBlock(), createBlock(QBtn, {
                  key: 0,
                  label: "\u0412\u0437\u044F\u0442\u044C \u0432 \u0440\u0430\u0431\u043E\u0442\u0443",
                  color: "warning",
                  onClick: ($event) => $options.updateData(2),
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                $data.item.status.id === 2 ? (openBlock(), createBlock(QBtn, {
                  key: 1,
                  label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0443",
                  color: "success",
                  onClick: ($event) => $options.updateData(3),
                  loading: $data.btnLoading
                }, null, 8, ["onClick", "loading"])) : createCommentVNode("", true),
                $data.item.status.id === 3 ? (openBlock(), createBlock(_component_v_chip, {
                  key: 2,
                  class: "primary",
                  dark: "",
                  color: "white"
                }, {
                  default: withCtx(() => [
                    createTextVNode("\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u043E")
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ])) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "70vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QEditor, {
                    modelValue: $data.item.text,
                    "onUpdate:modelValue": ($event) => $data.item.text = $event,
                    "min-height": "5rem"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QSelect, {
                    label: "\u041A\u043E\u043C\u0443",
                    modelValue: $data.item.department,
                    "onUpdate:modelValue": ($event) => $data.item.department = $event,
                    options: $data.departments,
                    "option-value": "id",
                    "option-label": "name"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode(QFile, {
                    color: "teal",
                    multiple: "",
                    filled: "",
                    modelValue: $data.item.files,
                    "onUpdate:modelValue": ($event) => $data.item.files = $event,
                    label: "\u0424\u0430\u0439\u043B"
                  }, {
                    prepend: withCtx(() => [
                      createVNode(QIcon, { name: "cloud_upload" })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("div", { class: "q-gutter-sm q-pa-sm" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.item.files, (file) => {
                      return openBlock(), createBlock("a", {
                        target: "_blank",
                        href: file.path
                      }, [
                        createVNode(QBadge, { class: "q-mt-sm" }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "description",
                              size: "sm"
                            }),
                            createTextVNode(" " + toDisplayString(file.name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ], 8, ["href"]);
                    }), 256))
                  ])
                ])
              ])
            ]),
            _: 1
          }),
          $props.type === "update" ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
            default: withCtx(() => [
              createVNode(_component_application_comment, { id: $props.id }, null, 8, ["id"])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$g = _sfc_main$g.setup;
_sfc_main$g.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/application/ApplicationForm.vue");
  return _sfc_setup$g ? _sfc_setup$g(props, ctx) : void 0;
};
const ApplicationForm = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["ssrRender", _sfc_ssrRender$g]]);
const _sfc_main$f = {
  components: { ApplicationForm },
  data() {
    return {
      items: [],
      dialogType: "create",
      dialogShow: false,
      page: 1,
      totalPage: 1,
      item_id: null,
      params: {},
      user: JSON.parse(localStorage.getItem("user"))
    };
  },
  methods: {
    showDialog(value) {
      this.item_id = value.id;
      this.dialogShow = true;
      this.dialogType = value.type;
    },
    getList() {
      this.items = [];
      this.params.page = this.page;
      getApplicationList(this.params).then((response) => {
        this.items = response.data;
        this.totalPage = response.meta.last_page;
      }).catch((reject) => {
      }).finally(() => {
      });
    },
    setType(item) {
      let status = "";
      if (item.status.id === 2) {
        status = "primary";
      } else if (item.status.id === 3) {
        status = "success";
      } else {
        status = "red";
      }
      return status;
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    this.$emitter.on("application_dialog", () => {
      this.dialogShow = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$f(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_application_form = resolveComponent("application-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $options.showDialog({ type: "create" })
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(QMarkupTable, {
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><th class="text-left"${_scopeId}>-</th><th class="text-left"${_scopeId}>\u0422\u0435\u043A\u0441\u0442</th><th class="text-left"${_scopeId}>\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A</th><th class="text-left"${_scopeId}>\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F</th><th class="text-left"${_scopeId}>\u0414\u0430\u0442\u0430</th><th class="text-left"${_scopeId}>\u0421\u0442\u0430\u0442\u0443\u0441</th></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<tr${_scopeId}><td${_scopeId}>`);
          _push2(ssrRenderComponent(QBtn, {
            round: "",
            size: "sm",
            color: "primary",
            onClick: ($event) => $options.showDialog({ id: item.id, type: "update" })
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QIcon, { name: "edit" }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QIcon, { name: "edit" })
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(`</td><td${_scopeId}>${ssrInterpolate(item.text)}</td><td${_scopeId}>${ssrInterpolate(item.employee ? item.employee.fullname : "")}</td><td${_scopeId}>${ssrInterpolate(item.category.name)}</td><td${_scopeId}>${ssrInterpolate(_ctx.$moment(item.date).format("YYYY-MM-DD HH:mm"))}</td><td${_scopeId}>`);
          _push2(ssrRenderComponent(QChip, {
            "text-color": "white",
            color: $options.setType(item)
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`${ssrInterpolate(item.status.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.status.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(`</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              createVNode("th", { class: "text-left" }, "-"),
              createVNode("th", { class: "text-left" }, "\u0422\u0435\u043A\u0441\u0442"),
              createVNode("th", { class: "text-left" }, "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A"),
              createVNode("th", { class: "text-left" }, "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F"),
              createVNode("th", { class: "text-left" }, "\u0414\u0430\u0442\u0430"),
              createVNode("th", { class: "text-left" }, "\u0421\u0442\u0430\u0442\u0443\u0441")
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
              return openBlock(), createBlock("tr", { key: index2 }, [
                createVNode("td", null, [
                  createVNode(QBtn, {
                    round: "",
                    size: "sm",
                    color: "primary",
                    onClick: ($event) => $options.showDialog({ id: item.id, type: "update" })
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, { name: "edit" })
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                createVNode("td", null, toDisplayString(item.text), 1),
                createVNode("td", null, toDisplayString(item.employee ? item.employee.fullname : ""), 1),
                createVNode("td", null, toDisplayString(item.category.name), 1),
                createVNode("td", null, toDisplayString(_ctx.$moment(item.date).format("YYYY-MM-DD HH:mm")), 1),
                createVNode("td", null, [
                  createVNode(QChip, {
                    "text-color": "white",
                    color: $options.setType(item)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(item.status.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["color"])
                ])
              ]);
            }), 128))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="row justify-center q-mt-md">`);
  _push(ssrRenderComponent(QPagination, {
    min: 1,
    max: $data.totalPage,
    color: "grey-8",
    onClick: ($event) => $options.getList(),
    modelValue: $data.page,
    "onUpdate:modelValue": ($event) => $data.page = $event
  }, null, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShow,
    "onUpdate:modelValue": ($event) => $data.dialogShow = $event,
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_application_form, {
          id: $data.item_id,
          type: $data.dialogType
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_application_form, {
            id: $data.item_id,
            type: $data.dialogType
          }, null, 8, ["id", "type"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$f = _sfc_main$f.setup;
_sfc_main$f.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/application/ApplicationList.vue");
  return _sfc_setup$f ? _sfc_setup$f(props, ctx) : void 0;
};
const ApplicationList = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["ssrRender", _sfc_ssrRender$f]]);
function getQuoteList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/quote/list", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
const QuoteList_vue_vue_type_style_index_0_scoped_9e4ec4e0_lang = "";
const _sfc_main$e = {
  data() {
    return {
      items: [],
      totalPage: 1,
      page: 1,
      params: {}
    };
  },
  methods: {
    getList() {
      this.items = [];
      this.params.page = this.page;
      getQuoteList(this.params).then((response) => {
        this.items = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  mounted() {
    this.getList();
  }
};
function _sfc_ssrRender$e(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<!--[--><div class="list-actions text-right" data-v-9e4ec4e0><div class="q-pa-md q-gutter-sm" data-v-9e4ec4e0>`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add"
  }, null, _parent));
  _push(`</div></div><div class="q-pa-md row items-start q-gutter-md" data-v-9e4ec4e0><!--[-->`);
  ssrRenderList($data.items, (item) => {
    _push(ssrRenderComponent(QCard, {
      bordered: "",
      flat: "",
      class: "q-pa-sm fullwidth-card"
    }, {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm"
                }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QChip, {
                    label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                  }, null, 8, ["label"]),
                  createVNode(QSpace),
                  createVNode(QBtn, {
                    round: "",
                    color: "primary",
                    icon: "edit",
                    size: "sm"
                  })
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<span class="text-subtitle1" data-v-9e4ec4e0${_scopeId2}>${ssrInterpolate(item.text)}</span>`);
              } else {
                return [
                  createVNode("span", { class: "text-subtitle1" }, toDisplayString(item.text), 1)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
        } else {
          return [
            createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
              default: withCtx(() => [
                createVNode(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, 8, ["label"]),
                createVNode(QSpace),
                createVNode(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm"
                })
              ]),
              _: 2
            }, 1024),
            createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
              default: withCtx(() => [
                createVNode("span", { class: "text-subtitle1" }, toDisplayString(item.text), 1)
              ]),
              _: 2
            }, 1024)
          ];
        }
      }),
      _: 2
    }, _parent));
  });
  _push(`<!--]--></div><!--]-->`);
}
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/quote/QuoteList.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const QuoteList = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["ssrRender", _sfc_ssrRender$e], ["__scopeId", "data-v-9e4ec4e0"]]);
function getPollingList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/polling/list", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function storePolling(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/polling/store", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function updatePolling(params, id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/polling/" + id + "/update", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getPollingData(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/polling/" + id + "/get").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getPollingCount(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/polling/" + id + "/count").then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
const _sfc_main$d = {
  components: { TextEditor },
  props: ["type", "polling_id"],
  data() {
    return {
      removeDialog: false,
      showBanner: false,
      errors: [],
      variants: [],
      item: {
        title: "",
        description: ""
      }
    };
  },
  methods: {
    removeType(i) {
      this.variants.splice(i, 1);
    },
    addType() {
      this.variants.push({
        type: ""
      });
    },
    removeData() {
    },
    storeData() {
      storePolling(this.item).then((response) => {
        emitter.emit("polling_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      });
    },
    getData() {
      getPollingData(this.polling_id).then((res) => {
        this.item = res;
        this.variants = JSON.parse(res.types);
      });
    }
  },
  mounted() {
    if (this.type === "update") {
      this.getData();
    }
  }
};
function _sfc_ssrRender$d(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_text_editor = resolveComponent("text-editor");
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "60vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                modelValue: $data.item.title,
                "onUpdate:modelValue": ($event) => $data.item.title = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_text_editor, {
                "edit-text": $data.item.description,
                modelValue: $data.item.description,
                "onUpdate:modelValue": ($event) => $data.item.description = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                      modelValue: $data.item.title,
                      "onUpdate:modelValue": ($event) => $data.item.title = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_text_editor, {
                      "edit-text": $data.item.description,
                      modelValue: $data.item.description,
                      "onUpdate:modelValue": ($event) => $data.item.description = $event
                    }, null, 8, ["edit-text", "modelValue", "onUpdate:modelValue"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}><!--[-->`);
              ssrRenderList($data.variants, (el, index2) => {
                _push3(ssrRenderComponent(QInput, {
                  filled: "",
                  key: index2,
                  label: index2 + 1,
                  modelValue: el.type,
                  "onUpdate:modelValue": ($event) => el.type = $event,
                  class: "q-mb-sm"
                }, {
                  append: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(ssrRenderComponent(QBtn, {
                        onClick: ($event) => $options.removeType(index2),
                        color: "red",
                        size: "xs",
                        rounded: ""
                      }, {
                        default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                          if (_push5) {
                            _push5(ssrRenderComponent(QIcon, {
                              name: "remove",
                              size: "xs"
                            }, null, _parent5, _scopeId4));
                          } else {
                            return [
                              createVNode(QIcon, {
                                name: "remove",
                                size: "xs"
                              })
                            ];
                          }
                        }),
                        _: 2
                      }, _parent4, _scopeId3));
                    } else {
                      return [
                        createVNode(QBtn, {
                          onClick: ($event) => $options.removeType(index2),
                          color: "red",
                          size: "xs",
                          rounded: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "remove",
                              size: "xs"
                            })
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              });
              _push3(`<!--]-->`);
              _push3(ssrRenderComponent(QBtn, {
                color: "primary",
                onClick: $options.addType
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(` \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C `);
                    _push4(ssrRenderComponent(QIcon, { name: "add" }, null, _parent4, _scopeId3));
                  } else {
                    return [
                      createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                      createVNode(QIcon, { name: "add" })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.variants, (el, index2) => {
                      return openBlock(), createBlock(QInput, {
                        filled: "",
                        key: index2,
                        label: index2 + 1,
                        modelValue: el.type,
                        "onUpdate:modelValue": ($event) => el.type = $event,
                        class: "q-mb-sm"
                      }, {
                        append: withCtx(() => [
                          createVNode(QBtn, {
                            onClick: ($event) => $options.removeType(index2),
                            color: "red",
                            size: "xs",
                            rounded: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(QIcon, {
                                name: "remove",
                                size: "xs"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 2
                      }, 1032, ["label", "modelValue", "onUpdate:modelValue"]);
                    }), 128)),
                    createVNode(QBtn, {
                      color: "primary",
                      onClick: $options.addType
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                        createVNode(QIcon, { name: "add" })
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(e)}</span>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-right flex"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              if ($props.type === "create") {
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  onClick: $options.storeData,
                  color: "primary"
                }, null, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "text-right flex" }, [
                  createVNode(QSpace),
                  createVNode("div", { class: "q-gutter-sm" }, [
                    $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                      key: 0,
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      onClick: $options.storeData,
                      color: "primary"
                    }, null, 8, ["onClick"])) : createCommentVNode("", true)
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "60vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    label: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435",
                    modelValue: $data.item.title,
                    "onUpdate:modelValue": ($event) => $data.item.title = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_text_editor, {
                    "edit-text": $data.item.description,
                    modelValue: $data.item.description,
                    "onUpdate:modelValue": ($event) => $data.item.description = $event
                  }, null, 8, ["edit-text", "modelValue", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.variants, (el, index2) => {
                    return openBlock(), createBlock(QInput, {
                      filled: "",
                      key: index2,
                      label: index2 + 1,
                      modelValue: el.type,
                      "onUpdate:modelValue": ($event) => el.type = $event,
                      class: "q-mb-sm"
                    }, {
                      append: withCtx(() => [
                        createVNode(QBtn, {
                          onClick: ($event) => $options.removeType(index2),
                          color: "red",
                          size: "xs",
                          rounded: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "remove",
                              size: "xs"
                            })
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 2
                    }, 1032, ["label", "modelValue", "onUpdate:modelValue"]);
                  }), 128)),
                  createVNode(QBtn, {
                    color: "primary",
                    onClick: $options.addType
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C "),
                      createVNode(QIcon, { name: "add" })
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "text-right flex" }, [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    onClick: $options.storeData,
                    color: "primary"
                  }, null, 8, ["onClick"])) : createCommentVNode("", true)
                ])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/polling/PollingForm.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const PollingForm = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["ssrRender", _sfc_ssrRender$d]]);
const _sfc_main$c = {
  props: ["polling_id"],
  data() {
    return {
      resultShow: false,
      checkType: null,
      item: {},
      result: []
    };
  },
  methods: {
    getData() {
      getPollingData(this.polling_id).then((res) => {
        this.item = res;
        console.log(res);
        if (res.selected === true) {
          this.resultShow = true;
        }
      });
    },
    getCount() {
      getPollingCount(this.polling_id).then((res) => {
        this.result = res;
      });
    },
    storeData() {
      updatePolling(this.item, this.polling_id).then((res) => {
        this.resultShow = true;
      });
    }
  },
  created() {
    this.getData();
    this.getCount();
  }
};
function _sfc_ssrRender$c(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QCard, mergeProps({ style: { "width": "1200px", "max-width": "80vw" } }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "60vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="my-4"${_scopeId2}><span class="text-subtitle1"${_scopeId2}><b${_scopeId2}>${ssrInterpolate($data.item.title)}</b></span><br${_scopeId2}><span class="text-body2"${_scopeId2}><span${_scopeId2}>${$data.item.description}</span></span></div>`);
              _push3(ssrRenderComponent(QSeparator, { class: "q-my-md" }, null, _parent3, _scopeId2));
              _push3(`<div class="row"${_scopeId2}>`);
              if ($data.item.theme === "default" && !$data.item.selected) {
                _push3(`<div class="col"${_scopeId2}><!--[-->`);
                ssrRenderList(JSON.parse($data.item.types), (text, i) => {
                  _push3(`<div${_scopeId2}>`);
                  _push3(ssrRenderComponent(QRadio, {
                    val: text.type,
                    modelValue: $data.checkType,
                    "onUpdate:modelValue": ($event) => $data.checkType = $event
                  }, {
                    default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(QChip, {
                          "text-color": "white",
                          color: "primary"
                        }, {
                          default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(text.type)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(text.type), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(QChip, {
                            "text-color": "white",
                            color: "primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(text.type), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                });
                _push3(`<!--]--></div>`);
              } else {
                _push3(`<!---->`);
              }
              if ($data.resultShow) {
                _push3(`<div class="result col"${_scopeId2}><!--[-->`);
                ssrRenderList($data.result, (text, i) => {
                  _push3(`<div class="item"${_scopeId2}>`);
                  _push3(ssrRenderComponent(QChip, null, {
                    default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(text.type)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(text.type), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(QBadge, null, {
                    default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(text.count.toFixed(2))} % `);
                      } else {
                        return [
                          createTextVNode(toDisplayString(text.count.toFixed(2)) + " % ", 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                });
                _push3(`<!--]--></div>`);
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div>`);
            } else {
              return [
                createVNode("div", { class: "my-4" }, [
                  createVNode("span", { class: "text-subtitle1" }, [
                    createVNode("b", null, toDisplayString($data.item.title), 1)
                  ]),
                  createVNode("br"),
                  createVNode("span", { class: "text-body2" }, [
                    createVNode("span", {
                      innerHTML: $data.item.description
                    }, null, 8, ["innerHTML"])
                  ])
                ]),
                createVNode(QSeparator, { class: "q-my-md" }),
                createVNode("div", { class: "row" }, [
                  $data.item.theme === "default" && !$data.item.selected ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "col"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(JSON.parse($data.item.types), (text, i) => {
                      return openBlock(), createBlock("div", { key: i }, [
                        createVNode(QRadio, {
                          val: text.type,
                          modelValue: $data.checkType,
                          "onUpdate:modelValue": ($event) => $data.checkType = $event
                        }, {
                          default: withCtx(() => [
                            createVNode(QChip, {
                              "text-color": "white",
                              color: "primary"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(text.type), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1032, ["val", "modelValue", "onUpdate:modelValue"])
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  $data.resultShow ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "result col"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.result, (text, i) => {
                      return openBlock(), createBlock("div", {
                        class: "item",
                        key: i
                      }, [
                        createVNode(QChip, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(text.type), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(QBadge, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(text.count.toFixed(2)) + " % ", 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QList, {
                bordered: "",
                class: "rounded-borders q-mb-md"
              }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(QExpansionItem, {
                      "expand-separator": "",
                      icon: "check_box",
                      label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0432\u0448\u0438\u0435",
                      caption: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
                    }, {
                      default: withCtx((_5, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(QCard, null, {
                            default: withCtx((_6, _push6, _parent6, _scopeId5) => {
                              if (_push6) {
                                _push6(ssrRenderComponent(QCardSection, null, {
                                  default: withCtx((_7, _push7, _parent7, _scopeId6) => {
                                    if (_push7) {
                                      _push7(`<!--[-->`);
                                      ssrRenderList($data.item.choices, (el, index2) => {
                                        _push7(`<div${_scopeId6}>`);
                                        if (el.employee) {
                                          _push7(`<span${_scopeId6}>${ssrInterpolate(index2 + 1)}) ${ssrInterpolate(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "")} <b${_scopeId6}>${ssrInterpolate(el.selected ? el.selected : "")} ${ssrInterpolate(el.data ? "- " + el.data : "")}</b></span>`);
                                        } else {
                                          _push7(`<!---->`);
                                        }
                                        _push7(`</div>`);
                                      });
                                      _push7(`<!--]-->`);
                                    } else {
                                      return [
                                        (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                          return openBlock(), createBlock("div", { key: index2 }, [
                                            el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                              createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                              createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                            ])) : createCommentVNode("", true)
                                          ]);
                                        }), 128))
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent6, _scopeId5));
                              } else {
                                return [
                                  createVNode(QCardSection, null, {
                                    default: withCtx(() => [
                                      (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                        return openBlock(), createBlock("div", { key: index2 }, [
                                          el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                            createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                            createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                          ])) : createCommentVNode("", true)
                                        ]);
                                      }), 128))
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent5, _scopeId4));
                        } else {
                          return [
                            createVNode(QCard, null, {
                              default: withCtx(() => [
                                createVNode(QCardSection, null, {
                                  default: withCtx(() => [
                                    (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                      return openBlock(), createBlock("div", { key: index2 }, [
                                        el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                          createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                          createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                        ])) : createCommentVNode("", true)
                                      ]);
                                    }), 128))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode(QExpansionItem, {
                        "expand-separator": "",
                        icon: "check_box",
                        label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0432\u0448\u0438\u0435",
                        caption: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
                      }, {
                        default: withCtx(() => [
                          createVNode(QCard, null, {
                            default: withCtx(() => [
                              createVNode(QCardSection, null, {
                                default: withCtx(() => [
                                  (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                    return openBlock(), createBlock("div", { key: index2 }, [
                                      el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                        createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                        createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                      ])) : createCommentVNode("", true)
                                    ]);
                                  }), 128))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`<div class="text-right flex"${_scopeId2}>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              if ($data.checkType && !$data.item.selected) {
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C",
                  color: "primary"
                }, null, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div></div>`);
            } else {
              return [
                createVNode(QList, {
                  bordered: "",
                  class: "rounded-borders q-mb-md"
                }, {
                  default: withCtx(() => [
                    createVNode(QExpansionItem, {
                      "expand-separator": "",
                      icon: "check_box",
                      label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0432\u0448\u0438\u0435",
                      caption: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
                    }, {
                      default: withCtx(() => [
                        createVNode(QCard, null, {
                          default: withCtx(() => [
                            createVNode(QCardSection, null, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                  return openBlock(), createBlock("div", { key: index2 }, [
                                    el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                      createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                      createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                    ])) : createCommentVNode("", true)
                                  ]);
                                }), 128))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode("div", { class: "text-right flex" }, [
                  createVNode(QSpace),
                  createVNode("div", { class: "q-gutter-sm" }, [
                    $data.checkType && !$data.item.selected ? (openBlock(), createBlock(QBtn, {
                      key: 0,
                      label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C",
                      color: "primary"
                    })) : createCommentVNode("", true)
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u041E\u043F\u0440\u043E\u0441\u044B/\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "60vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "my-4" }, [
                createVNode("span", { class: "text-subtitle1" }, [
                  createVNode("b", null, toDisplayString($data.item.title), 1)
                ]),
                createVNode("br"),
                createVNode("span", { class: "text-body2" }, [
                  createVNode("span", {
                    innerHTML: $data.item.description
                  }, null, 8, ["innerHTML"])
                ])
              ]),
              createVNode(QSeparator, { class: "q-my-md" }),
              createVNode("div", { class: "row" }, [
                $data.item.theme === "default" && !$data.item.selected ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "col"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(JSON.parse($data.item.types), (text, i) => {
                    return openBlock(), createBlock("div", { key: i }, [
                      createVNode(QRadio, {
                        val: text.type,
                        modelValue: $data.checkType,
                        "onUpdate:modelValue": ($event) => $data.checkType = $event
                      }, {
                        default: withCtx(() => [
                          createVNode(QChip, {
                            "text-color": "white",
                            color: "primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(text.type), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["val", "modelValue", "onUpdate:modelValue"])
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true),
                $data.resultShow ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "result col"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.result, (text, i) => {
                    return openBlock(), createBlock("div", {
                      class: "item",
                      key: i
                    }, [
                      createVNode(QChip, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(text.type), 1)
                        ]),
                        _: 2
                      }, 1024),
                      createVNode(QBadge, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(text.count.toFixed(2)) + " % ", 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode(QList, {
                bordered: "",
                class: "rounded-borders q-mb-md"
              }, {
                default: withCtx(() => [
                  createVNode(QExpansionItem, {
                    "expand-separator": "",
                    icon: "check_box",
                    label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0432\u0448\u0438\u0435",
                    caption: "\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0438"
                  }, {
                    default: withCtx(() => [
                      createVNode(QCard, null, {
                        default: withCtx(() => [
                          createVNode(QCardSection, null, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList($data.item.choices, (el, index2) => {
                                return openBlock(), createBlock("div", { key: index2 }, [
                                  el.employee ? (openBlock(), createBlock("span", { key: 0 }, [
                                    createTextVNode(toDisplayString(index2 + 1) + ") " + toDisplayString(el.employee ? el.employee.lastname + " " + el.employee.firstname + ": " : "") + " ", 1),
                                    createVNode("b", null, toDisplayString(el.selected ? el.selected : "") + " " + toDisplayString(el.data ? "- " + el.data : ""), 1)
                                  ])) : createCommentVNode("", true)
                                ]);
                              }), 128))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode("div", { class: "text-right flex" }, [
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  $data.checkType && !$data.item.selected ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u041F\u0440\u043E\u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C",
                    color: "primary"
                  })) : createCommentVNode("", true)
                ])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/polling/PollingDetail.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const PollingDetail = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["ssrRender", _sfc_ssrRender$c]]);
const _sfc_main$b = {
  components: { PollingDetail, PollingForm },
  data() {
    return {
      items: [],
      dialog: false,
      dialogDetail: false,
      type: null,
      polling_id: null
    };
  },
  methods: {
    showData(value) {
      this.dialog = true;
      this.polling_id = value.id;
      this.type = value.type;
    },
    showDetail(id) {
      console.log(id);
      this.dialogDetail = true;
      this.polling_id = id;
    },
    getList() {
      getPollingList(this.params).then((response) => {
        this.items = response.data;
      });
    }
  },
  created() {
    this.$emitter.on("polling_dialog", () => {
      this.dialog = false;
      this.getList();
    });
    this.getList();
  }
};
function _sfc_ssrRender$b(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_PollingForm = resolveComponent("PollingForm");
  const _component_PollingDetail = resolveComponent("PollingDetail");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $options.showData({ type: "create" })
  }, null, _parent));
  _push(`</div></div><div class="q-pa-md row items-start q-gutter-md"><!--[-->`);
  ssrRenderList($data.items, (item) => {
    _push(ssrRenderComponent(QCard, {
      bordered: "",
      flat: "",
      class: "fullwidth-card"
    }, {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<span class="text-h6 cursor-pointer"${_scopeId2}><b${_scopeId2}>${ssrInterpolate(item.title)}</b></span>`);
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm",
                  onClick: ($event) => $options.showData({ type: "update", id: item.id })
                }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode("span", {
                    class: "text-h6 cursor-pointer",
                    onClick: ($event) => $options.showDetail(item.id)
                  }, [
                    createVNode("b", null, toDisplayString(item.title), 1)
                  ], 8, ["onClick"]),
                  createVNode(QSpace),
                  createVNode(QChip, {
                    label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                  }, null, 8, ["label"]),
                  createVNode(QBtn, {
                    round: "",
                    color: "primary",
                    icon: "edit",
                    size: "sm",
                    onClick: ($event) => $options.showData({ type: "update", id: item.id })
                  }, null, 8, ["onClick"])
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          if (item.description) {
            _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
              default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(item.description)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.description), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            _push2(`<!---->`);
          }
        } else {
          return [
            createVNode(QCardSection, { class: "row items-center" }, {
              default: withCtx(() => [
                createVNode("span", {
                  class: "text-h6 cursor-pointer",
                  onClick: ($event) => $options.showDetail(item.id)
                }, [
                  createVNode("b", null, toDisplayString(item.title), 1)
                ], 8, ["onClick"]),
                createVNode(QSpace),
                createVNode(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, 8, ["label"]),
                createVNode(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm",
                  onClick: ($event) => $options.showData({ type: "update", id: item.id })
                }, null, 8, ["onClick"])
              ]),
              _: 2
            }, 1024),
            item.description ? (openBlock(), createBlock(QCardSection, {
              key: 0,
              class: "row items-center"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(item.description), 1)
              ]),
              _: 2
            }, 1024)) : createCommentVNode("", true)
          ];
        }
      }),
      _: 2
    }, _parent));
  });
  _push(`<!--]--></div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_PollingForm, {
          type: $data.type,
          polling_id: $data.polling_id
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_PollingForm, {
            type: $data.type,
            polling_id: $data.polling_id
          }, null, 8, ["type", "polling_id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogDetail,
    "onUpdate:modelValue": ($event) => $data.dialogDetail = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate",
    persistent: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_PollingDetail, { polling_id: $data.polling_id }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_PollingDetail, { polling_id: $data.polling_id }, null, 8, ["polling_id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/polling/PollingList.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const PollingList = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["ssrRender", _sfc_ssrRender$b]]);
const _sfc_main$a = {
  setup() {
    const item = ref("");
    return { item };
  },
  data() {
    return {
      categories: []
    };
  },
  methods: {
    getCategory() {
      getFeedCategory().then((response) => {
        this.categories = response;
      });
    }
  },
  created() {
    this.getCategory();
  }
};
function _sfc_ssrRender$a(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QSelect, mergeProps({
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    options: $data.categories,
    "option-value": "id",
    "option-label": "name",
    label: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F"
  }, _attrs), null, _parent));
}
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/SelectFeedCategory.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const SelectFeedCategory = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["ssrRender", _sfc_ssrRender$a]]);
const _sfc_main$9 = {
  setup() {
    const item = ref("");
    return { item };
  }
};
function _sfc_ssrRender$9(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QFile, mergeProps({
    color: "teal",
    filled: "",
    modelValue: $setup.item,
    "onUpdate:modelValue": ($event) => $setup.item = $event,
    label: "\u0411\u0430\u043D\u043D\u0435\u0440"
  }, _attrs), {
    prepend: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QIcon, { name: "image" }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(QIcon, { name: "image" })
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/form_components/UploadImage.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const UploadImage = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["ssrRender", _sfc_ssrRender$9]]);
const _sfc_main$8 = {
  props: ["id", "type"],
  components: {
    UploadImage,
    SelectFeedCategory,
    SelectEmployee,
    TextEditor,
    UploadFiles
  },
  data() {
    return {
      selected_employee: {},
      loaded: false,
      showBanner: false,
      errors: [],
      removeDialog: false,
      item: {
        image: null,
        publish: true,
        chat: false,
        imageFull: false,
        category: {
          id: 6,
          name: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438"
        },
        files: [],
        text: "",
        title: "",
        date: ""
      }
    };
  },
  methods: {
    removeData() {
    },
    saveData() {
      console.log(this.params);
      saveFeedDetail(this.id, this.item).then((response) => {
        this.item = response;
        emitter.emit("feed_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => {
      });
    },
    storeData() {
      this.showBanner = false;
      let params = this.item;
      params.category_id = params.category ? params.category.id : null;
      storeFeed(params).then((response) => {
        this.item = response;
        emitter.emit("feed_dialog");
        Notify.create({
          message: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
          color: "success"
        });
      }).catch((reject) => {
        this.errors = reject;
        this.showBanner = true;
      }).finally(() => {
      });
    },
    getData() {
      getFeedDetail(this.id).then((response) => {
        this.item = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  mounted() {
    if (this.type === "update") {
      this.getData();
    }
  }
};
function _sfc_ssrRender$8(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_select_feed_category = resolveComponent("select-feed-category");
  const _component_text_editor = resolveComponent("text-editor");
  const _component_UploadImage = resolveComponent("UploadImage");
  const _component_UploadFiles = resolveComponent("UploadFiles");
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCard, { style: { "width": "1200px", "max-width": "80vw" } }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-h6"${_scopeId2}>\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F</div>`);
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QBtn, mergeProps({
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent3, _scopeId2));
            } else {
              return [
                createVNode("div", { class: "text-h6" }, "\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F"),
                createVNode(QSpace),
                withDirectives(createVNode(QBtn, {
                  icon: "close",
                  flat: "",
                  round: "",
                  dense: ""
                }, null, 512), [
                  [ClosePopup]
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, {
          style: { "max-height": "60vh" },
          class: "scroll"
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_select_feed_category, {
                modelValue: $data.item.category,
                "onUpdate:modelValue": ($event) => $data.item.category = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(QInput, {
                filled: "",
                label: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
                modelValue: $data.item.title,
                "onUpdate:modelValue": ($event) => $data.item.title = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-pb-md"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_text_editor, {
                "edit-text": $data.item.text,
                modelValue: $data.item.text,
                "onUpdate:modelValue": ($event) => $data.item.text = $event
              }, null, _parent3, _scopeId2));
              _push3(`</div></div><div class="row q-gutter-md q-pb-md"${_scopeId2}><div class="col"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_UploadImage, {
                modelValue: $data.item.image,
                "onUpdate:modelValue": ($event) => $data.item.image = $event
              }, null, _parent3, _scopeId2));
              if ($data.item.image) {
                _push3(`<div${_scopeId2}>`);
                _push3(ssrRenderComponent(QImg, {
                  src: $data.item.image,
                  width: "200px",
                  class: "q-my-sm"
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, {
                  color: "red",
                  round: "",
                  size: "sm",
                  icon: "delete",
                  class: "q-ml-sm"
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div></div><div class="col"${_scopeId2}><div class="col"${_scopeId2}>`);
              _push3(ssrRenderComponent(_component_UploadFiles, {
                modelValue: $data.item.files,
                "onUpdate:modelValue": ($event) => $data.item.files = $event
              }, null, _parent3, _scopeId2));
              _push3(`<!--[-->`);
              ssrRenderList($data.item.files, (file) => {
                _push3(ssrRenderComponent(QBadge, { class: "q-mt-sm" }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`${ssrInterpolate(file.name)} `);
                      _push4(ssrRenderComponent(QBtn, {
                        color: "red",
                        round: "",
                        size: "sm",
                        icon: "delete",
                        class: "q-ml-sm"
                      }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        createTextVNode(toDisplayString(file.name) + " ", 1),
                        createVNode(QBtn, {
                          color: "red",
                          round: "",
                          size: "sm",
                          icon: "delete",
                          class: "q-ml-sm"
                        })
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              });
              _push3(`<!--]--></div></div></div>`);
            } else {
              return [
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_select_feed_category, {
                      modelValue: $data.item.category,
                      "onUpdate:modelValue": ($event) => $data.item.category = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(QInput, {
                      filled: "",
                      label: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
                      modelValue: $data.item.title,
                      "onUpdate:modelValue": ($event) => $data.item.title = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_text_editor, {
                      "edit-text": $data.item.text,
                      modelValue: $data.item.text,
                      "onUpdate:modelValue": ($event) => $data.item.text = $event
                    }, null, 8, ["edit-text", "modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode("div", { class: "col" }, [
                      createVNode(_component_UploadImage, {
                        modelValue: $data.item.image,
                        "onUpdate:modelValue": ($event) => $data.item.image = $event
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      $data.item.image ? (openBlock(), createBlock("div", { key: 0 }, [
                        createVNode(QImg, {
                          src: $data.item.image,
                          width: "200px",
                          class: "q-my-sm"
                        }, null, 8, ["src"]),
                        createVNode(QBtn, {
                          color: "red",
                          round: "",
                          size: "sm",
                          icon: "delete",
                          class: "q-ml-sm"
                        })
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  createVNode("div", { class: "col" }, [
                    createVNode("div", { class: "col" }, [
                      createVNode(_component_UploadFiles, {
                        modelValue: $data.item.files,
                        "onUpdate:modelValue": ($event) => $data.item.files = $event
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      (openBlock(true), createBlock(Fragment, null, renderList($data.item.files, (file) => {
                        return openBlock(), createBlock(QBadge, { class: "q-mt-sm" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(file.name) + " ", 1),
                            createVNode(QBtn, {
                              color: "red",
                              round: "",
                              size: "sm",
                              icon: "delete",
                              class: "q-ml-sm"
                            })
                          ]),
                          _: 2
                        }, 1024);
                      }), 256))
                    ])
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($data.showBanner) {
                _push3(ssrRenderComponent(QBanner, {
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<!--[-->`);
                      ssrRenderList($data.errors, (error) => {
                        _push4(`<div${_scopeId3}><!--[-->`);
                        ssrRenderList(error, (e) => {
                          _push4(`<div${_scopeId3}>${ssrInterpolate(e[0])}</div>`);
                        });
                        _push4(`<!--]--></div>`);
                      });
                      _push4(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                          return openBlock(), createBlock("div", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                              return openBlock(), createBlock("div", null, toDisplayString(e[0]), 1);
                            }), 256))
                          ]);
                        }), 256))
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
            } else {
              return [
                $data.showBanner ? (openBlock(), createBlock(QBanner, {
                  key: 0,
                  "inline-actions": "",
                  class: "text-white bg-red",
                  id: "main_banner"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                      return openBlock(), createBlock("div", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                          return openBlock(), createBlock("div", null, toDisplayString(e[0]), 1);
                        }), 256))
                      ]);
                    }), 256))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(ssrRenderComponent(QCardSection, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<div class="text-right flex"${_scopeId2}>`);
              _push3(ssrRenderComponent(QToggle, {
                modelValue: $data.item.publish,
                "onUpdate:modelValue": ($event) => $data.item.publish = $event,
                label: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QToggle, {
                modelValue: $data.item.chat,
                "onUpdate:modelValue": ($event) => $data.item.chat = $event,
                label: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0447\u0430\u0442"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QToggle, {
                modelValue: $data.item.imageFull,
                "onUpdate:modelValue": ($event) => $data.item.imageFull = $event,
                label: "\u0411\u0430\u043D\u043D\u0435\u0440 \u043D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443"
              }, null, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
              _push3(`<div class="q-gutter-sm"${_scopeId2}>`);
              if ($props.type === "create") {
                _push3(ssrRenderComponent(QBtn, {
                  label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                  onClick: $options.storeData,
                  color: "primary"
                }, null, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "text-right flex" }, [
                  createVNode(QToggle, {
                    modelValue: $data.item.publish,
                    "onUpdate:modelValue": ($event) => $data.item.publish = $event,
                    label: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QToggle, {
                    modelValue: $data.item.chat,
                    "onUpdate:modelValue": ($event) => $data.item.chat = $event,
                    label: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0447\u0430\u0442"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QToggle, {
                    modelValue: $data.item.imageFull,
                    "onUpdate:modelValue": ($event) => $data.item.imageFull = $event,
                    label: "\u0411\u0430\u043D\u043D\u0435\u0440 \u043D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(QSpace),
                  createVNode("div", { class: "q-gutter-sm" }, [
                    $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                      key: 0,
                      label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                      onClick: $options.storeData,
                      color: "primary"
                    }, null, 8, ["onClick"])) : createCommentVNode("", true)
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
            default: withCtx(() => [
              createVNode("div", { class: "text-h6" }, "\u041D\u043E\u0432\u043E\u0441\u0442\u0438/\u0421\u043E\u0431\u044B\u0442\u0438\u044F"),
              createVNode(QSpace),
              withDirectives(createVNode(QBtn, {
                icon: "close",
                flat: "",
                round: "",
                dense: ""
              }, null, 512), [
                [ClosePopup]
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, {
            style: { "max-height": "60vh" },
            class: "scroll"
          }, {
            default: withCtx(() => [
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_select_feed_category, {
                    modelValue: $data.item.category,
                    "onUpdate:modelValue": ($event) => $data.item.category = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(QInput, {
                    filled: "",
                    label: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
                    modelValue: $data.item.title,
                    "onUpdate:modelValue": ($event) => $data.item.title = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode(_component_text_editor, {
                    "edit-text": $data.item.text,
                    modelValue: $data.item.text,
                    "onUpdate:modelValue": ($event) => $data.item.text = $event
                  }, null, 8, ["edit-text", "modelValue", "onUpdate:modelValue"])
                ])
              ]),
              createVNode("div", { class: "row q-gutter-md q-pb-md" }, [
                createVNode("div", { class: "col" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_UploadImage, {
                      modelValue: $data.item.image,
                      "onUpdate:modelValue": ($event) => $data.item.image = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    $data.item.image ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode(QImg, {
                        src: $data.item.image,
                        width: "200px",
                        class: "q-my-sm"
                      }, null, 8, ["src"]),
                      createVNode(QBtn, {
                        color: "red",
                        round: "",
                        size: "sm",
                        icon: "delete",
                        class: "q-ml-sm"
                      })
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("div", { class: "col" }, [
                  createVNode("div", { class: "col" }, [
                    createVNode(_component_UploadFiles, {
                      modelValue: $data.item.files,
                      "onUpdate:modelValue": ($event) => $data.item.files = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    (openBlock(true), createBlock(Fragment, null, renderList($data.item.files, (file) => {
                      return openBlock(), createBlock(QBadge, { class: "q-mt-sm" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(file.name) + " ", 1),
                          createVNode(QBtn, {
                            color: "red",
                            round: "",
                            size: "sm",
                            icon: "delete",
                            class: "q-ml-sm"
                          })
                        ]),
                        _: 2
                      }, 1024);
                    }), 256))
                  ])
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              $data.showBanner ? (openBlock(), createBlock(QBanner, {
                key: 0,
                "inline-actions": "",
                class: "text-white bg-red",
                id: "main_banner"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("div", null, toDisplayString(e[0]), 1);
                      }), 256))
                    ]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createVNode(QCardSection, null, {
            default: withCtx(() => [
              createVNode("div", { class: "text-right flex" }, [
                createVNode(QToggle, {
                  modelValue: $data.item.publish,
                  "onUpdate:modelValue": ($event) => $data.item.publish = $event,
                  label: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QToggle, {
                  modelValue: $data.item.chat,
                  "onUpdate:modelValue": ($event) => $data.item.chat = $event,
                  label: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0447\u0430\u0442"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QToggle, {
                  modelValue: $data.item.imageFull,
                  "onUpdate:modelValue": ($event) => $data.item.imageFull = $event,
                  label: "\u0411\u0430\u043D\u043D\u0435\u0440 \u043D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(QSpace),
                createVNode("div", { class: "q-gutter-sm" }, [
                  $props.type === "create" ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                    onClick: $options.storeData,
                    color: "primary"
                  }, null, 8, ["onClick"])) : createCommentVNode("", true)
                ])
              ])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.removeDialog,
    "onUpdate:modelValue": ($event) => $data.removeDialog = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, null, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div${_scopeId3}>\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?</div>`);
                    _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QBtn, mergeProps({
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                      createVNode(QSpace),
                      withDirectives(createVNode(QBtn, {
                        icon: "close",
                        flat: "",
                        round: "",
                        dense: ""
                      }, null, 512), [
                        [ClosePopup]
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(QCardSection, null, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    if ($props.type === "update") {
                      _push4(ssrRenderComponent(QBtn, {
                        label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                        onClick: $options.removeData,
                        color: "red"
                      }, null, _parent4, _scopeId3));
                    } else {
                      _push4(`<!---->`);
                    }
                  } else {
                    return [
                      $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                        key: 0,
                        label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                        onClick: $options.removeData,
                        color: "red"
                      }, null, 8, ["onClick"])) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                    createVNode(QSpace),
                    withDirectives(createVNode(QBtn, {
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                      key: 0,
                      label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                      onClick: $options.removeData,
                      color: "red"
                    }, null, 8, ["onClick"])) : createCommentVNode("", true)
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, null, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx(() => [
                  createVNode("div", null, "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(QCardSection, null, {
                default: withCtx(() => [
                  $props.type === "update" ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    onClick: $options.removeData,
                    color: "red"
                  }, null, 8, ["onClick"])) : createCommentVNode("", true)
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/feed/FeedForm.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const FeedForm = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["ssrRender", _sfc_ssrRender$8]]);
const FeedList_vue_vue_type_style_index_0_lang = "";
const _sfc_main$7 = {
  components: {
    FeedForm
  },
  data() {
    return {
      dialog: false,
      items: [],
      page: 1,
      totalPage: 1,
      params: {}
    };
  },
  methods: {
    showData(value) {
      this.news_id = value.id;
      this.type = value.type;
      this.dialog = true;
    },
    getList() {
      this.params.totalPage = this.totalPage;
      this.params.page = this.page;
      getFeedList(this.params).then((response) => {
        this.items = response.data;
        this.totalPage = response.meta.last_page;
      });
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    this.$emitter.on("feed_dialog", () => {
      this.dialog = false;
      this.getList();
    });
  }
};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  const _component_feed_form = resolveComponent("feed-form");
  _push(`<!--[--><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $options.showData({ type: "create" })
  }, null, _parent));
  _push(`</div></div><div class="q-pa-md row items-start q-gutter-md"><!--[-->`);
  ssrRenderList($data.items, (item) => {
    _push(ssrRenderComponent(QCard, {
      bordered: "",
      class: "q-mb-lg fullwidth-card"
    }, {
      default: withCtx((_2, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(ssrRenderComponent(QCardSection, { class: "row items-center" }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_router_link, {
                  to: "/feed/" + item.id + "/edit"
                }, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<span class="text-h6"${_scopeId3}><b${_scopeId3}>${ssrInterpolate(item.category.name)}</b></span>`);
                    } else {
                      return [
                        createVNode("span", { class: "text-h6" }, [
                          createVNode("b", null, toDisplayString(item.category.name), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QSpace, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm",
                  onClick: ($event) => $options.showData({ type: "update", id: item.id })
                }, null, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(_component_router_link, {
                    to: "/feed/" + item.id + "/edit"
                  }, {
                    default: withCtx(() => [
                      createVNode("span", { class: "text-h6" }, [
                        createVNode("b", null, toDisplayString(item.category.name), 1)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["to"]),
                  createVNode(QSpace),
                  createVNode(QChip, {
                    label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                  }, null, 8, ["label"]),
                  createVNode(QBtn, {
                    round: "",
                    color: "primary",
                    icon: "edit",
                    size: "sm",
                    onClick: ($event) => $options.showData({ type: "update", id: item.id })
                  }, null, 8, ["onClick"])
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(ssrRenderComponent(QSeparator, { class: "q-my-sm" }, null, _parent2, _scopeId));
          _push2(ssrRenderComponent(QCardSection, null, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="text"${_scopeId2}>${item.text}</div>`);
              } else {
                return [
                  createVNode("div", {
                    class: "text",
                    innerHTML: item.text
                  }, null, 8, ["innerHTML"])
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
        } else {
          return [
            createVNode(QCardSection, { class: "row items-center" }, {
              default: withCtx(() => [
                createVNode(_component_router_link, {
                  to: "/feed/" + item.id + "/edit"
                }, {
                  default: withCtx(() => [
                    createVNode("span", { class: "text-h6" }, [
                      createVNode("b", null, toDisplayString(item.category.name), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["to"]),
                createVNode(QSpace),
                createVNode(QChip, {
                  label: _ctx.$moment(item.created_at).format("YYYY-MM-DD")
                }, null, 8, ["label"]),
                createVNode(QBtn, {
                  round: "",
                  color: "primary",
                  icon: "edit",
                  size: "sm",
                  onClick: ($event) => $options.showData({ type: "update", id: item.id })
                }, null, 8, ["onClick"])
              ]),
              _: 2
            }, 1024),
            createVNode(QSeparator, { class: "q-my-sm" }),
            createVNode(QCardSection, null, {
              default: withCtx(() => [
                createVNode("div", {
                  class: "text",
                  innerHTML: item.text
                }, null, 8, ["innerHTML"])
              ]),
              _: 2
            }, 1024)
          ];
        }
      }),
      _: 2
    }, _parent));
  });
  _push(`<!--]--><div class="row justify-center q-mt-md">`);
  _push(ssrRenderComponent(QPagination, {
    min: 1,
    max: $data.totalPage,
    color: "grey-8",
    onClick: ($event) => $options.getList(),
    modelValue: $data.page,
    "onUpdate:modelValue": ($event) => $data.page = $event
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialog,
    "onUpdate:modelValue": ($event) => $data.dialog = $event,
    "transition-show": "rotate",
    "transition-hide": "rotate"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(_component_feed_form, {
          type: _ctx.type,
          id: _ctx.news_id
        }, null, _parent2, _scopeId));
      } else {
        return [
          createVNode(_component_feed_form, {
            type: _ctx.type,
            id: _ctx.news_id
          }, null, 8, ["type", "id"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/feed/FeedList.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const FeedList = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["ssrRender", _sfc_ssrRender$7]]);
function getRoleList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/role/list", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
const _sfc_main$6 = {
  data() {
    return {
      columns: ["\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435", "\u041A\u043E\u0434", "\u0421\u0442\u0430\u0442\u0443\u0441"],
      items: []
    };
  },
  methods: {
    getItems() {
      getRoleList().then((response) => {
        this.items = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  mounted() {
    this.getItems();
  }
};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(ssrRenderComponent(QMarkupTable, mergeProps({
    flat: "",
    bordered: "",
    "wrap-cells": true
  }, _attrs), {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<thead${_scopeId}><tr${_scopeId}><!--[-->`);
        ssrRenderList($data.columns, (column) => {
          _push2(`<th class="text-left"${_scopeId}><span class="text-subtitle2"${_scopeId}>${ssrInterpolate(column)}</span></th>`);
        });
        _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
        ssrRenderList($data.items, (item) => {
          _push2(`<tr${_scopeId}><td class="text-left"${_scopeId}>${ssrInterpolate(item.description)}</td><td class="text-left"${_scopeId}>${ssrInterpolate(item.name)}</td><td class="text-left"${_scopeId}>`);
          _push2(ssrRenderComponent(QChip, {
            "text-color": "white",
            color: item.status === 1 ? "success" : "red"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`${ssrInterpolate(item.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439" : "\u041D\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439" : "\u041D\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439"), 1)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
          _push2(`</td></tr>`);
        });
        _push2(`<!--]--></tbody>`);
      } else {
        return [
          createVNode("thead", null, [
            createVNode("tr", null, [
              (openBlock(true), createBlock(Fragment, null, renderList($data.columns, (column) => {
                return openBlock(), createBlock("th", { class: "text-left" }, [
                  createVNode("span", { class: "text-subtitle2" }, toDisplayString(column), 1)
                ]);
              }), 256))
            ])
          ]),
          createVNode("tbody", null, [
            (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item) => {
              return openBlock(), createBlock("tr", null, [
                createVNode("td", { class: "text-left" }, toDisplayString(item.description), 1),
                createVNode("td", { class: "text-left" }, toDisplayString(item.name), 1),
                createVNode("td", { class: "text-left" }, [
                  createVNode(QChip, {
                    "text-color": "white",
                    color: item.status === 1 ? "success" : "red"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(item.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439" : "\u041D\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439"), 1)
                    ]),
                    _: 2
                  }, 1032, ["color"])
                ])
              ]);
            }), 256))
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/role/RoleList.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const RoleList = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["ssrRender", _sfc_ssrRender$6]]);
function getGalleryList(params) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/gallery/catalog", params).then((response) => {
      resolve(response.data);
      emitter.emit("contentLoaded", false);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
      emitter.emit("contentLoaded", false);
    });
  });
}
function getGalleryData(id) {
  return new Promise((resolve, reject) => {
    Api.post(apiUrl + "/gallery/" + id + "/get").then((response) => {
      resolve(response.data);
    }).catch((e) => {
      reject("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435");
    });
  });
}
const _sfc_main$5 = {
  props: ["type"],
  data() {
    return {
      showBanner: false,
      btnLoading: false,
      showInput: false,
      item: {},
      catalogs: [],
      errors: []
    };
  },
  methods: {
    addCatalog() {
    },
    storeData() {
    },
    updateData() {
    }
  }
};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<!--[-->`);
  _push(ssrRenderComponent(QCardSection, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($data.showBanner) {
          _push2(ssrRenderComponent(QBanner, {
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<!--[-->`);
                ssrRenderList($data.errors, (error) => {
                  _push3(`<div${_scopeId2}><!--[-->`);
                  ssrRenderList(error, (e) => {
                    _push3(`<span${_scopeId2}>${ssrInterpolate(e)}</span>`);
                  });
                  _push3(`<!--]--></div>`);
                });
                _push3(`<!--]-->`);
              } else {
                return [
                  (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                    return openBlock(), createBlock("div", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                        return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                      }), 256))
                    ]);
                  }), 256))
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          $data.showBanner ? (openBlock(), createBlock(QBanner, {
            key: 0,
            "inline-actions": "",
            class: "text-white bg-red",
            id: "main_banner"
          }, {
            default: withCtx(() => [
              (openBlock(true), createBlock(Fragment, null, renderList($data.errors, (error) => {
                return openBlock(), createBlock("div", null, [
                  (openBlock(true), createBlock(Fragment, null, renderList(error, (e) => {
                    return openBlock(), createBlock("span", null, toDisplayString(e), 1);
                  }), 256))
                ]);
              }), 256))
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QCardSection, null, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        if ($props.type === "create") {
          _push2(`<div class="q-gutter-sm"${_scopeId}>`);
          _push2(ssrRenderComponent(QBtn, {
            label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
            color: "primary",
            onClick: $options.storeData,
            loading: $data.btnLoading
          }, null, _parent2, _scopeId));
          _push2(`</div>`);
        } else {
          _push2(`<!---->`);
        }
        if ($props.type === "update") {
          _push2(`<div class="row q-gutter-sm"${_scopeId}>`);
          _push2(ssrRenderComponent(QBtn, {
            label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
            color: "primary",
            onClick: ($event) => $options.updateData(),
            loading: $data.btnLoading
          }, null, _parent2, _scopeId));
          _push2(`</div>`);
        } else {
          _push2(`<!---->`);
        }
      } else {
        return [
          $props.type === "create" ? (openBlock(), createBlock("div", {
            key: 0,
            class: "q-gutter-sm"
          }, [
            createVNode(QBtn, {
              label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
              color: "primary",
              onClick: $options.storeData,
              loading: $data.btnLoading
            }, null, 8, ["onClick", "loading"])
          ])) : createCommentVNode("", true),
          $props.type === "update" ? (openBlock(), createBlock("div", {
            key: 1,
            class: "row q-gutter-sm"
          }, [
            createVNode(QBtn, {
              label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
              color: "primary",
              onClick: ($event) => $options.updateData(),
              loading: $data.btnLoading
            }, null, 8, ["onClick", "loading"])
          ])) : createCommentVNode("", true)
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QCardSection, {
    style: { "max-height": "70vh" },
    class: "scroll"
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="row q-pb-md"${_scopeId}><div class="col"${_scopeId}>`);
        _push2(ssrRenderComponent(QSelect, {
          filled: "",
          modelValue: $data.item.catalog,
          "onUpdate:modelValue": ($event) => $data.item.catalog = $event,
          options: $data.catalogs,
          "option-value": "id",
          "option-label": (item) => item.name,
          label: "\u0420\u0430\u0437\u0434\u0435\u043B"
        }, null, _parent2, _scopeId));
        _push2(`</div>`);
        _push2(ssrRenderComponent(QBtn, {
          icon: !$data.showInput ? "add" : "remove",
          color: "primary",
          onClick: ($event) => $data.showInput = !$data.showInput
        }, null, _parent2, _scopeId));
        _push2(`</div>`);
        if ($data.showInput) {
          _push2(`<div class="row q-pb-md"${_scopeId}><div class="col"${_scopeId}>`);
          _push2(ssrRenderComponent(QInput, {
            filled: "",
            modelValue: $data.item.text,
            "onUpdate:modelValue": ($event) => $data.item.text = $event,
            label: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B *"
          }, null, _parent2, _scopeId));
          _push2(`</div>`);
          _push2(ssrRenderComponent(QBtn, {
            icon: "add",
            color: "primary",
            onClick: $options.addCatalog
          }, null, _parent2, _scopeId));
          _push2(`</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<div class="row q-pb-md"${_scopeId}><div class="col"${_scopeId}>`);
        _push2(ssrRenderComponent(QFile, {
          color: "teal",
          multiple: "",
          filled: "",
          modelValue: $data.item.files,
          "onUpdate:modelValue": ($event) => $data.item.files = $event,
          label: "\u0424\u0430\u0439\u043B\u044B"
        }, {
          prepend: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QIcon, { name: "cloud_upload" }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QIcon, { name: "cloud_upload" })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div></div>`);
      } else {
        return [
          createVNode("div", { class: "row q-pb-md" }, [
            createVNode("div", { class: "col" }, [
              createVNode(QSelect, {
                filled: "",
                modelValue: $data.item.catalog,
                "onUpdate:modelValue": ($event) => $data.item.catalog = $event,
                options: $data.catalogs,
                "option-value": "id",
                "option-label": (item) => item.name,
                label: "\u0420\u0430\u0437\u0434\u0435\u043B"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "option-label"])
            ]),
            createVNode(QBtn, {
              icon: !$data.showInput ? "add" : "remove",
              color: "primary",
              onClick: ($event) => $data.showInput = !$data.showInput
            }, null, 8, ["icon", "onClick"])
          ]),
          $data.showInput ? (openBlock(), createBlock("div", {
            key: 0,
            class: "row q-pb-md"
          }, [
            createVNode("div", { class: "col" }, [
              createVNode(QInput, {
                filled: "",
                modelValue: $data.item.text,
                "onUpdate:modelValue": ($event) => $data.item.text = $event,
                label: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B *"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            createVNode(QBtn, {
              icon: "add",
              color: "primary",
              onClick: $options.addCatalog
            }, null, 8, ["onClick"])
          ])) : createCommentVNode("", true),
          createVNode("div", { class: "row q-pb-md" }, [
            createVNode("div", { class: "col" }, [
              createVNode(QFile, {
                color: "teal",
                multiple: "",
                filled: "",
                modelValue: $data.item.files,
                "onUpdate:modelValue": ($event) => $data.item.files = $event,
                label: "\u0424\u0430\u0439\u043B\u044B"
              }, {
                prepend: withCtx(() => [
                  createVNode(QIcon, { name: "cloud_upload" })
                ]),
                _: 1
              }, 8, ["modelValue", "onUpdate:modelValue"])
            ])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/gallery/GalleryForm.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const GalleryForm = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["ssrRender", _sfc_ssrRender$5]]);
const _sfc_main$4 = {
  components: { GalleryForm },
  data() {
    return {
      items: [],
      dialogShow: false,
      dialogType: "create"
    };
  },
  methods: {
    getList() {
      getGalleryList(this.params).then((response) => {
        this.items = response;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  created() {
    this.getList();
  }
};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_gallery_form = resolveComponent("gallery-form");
  _push(`<!--[--><div><div class="list-actions text-right"><div class="q-pa-md q-gutter-sm">`);
  _push(ssrRenderComponent(QBtn, {
    round: "",
    color: "primary",
    icon: "add",
    onClick: ($event) => $data.dialogShow = true
  }, null, _parent));
  _push(`</div></div>`);
  _push(ssrRenderComponent(QList, {
    bordered: "",
    separator: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(ssrRenderComponent(QItem, mergeProps({
            clickable: "",
            key: index2,
            to: "/gallery/" + item.id + "/show"
          }, ssrGetDirectiveProps(_ctx, Ripple)), {
            default: withCtx((_3, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(QItemSection, null, {
                  default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`<div class="item flex items-center justify-between"${_scopeId3}><span${_scopeId3}>`);
                      _push4(ssrRenderComponent(QIcon, {
                        name: "folder",
                        size: "60px",
                        color: "warning"
                      }, null, _parent4, _scopeId3));
                      _push4(`${ssrInterpolate(item.name)}</span>`);
                      _push4(ssrRenderComponent(QBadge, {
                        rounded: "",
                        color: "black",
                        label: "3"
                      }, null, _parent4, _scopeId3));
                      _push4(`</div>`);
                    } else {
                      return [
                        createVNode("div", { class: "item flex items-center justify-between" }, [
                          createVNode("span", null, [
                            createVNode(QIcon, {
                              name: "folder",
                              size: "60px",
                              color: "warning"
                            }),
                            createTextVNode(toDisplayString(item.name), 1)
                          ]),
                          createVNode(QBadge, {
                            rounded: "",
                            color: "black",
                            label: "3"
                          })
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              } else {
                return [
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createVNode("div", { class: "item flex items-center justify-between" }, [
                        createVNode("span", null, [
                          createVNode(QIcon, {
                            name: "folder",
                            size: "60px",
                            color: "warning"
                          }),
                          createTextVNode(toDisplayString(item.name), 1)
                        ]),
                        createVNode(QBadge, {
                          rounded: "",
                          color: "black",
                          label: "3"
                        })
                      ])
                    ]),
                    _: 2
                  }, 1024)
                ];
              }
            }),
            _: 2
          }, _parent2, _scopeId));
        });
        _push2(`<!--]-->`);
      } else {
        return [
          (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
            return withDirectives((openBlock(), createBlock(QItem, {
              clickable: "",
              key: index2,
              to: "/gallery/" + item.id + "/show"
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, null, {
                  default: withCtx(() => [
                    createVNode("div", { class: "item flex items-center justify-between" }, [
                      createVNode("span", null, [
                        createVNode(QIcon, {
                          name: "folder",
                          size: "60px",
                          color: "warning"
                        }),
                        createTextVNode(toDisplayString(item.name), 1)
                      ]),
                      createVNode(QBadge, {
                        rounded: "",
                        color: "black",
                        label: "3"
                      })
                    ])
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 2
            }, 1032, ["to"])), [
              [Ripple]
            ]);
          }), 128))
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div>`);
  _push(ssrRenderComponent(QDialog, {
    modelValue: $data.dialogShow,
    "onUpdate:modelValue": ($event) => $data.dialogShow = $event
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCard, { style: { "width": "1200px", "max-width": "80vw" } }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx((_4, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<div class="text-h6"${_scopeId3}>\u0417\u0430\u044F\u0432\u043A\u0430</div>`);
                    _push4(ssrRenderComponent(QSpace, null, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(QBtn, mergeProps({
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, ssrGetDirectiveProps(_ctx, ClosePopup)), null, _parent4, _scopeId3));
                  } else {
                    return [
                      createVNode("div", { class: "text-h6" }, "\u0417\u0430\u044F\u0432\u043A\u0430"),
                      createVNode(QSpace),
                      withDirectives(createVNode(QBtn, {
                        icon: "close",
                        flat: "",
                        round: "",
                        dense: ""
                      }, null, 512), [
                        [ClosePopup]
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(ssrRenderComponent(_component_gallery_form, { type: $data.dialogType }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "text-h6" }, "\u0417\u0430\u044F\u0432\u043A\u0430"),
                    createVNode(QSpace),
                    withDirectives(createVNode(QBtn, {
                      icon: "close",
                      flat: "",
                      round: "",
                      dense: ""
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_gallery_form, { type: $data.dialogType }, null, 8, ["type"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCard, { style: { "width": "1200px", "max-width": "80vw" } }, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "row items-center q-pb-none" }, {
                default: withCtx(() => [
                  createVNode("div", { class: "text-h6" }, "\u0417\u0430\u044F\u0432\u043A\u0430"),
                  createVNode(QSpace),
                  withDirectives(createVNode(QBtn, {
                    icon: "close",
                    flat: "",
                    round: "",
                    dense: ""
                  }, null, 512), [
                    [ClosePopup]
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_gallery_form, { type: $data.dialogType }, null, 8, ["type"])
            ]),
            _: 1
          })
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/gallery/GalleryList.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const GalleryList = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender$4]]);
const _sfc_main$3 = {
  props: ["id"],
  data() {
    return {
      slide: 1,
      slide1: 1,
      fullscreen: false,
      items: []
    };
  },
  methods: {
    isImage(url) {
      return /\.(JPEG|PNG|JPG|jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
    },
    getData() {
      getGalleryData(this.id).then((response) => {
        this.items = response.gallery;
      }).catch((reject) => {
      }).finally(() => {
      });
    }
  },
  created() {
    this.getData();
  }
};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "q-pa-md" }, _attrs))}>`);
  _push(ssrRenderComponent(QCarousel, {
    swipeable: "",
    animated: "",
    modelValue: $data.slide,
    "onUpdate:modelValue": ($event) => $data.slide = $event,
    thumbnails: "",
    infinite: "",
    arrows: "",
    "transition-prev": "slide-down",
    "transition-next": "slide-up",
    vertical: "",
    fullscreen: $data.fullscreen
  }, {
    control: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(ssrRenderComponent(QCarouselControl, {
          position: "bottom-right",
          offset: [18, 18]
        }, {
          default: withCtx((_3, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(ssrRenderComponent(QBtn, {
                push: "",
                round: "",
                dense: "",
                color: "white",
                "text-color": "primary",
                icon: $data.fullscreen ? "fullscreen_exit" : "fullscreen",
                onClick: ($event) => $data.fullscreen = !$data.fullscreen
              }, null, _parent3, _scopeId2));
            } else {
              return [
                createVNode(QBtn, {
                  push: "",
                  round: "",
                  dense: "",
                  color: "white",
                  "text-color": "primary",
                  icon: $data.fullscreen ? "fullscreen_exit" : "fullscreen",
                  onClick: ($event) => $data.fullscreen = !$data.fullscreen
                }, null, 8, ["icon", "onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          createVNode(QCarouselControl, {
            position: "bottom-right",
            offset: [18, 18]
          }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                push: "",
                round: "",
                dense: "",
                color: "white",
                "text-color": "primary",
                icon: $data.fullscreen ? "fullscreen_exit" : "fullscreen",
                onClick: ($event) => $data.fullscreen = !$data.fullscreen
              }, null, 8, ["icon", "onClick"])
            ]),
            _: 1
          })
        ];
      }
    }),
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<!--[-->`);
          if ($options.isImage(item.file)) {
            _push2(ssrRenderComponent(QCarouselSlide, {
              name: index2 + 1,
              "img-src": item.file
            }, null, _parent2, _scopeId));
          } else {
            _push2(`<!---->`);
          }
          _push2(`<!--]-->`);
        });
        _push2(`<!--]-->`);
      } else {
        return [
          (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
            return openBlock(), createBlock(Fragment, { key: index2 }, [
              $options.isImage(item.file) ? (openBlock(), createBlock(QCarouselSlide, {
                key: 0,
                name: index2 + 1,
                "img-src": item.file
              }, null, 8, ["name", "img-src"])) : createCommentVNode("", true)
            ], 64);
          }), 128))
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(QCarousel, {
    animated: "",
    modelValue: $data.slide1,
    "onUpdate:modelValue": ($event) => $data.slide1 = $event,
    infinite: ""
  }, {
    default: withCtx((_2, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<!--[-->`);
        ssrRenderList($data.items, (item, index2) => {
          _push2(`<!--[-->`);
          if (!$options.isImage(item.file)) {
            _push2(ssrRenderComponent(QCarouselSlide, { name: 1 }, {
              default: withCtx((_3, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(QVideo, {
                    class: "absolute-full",
                    src: item.file
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(QVideo, {
                      class: "absolute-full",
                      src: item.file
                    }, null, 8, ["src"])
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            _push2(`<!---->`);
          }
          _push2(`<!--]-->`);
        });
        _push2(`<!--]-->`);
      } else {
        return [
          (openBlock(true), createBlock(Fragment, null, renderList($data.items, (item, index2) => {
            return openBlock(), createBlock(Fragment, { key: index2 }, [
              !$options.isImage(item.file) ? (openBlock(), createBlock(QCarouselSlide, {
                key: 0,
                name: 1
              }, {
                default: withCtx(() => [
                  createVNode(QVideo, {
                    class: "absolute-full",
                    src: item.file
                  }, null, 8, ["src"])
                ]),
                _: 2
              }, 1024)) : createCommentVNode("", true)
            ], 64);
          }), 128))
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div>`);
}
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/gallery/GalleryDetail.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const GalleryDetail = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["ssrRender", _sfc_ssrRender$3]]);
const EventCalendar_vue_vue_type_style_index_0_scoped_b410f3db_lang = "";
const _sfc_main$2 = {
  props: ["currentUser"],
  components: {
    FullCalendar
  },
  data() {
    return {
      status: "\u041E\u0442\u043F\u0443\u0441\u043A",
      dialog: 0,
      dateEvent: [],
      dateEvent2: [],
      editAccess: true,
      type: "",
      date: [],
      initCalendar: true,
      plugins: [dayGridPlugin, interactionPlugin],
      calendarOptions: {
        plugins: [dayGridPlugin, interactionPlugin],
        displayEventTime: true,
        initialView: "dayGridMonth",
        dateClick: this.handleDateClick,
        locale: ruLocale,
        selectable: true,
        editable: true,
        eventClick: this.handleEventClick,
        events: this.handleEventList,
        eventDisplay: "block",
        eventTimeFormat: {
          hour: "2-digit",
          minute: "2-digit",
          meridiem: false
        }
      }
    };
  },
  methods: {
    handleDateClick: function(arg) {
      this.date = arg.dateStr;
    },
    handleEventClick(arg) {
      let params = {
        date: this.$moment(arg.event.startStr).format("YYYY-MM-DD"),
        title: arg.event.title
      };
      Api.post(apiUrl + "/event/employee/all", params).then((response) => {
        this.dialog = 1;
        this.dateEvent = response.data;
        this.dateEvent.datetime = this.$moment(arg.event.startStr).format("YYYY-MM-DD");
      });
    },
    handleEventList: function(fetchInfo, successCallback, failureCallback) {
      let self = this;
      Api.post(apiUrl + "/event/all", { id: JSON.parse(localStorage.getItem("employee")).id }).then((response) => {
        let events = [];
        if (response.data.length > 0) {
          response.data.forEach(function(evt) {
            events.push({
              title: evt.title,
              date: self.$moment(evt.date).format("YYYY-MM-DD HH:mm")
            });
          });
          successCallback(events);
        }
      });
    }
  },
  mounted() {
  }
};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_FullCalendar = resolveComponent("FullCalendar");
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-b410f3db><div class="list-actions text-right" data-v-b410f3db><div class="q-pa-md q-gutter-sm" data-v-b410f3db>`);
  _push(ssrRenderComponent(QBtn, {
    color: "primary",
    size: "md",
    round: "",
    icon: "edit"
  }, null, _parent));
  _push(`</div></div>`);
  if ($data.initCalendar) {
    _push(ssrRenderComponent(_component_FullCalendar, {
      ref: "calendar",
      options: $data.calendarOptions,
      class: "main-calendar"
    }, null, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(`</div>`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/calendar/EventCalendar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const EventCalendar = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender$2], ["__scopeId", "data-v-b410f3db"]]);
const _sfc_main$1 = {
  name: "ProjectList"
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/project/ProjectList.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const Project = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]);
const _sfc_main = {
  name: "AgendaList"
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/views/agenda/AgendaList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Agenda = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
const routes = [
  {
    path: "/login",
    component: LoginPage,
    name: "login"
  },
  {
    path: "/",
    component: MainTemplate,
    name: "main",
    redirect: "/login",
    meta: {
      requiresLogin: true
    },
    children: [
      {
        path: "/home",
        name: "home",
        component: Home,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/knowledge",
        name: "docs_regulation",
        component: KnowledgeList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/docs/trust",
        name: "docs_trust",
        component: TrustList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/docs/contract",
        name: "docs_contract",
        component: ContractList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/docs/template",
        name: "docs_template",
        component: TemplateList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/docs/learning",
        name: "docs_learning",
        component: LearningList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/docs/learning/:id/show",
        component: LearningDetail,
        name: "docs_learning_show",
        meta: {
          requiresLogin: true
        },
        props: true
      },
      {
        path: "/employees",
        name: "employee",
        component: EmployeeList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/application",
        name: "application",
        component: ApplicationList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/quote",
        name: "quote",
        component: QuoteList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/polling",
        name: "polling",
        component: PollingList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/feed",
        name: "feed",
        component: FeedList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/gallery",
        name: "gallery",
        component: GalleryList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/gallery/:id/show",
        name: "gallery_detail",
        component: GalleryDetail,
        meta: {
          requiresLogin: true
        },
        props: true
      },
      {
        path: "/role",
        name: "role",
        component: RoleList,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/structure",
        name: "structure",
        component: Structure,
        meta: {
          requiresLogin: true
        }
      },
      {
        path: "/profile",
        component: Profile,
        name: "profile",
        meta: {
          requiresLogin: true,
          type: "read",
          section: "profile"
        }
      },
      {
        path: "/calendar",
        component: EventCalendar,
        name: "calendar",
        meta: {
          requiresLogin: true,
          type: "read",
          section: "calendar"
        }
      },
      {
        path: "/project",
        component: Project,
        name: "project",
        meta: {
          requiresLogin: true,
          type: "read",
          section: "project"
        }
      },
      {
        path: "/agenda",
        component: Agenda,
        name: "agenda",
        meta: {
          requiresLogin: true,
          type: "read",
          section: "agenda"
        }
      }
    ]
  }
];
const router = createRouter({
  history: createWebHistory(),
  routes
});
window.emitter = emitter$1;
store.dispatch("auth/attempt", localStorage.getItem("token"));
moment.locale("ru");
const i18n = createI18n({
  locale: "ru",
  messages: {
    ru
  }
});
middleware(router);
const vSocket = new VueSocketIO({
  debug: false,
  connection: SocketIO("http://127.0.0.1:3000")
});
const myApp = createApp(App);
myApp.config.globalProperties.$moment = moment;
myApp.config.globalProperties.$emitter = emitter$1;
myApp.use(store);
myApp.use(Quasar, {
  lang: langRu,
  plugins: {
    Notify
  },
  config: {
    notify: {}
  }
});
myApp.use(router);
myApp.use(i18n);
myApp.use(vSocket);
myApp.mount("#app");
