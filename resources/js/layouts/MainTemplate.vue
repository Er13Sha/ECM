<template>
    <!--    <q-linear-progress query />-->

    <q-layout v-if="authenticated" view="lHh LpR fFf">

        <q-header class="text-dark" style="background: #f6fafe">
            <q-linear-progress v-if="contentLoad" color="warning" indeterminate size="md"
                               style="position: fixed;top: 0"/>
            <q-toolbar>
                <q-btn dense flat icon="menu" round @click="toggleLeftDrawer"/>
                <links/>
                <q-space/>
                <notification/>
                <user-info v-if="user" :employee="user.employee"/>
            </q-toolbar>
        </q-header>

        <q-drawer v-model="leftDrawerOpen" :width="260" bordered class="bg-primary" show-if-above side="left">
            <q-toolbar class="bg-primary text-white text-center text-uppercase">

                <q-toolbar-title class="q-pa-sm">
                    <q-avatar class="q-mr-md" size="32px" style="box-shadow: 0 0 2px 2px #f4f4f4;">
                    </q-avatar>
                    <span style="top: 3px;position: relative">App</span>
                </q-toolbar-title>
            </q-toolbar>

            <main-menu/>

            <q-space/>

            <booking-conference/>

        </q-drawer>

        <q-drawer v-if="$route.name === 'home'" v-model="drawerRight" bordered show-if-above side="right"
                  style="background: #f6fafe"
                  width="260">
            <q-scroll-area style="height: calc(100vh - 70px);">
                <weekends-day v-once/>
                <birthday-month v-once/>
            </q-scroll-area>
        </q-drawer>

        <q-page-container :class="contentLoad ? 'active' : ''">
            <page-template/>
        </q-page-container>

    </q-layout>
</template>

<script>
import {ref} from 'vue'
import {mapGetters} from 'vuex'
import MainMenu from '../components/MainMenu.vue'
import UserInfo from "@/components/header/UserInfo.vue";
import Notification from '@/components/header/Notification.vue'
import Links from "@/components/header/Links.vue";
import PageTemplate from "@/layouts/PageTemplate.vue";
import WeekendsDay from "@/components/WeekendsDay.vue";
import BirthdayMonth from "@/components/BirthdayMonth.vue";
import BookingConference from "@/components/BookingConference.vue";

export default {
    components: {
        Links,
        UserInfo,
        MainMenu,
        Notification,
        PageTemplate,
        WeekendsDay,
        BirthdayMonth,
        BookingConference
    },

    setup() {
        const leftDrawerOpen = ref(false)

        return {
            leftDrawerOpen,
            toggleLeftDrawer() {
                leftDrawerOpen.value = !leftDrawerOpen.value
            }
        }
    },

    data() {
        return {
            contentLoad: false
        }
    },

    computed: {
        ...mapGetters({
            authenticated: 'auth/authenticated',
            user: 'auth/user'
        })
    },

    mounted() {
        this.$emitter.on('contentLoaded', (value) => {
            this.contentLoad = value
        })
    },

}

</script>
