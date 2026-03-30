<template>
    <q-btn class="q-mr-md" round size="md" style="background: #eef5f9" unelevated>
        <q-icon color="blue-grey-8" name="notifications_none" size="sm"/>
        <q-badge v-if="items.length > 0" color="deep-orange" floating
                 rounded
                 style="margin-top: 8px;margin-right:6px; padding: 2px 4px;min-height: 8px;">
        </q-badge>

        <q-menu v-model="show" style="margin-top:4px!important; width: 310px">
            <div class="no-wrap q-px-sm">
                <div class="flex items-center q-pa-sm justify-between">
                    <q-icon color="blue-grey-5" name="notifications"/>
                    <div class="q-ml-sm">Уведомления</div>
                    <q-btn v-if="items.length > 0" :loading="loading" dense flat size="sm">
                        <q-icon color="pink-4" name="delete_sweep" @click="clearAll()">
                            <q-tooltip>
                                Очистить все
                            </q-tooltip>
                        </q-icon>
                    </q-btn>
                    <div v-else></div>
                </div>
                <q-separator color="blue-grey-1"/>

                <q-banner v-for="item in items" v-if="items.length > 0" class="q-px-xs">
                    <template v-slot:avatar>
                        <q-icon v-if="item.type==='knowledge'" class="cursor-pointer" color="primary"
                                name="file_open"
                                size="sm" @click="showData({type: 'knowledge', id : (item.data) ? JSON.parse(item.data).id : '', notification_id: item.id})"/>

                        <q-icon v-if="item.type==='application'" class="cursor-pointer" color="primary" name="open_in_new"
                                size="sm"
                                @click="showData({type: 'application', id : (item.data) ? JSON.parse(item.data).id : '', notification_id: item.id})"/>

                        <q-icon v-if="item.type==='test' || item.type==='polling'" class="cursor-pointer" color="primary" name="open_in_new"
                                size="sm"
                                @click="showData({type: 'test', id : (item.data) ? JSON.parse(item.data).id : '', notification_id: item.id})"/>

                    </template>

                    <b>{{ (item.data) ? JSON.parse(item.data).subtitle : '' }}</b>
                    <div v-if="item.type==='knowledge'" style="font-size: 12px">{{
                            (item.description.length > 80) ? item.description.substring(0, 80) + '...' : item.description
                        }}
                    </div>

                    <div v-if="item.type==='application'" style="font-size: 12px">{{ item.description }}
                    </div>

                    <div v-if="item.type !== 'application' && item.type !=='knowledge'" style="font-size: 12px">{{
                            (item.description.length > 80) ? item.description.substring(0, 80) + '...' : item.description
                        }}
                    </div>

                    <div class="text-right text-caption text-grey-7" style="font-size: 10px">
                        {{ $moment(item.created_at).format('YYYY-MM-DD HH:MM') }}
                    </div>
                    <q-separator/>
                </q-banner>
            </div>
        </q-menu>
    </q-btn>

    <q-dialog v-model="knowledgeDialog" style="width: 100%">
        <knowledge-document :id="knowledge_id"/>
    </q-dialog>

</template>

<script>
import Api from "@/utils/api";
import KnowledgeDocument from "@/views/knowledge/KnowledgeDocument.vue";

export default {

    components: {
        KnowledgeDocument,
    },

    data() {
        return {
            knowledge_id: null,
            show: false,
            loading: false,
            knowledgeDialog: false,
            applicationDialog: false,
            items: []
        }
    },

    methods: {

        clearAll() {
            this.loading = true
            Api.post('notification/clear').then(() => {
                this.items = []
            }).finally(() => {
                this.loading = false
                emitter.emit('contentLoaded', false);
            })
        },

        showNotify() {
            Api.post('notification/list').then(res => {
                this.items = res.data
                if (res.data.length > 0) {
                    setTimeout(() => {
                        this.show = true
                    },1000)
                }
            }).finally(() => {
                emitter.emit('contentLoaded', false);
            })
        },

        showData(value) {
            if (value.type === 'knowledge') {
                if (value.id) {
                    this.knowledgeDialog = true
                    this.knowledge_id = value.id
                }
            }
            if (value.type === 'application') {
                if (value.id) {
                    this.$router.push('/application/')
                }
            }

            if (value.type === 'test' || value.type === 'polling') {
                this.$router.push('/polling/' + value.id + '/show')
            }

            Api.post('notification/' + value.notification_id + '/check').then(() => {
            }).finally(() => {
                this.showNotify()
            })
        },
    },

    created() {
        this.showNotify()
    },

    mounted() {
        let self = this
        this.$emitter.on('notification_event', () => {
            self.showNotify()
            if (this.items.length > 0) {
                self.show = true
            }
        })

        this.sockets.subscribe("notification_channel_send", function () {
            self.showNotify()
        })
    }
}
</script>
