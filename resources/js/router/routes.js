import {createWebHistory, createRouter} from "vue-router";
import Home from '@/views/home/Home.vue'
import KnowledgeList from "@/views/knowledge/KnowledgeList.vue";
import Structure from "@/views/structure/Index.vue";
import LoginPage from "@/views/auth/LoginPage.vue";
import MainTemplate from '@/layouts/MainTemplate.vue';
import Profile from "@/views/profile/ProfileMain.vue";
import TrustIndex from "@/views/trust/TrustIndex.vue";
import TrustList from "@/views/trust/TrustList.vue";
import TrustAdditionalList from "@/views/trust/TrustAdditionalList.vue";

import ContractList from "@/views/contract/ContractList.vue";
import ContractIndex from "@/views/contract/ContractIndex.vue";

import TemplateList from "@/views/sample/SampleList.vue";
import LearningList from "@/views/learning/LearningList.vue";
import LearningDetail from "@/views/learning/LearningDetail.vue";
import EmployeeList from "@/views/employee/EmployeeList.vue";
import ApplicationList from "@/views/application/ApplicationList.vue";
import QuoteList from "@/views/quote/QuoteList.vue";
import PollingList from "@/views/polling/PollingList.vue";
import PollingDetail from "@/views/polling/PollingDetail.vue";

import FeedList from "@/views/feed/FeedList.vue";
import GalleryList from "@/views/gallery/GalleryList.vue";
import GalleryDetail from "@/views/gallery/GalleryDetail.vue";
import EventCalendar from "@/views/calendar/EventCalendar.vue";
import Project from "@/views/project/ProjectList.vue";
import ProjectDetail from "@/views/project/ProjectDetail.vue";
import Agenda from "@/views/agenda/AgendaList.vue";
import AgendaProtocol from "@/views/agenda/AgendaProtocolList.vue";
import Mail from "@/layouts/mail/Index.vue";
import RoleList from "@/views/role/RoleList.vue";
import RoleCreate from "@/views/role/RoleCreate.vue";
import RoleDetail from "@/views/role/RoleDetail.vue";
import ListUser from "@/views/user/ListUser.vue";
import DetailUser from "@/views/user/DetailUser.vue";
import NotaryItems from "@/views/notary/NotaryItems.vue";
import FullCycleItems from "@/views/full-cycle/FullCycleItems.vue";

const routes = [

    {
        path: '/login',
        component: LoginPage,
        name: 'login',
    },

    {
        path: '/',
        component: MainTemplate,
        name: 'main',
        redirect: '/home',
        meta: {
            requiresLogin: true,
        },
        children: [

            {
                path: '/notary',
                name: 'notary_list',
                component: NotaryItems,
                meta: {
                    requiresLogin: true,
                },
                props: true
            },

            {
                path: '/user',
                name: 'user_list',
                component: ListUser,
                meta: {
                    requiresLogin: true,
                },
                props: true
            },
            {
                path: '/user/:id/detail',
                name: 'user_detail',
                component: DetailUser,
                meta: {
                    requiresLogin: true,
                },
                props: true
            },

            {
                path: '/home',
                name: 'home',
                component: Home,
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/knowledge',
                name: 'docs_regulation',
                component: KnowledgeList,
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/docs/trust',
                name: 'docs_trust',
                component: TrustIndex,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/trust/:id',
                name: 'docs_trust_list',
                component: TrustList,
                props: true,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/trust/catalog/:catalog_id/',
                name: 'docs_trust_additional_list',
                component: TrustAdditionalList,
                props: true,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/contract',
                name: 'docs_contract',
                component: ContractIndex,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/contract/:id',
                name: 'docs_contract_list',
                component: ContractList,
                props: true,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/template',
                name: 'docs_template',
                component: TemplateList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/docs/learning',
                name: 'docs_learning',
                component: LearningList,
                meta: {
                    requiresLogin: true,
                },

            },
            {
                path: '/docs/learning/:id/show',
                component: LearningDetail,
                name: 'docs_learning_show',
                meta: {
                    requiresLogin: true,
                },
                props: true
            },

            {
                path: '/employees',
                name: 'employee',
                component: EmployeeList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/application',
                name: 'application',
                component: ApplicationList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/quote',
                name: 'quote',
                component: QuoteList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/polling',
                name: 'polling',
                component: PollingList,
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/polling/:id/show',
                name: 'polling_detail',
                component: PollingDetail,
                meta: {
                    requiresLogin: true,
                },
                props: true
            },

            {
                path: '/feed',
                name: 'feed',
                component: FeedList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/gallery',
                name: 'gallery',
                component: GalleryList,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/gallery/:id/show',
                name: 'gallery_detail',
                component: GalleryDetail,
                meta: {
                    requiresLogin: true,
                },
                props: true
            },

            {
                path: '/role',
                component: RoleList,
                name: 'role',
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/role/create',
                component: RoleCreate,
                name: 'role_create',
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/role/:id',
                component: RoleDetail,
                name: 'role_detail',
                props: true,
                meta: {
                    requiresLogin: true,
                },
            },

            {
                path: '/structure',
                name: 'structure',
                component: Structure,
                meta: {
                    requiresLogin: true,
                },
            },
            {
                path: '/profile',
                component: Profile,
                name: 'profile',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'profile'
                },
            },

            {
                path: '/calendar',
                component: EventCalendar,
                name: 'calendar',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'calendar'
                },
            },

            {
                path: '/project',
                component: Project,
                name: 'project',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'project'
                },
            },

            {
                path: '/project/:id/detail',
                component: ProjectDetail,
                name: 'project_detail',
                props: true,
                meta: {
                    requiresLogin: true,
                    type: 'show',
                    section: 'project'
                },
            },

            {
                path: '/agenda',
                component: Agenda,
                name: 'agenda',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'agenda'
                },
            },

            {
                path: '/agenda/protocol',
                component: AgendaProtocol,
                name: 'agenda_protocol',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'agenda_protocol'
                },
            },

            {
                path: '/full-cycle',
                component: FullCycleItems,
                name: 'full_cycle',
                meta: {
                    requiresLogin: true,
                    type: 'read',
                    section: 'full_cycle'
                },
            },



        ]
    },
    {
        path: '/mail',
        component: Mail,
        name: 'mail',
        meta: {
            requiresLogin: true,
            section: 'mail'
        },
    },

]

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router
