<template>
    <q-layout view="hHh lpR fFf" class="bg-grey-1">
        <q-drawer
            v-model="leftDrawerOpen"
            show-if-above
            bordered
            :mini="miniState"
            class="bg-white"
            :width="280"
        >
            <q-scroll-area class="fit">
                <q-list padding class="text-grey-8">
                    <q-item>
                        <q-btn :rounded="!miniState" :round="miniState" icon="add" color="primary"
                               disable
                               :label="miniState?'':'Новое сообщение'"></q-btn>
                    </q-item>
                    <q-item class="GNL__drawer-item" v-ripple v-for="link in links1" :key="link.text" clickable disable>
                        <q-item-section avatar>
                            <q-icon :name="link.icon"/>
                        </q-item-section>
                        <q-item-section>
                            <q-item-label>{{ link.text }}</q-item-label>
                        </q-item-section>
                    </q-item>

                    <q-separator inset class="q-my-sm"/>

                    <q-item class="GNL__drawer-item " v-ripple v-for="link in links2" :key="link.text" clickable
                            :to="link.path">
                        <q-item-section avatar>
                            <q-icon :name="link.icon" :class="link.color"/>
                        </q-item-section>
                        <q-item-section>
                            <q-item-label>{{ link.text }}</q-item-label>
                        </q-item-section>
                    </q-item>

                </q-list>
            </q-scroll-area>
        </q-drawer>
        <q-page-container>
            <q-linear-progress indeterminate color="secondary " v-if="isLoad"/>

            <q-btn round icon="refresh" color="transparent" flat size="md" class="q-ml-lg primary"
                   style="margin-top: 13px" @click="getList()"></q-btn>

            <q-scroll-area style="height: calc(100vh - 140px);">

                <q-list class="q-ma-sm q-mt-none">
                    <q-expansion-item
                        v-for="(mail, index) in mail_data" :key="index"
                        style="border-radius: 10px"
                        popup
                        header-class="bg-white"

                    >
                        <template v-slot:header>
                            <q-avatar size="34px" class="q-mr-md" v-if="mail.employee.length > 0">
                                <template v-for="employ in mail.employee">
                                    <img :src="employ.photo" v-if="employ.photo">
                                </template>
                            </q-avatar>
                            <q-item-section avatar v-else>
                                <q-icon name="mail" size="sm" color="grey" class="q-ml-xs"/>
                            </q-item-section>

                            <q-item-section>
                                <q-item-label class="text-caption">{{ mail.overview.from }}</q-item-label>
                                <q-item-label caption class="flex justify-between">{{ mail.overview.subject }}
                                    <span>{{ mail.overview.date }}</span></q-item-label>
                            </q-item-section>
                        </template>

                        <q-separator/>
                        <q-card>
                            <q-card-section>
                                <span v-html="mail.body"/>
                                <template v-if="mail.attachments">
                                    <div class="flex">
                                        <div v-for="(attach, i) in mail.attachments" :key="i" class="q-mr-md q-mb-md">
                                            <q-icon name="file_copy" size="sm" color="blue-grey"/>
                                            <a :href="attach.file.link">
                                                <q-chip square>{{ attach.file.name }} <q-icon name="download" class="q-ml-xs q-mt-xs"/></q-chip>
                                            </a>
                                        </div>
                                    </div>
                                </template>
                            </q-card-section>
                        </q-card>
                    </q-expansion-item>
                </q-list>
            </q-scroll-area>

            <q-page-sticky position="bottom-right" :offset="[10,10]">
                <q-btn round
                       disable
                       icon="add"
                       direction="up"
                       color="accent"
                >
                </q-btn>
            </q-page-sticky>
        </q-page-container>
    </q-layout>

</template>

<script>
import {fasGlobeAmericas, fasFlask} from '@quasar/extras/fontawesome-v5'

import {defineComponent} from 'vue'
import {ref} from 'vue'
import {Notify, useQuasar} from "quasar";
import Api from '@/utils/api'

const links1 = [
    {icon: 'move_to_inbox', text: 'Входящие'},
    {icon: 'star', text: 'Отправленные'},
];
const links2 = [{icon: 'home', text: 'Главная', path: '/home'},
];

export default defineComponent({
    name: 'Mail',
    setup() {

        const $q = useQuasar()

        // $q.screen.setSizes({ sm: 300, md: 500, lg: 1000, xl: 2000 })

        const leftDrawerOpen = ref(false)
        const miniState = ref(false)

        return {
            leftDrawerOpen,
            toggleLeftDrawer() {
                leftDrawerOpen.value = !leftDrawerOpen.value
            },
            miniState,
            toogleMiniState() {
                miniState.value = !miniState.value
            },
            search: '',
            showAdvanced: ref(false),
            showDateOptions: ref(false),
            exactPhrase: '',
            hasWords: '',
            excludeWords: '',
            byWebsite: '',
            byDate: 'Any time',
            links1,
            links2,
        }
    },

    data() {
        return {
            mail_data: [],
            isLoad: true,
            page: 1,
            employee: JSON.parse(localStorage.getItem('employee'))
        }
    },

    methods: {
        getList() {
            this.isLoad = true
            Api.post('mail/get', {page: this.page}).then(res => {
                this.mail_data = res.data.items
                console.log(this.mail_data)

                this.mail_data.forEach(el => {
                    el.employee.map(item => {
                        console.log(item.photo)
                    })
                })
            }).catch(() => {
                Notify.create({
                    message: 'Не удалось загрузить почту',
                    color: 'pink-5',
                    position: 'top'
                })
            }).finally(() => {
                this.isLoad = false
            });
        }
    },

    mounted() {

        if (this.employee.user.email_password) {
            this.getList()
        } else {
            Notify.create({
                message: 'Заполните пароль от почты в профиле',
                color: 'pink-5',
                position: 'top'
            })
        }

        console.log(this.employee)

    }

})
</script>

<style>
.GNL__toolbar {
    height: 64px;
}

.GNL__toolbar-input {
    width: 55%;
}

.GNL__drawer-item {
    line-height: 24px;
    border-radius: 0 24px 24px 0;
    margin-right: 12px;
}

.GNL__drawer-item .q-item__section--avatar .q-icon {
    color: #5f6368;
}

.GNL__drawer-item .q-item__label {
    color: #3c4043;
    letter-spacing: .01785714em;
    font-size: .875rem;
    font-weight: 500;
    line-height: 1.25rem;
}

.GNL__drawer-footer-link {
    color: inherit;
    text-decoration: none;
    font-weight: 500;
    font-size: .75rem;
}

.GNL__drawer-footer-link:hover {
    color: #000;
}
</style>
