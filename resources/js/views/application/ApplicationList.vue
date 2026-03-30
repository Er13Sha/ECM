<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn rounded color="positive" size="12px" label="Экспорт" icon="download" @click="exportApplication" :loading="loading" v-if="permissions.includes('execute_application')"/>
        </div>
    </div>

    <div class="row q-mt-md">
        <div v-for="(board, i) in boards" :key="i+1" class="col q-mr-lg" style="max-width: 340px">
            <div class="flex items-center q-mb-sm justify-between" style="height: 45px;border-bottom: 1px solid darkgrey">
                <div class="text-uppercase">{{ board.name }}</div>
                <q-btn v-if="i === 0" class="q-ml-xs" color="blue-grey-1" flat icon="add" round
                       size="md" text-color="blue-8" @click="showDialog({type: 'create'})"/>
            </div>
            <div class="flex items-center" v-if="board.list.length === 0 && show">
            <q-btn v-if="i === 0" class="q-mx-auto q-mt-md" color="blue-grey-2"  unelevated icon="add"  label="Добавить новую заявку"
                   size="md" text-color="primary" @click="showDialog({type: 'create'})"/>
            </div>
            <q-scroll-area style="height: 76vh; width: 100%">
                <div v-if="board.list.length === 0 && !show" class="flex justify-center">
                    <q-spinner-dots color="blue-grey-5" size="md"/>
                </div>
                <draggable v-if="permissions.includes('execute_application')"
                           :list="board.list" class="list-group " style="min-height: calc(100vh - 300px);width: 100%" group="application"
                           @change="update">
                    <template #item="{ element }">
                        <application-card :item="element"/>
                    </template>
                </draggable>
                <template v-for="element in board.list" v-else>
                    <application-card :item="element" class="q-mx-md"/>
                </template>
            </q-scroll-area>
        </div>
    </div>

    <q-dialog v-model="dialogShow" persistent>
        <application-form :id="item_id" :type="dialogType"/>
    </q-dialog>
</template>

<script>
import Api from "@/utils/api";
import draggable from 'vuedraggable';
import {getApplicationList, updateApplication} from "@/services/application";
import ApplicationForm from "@/views/application/ApplicationForm.vue";
import ApplicationCard from "@/views/application/ApplicationCard.vue";
import FileDownload from "js-file-download";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {
        ApplicationCard,
        ApplicationForm,
        draggable
    },
    data() {
        return {

            boards: [
                {
                    status: 1,
                    name: 'Новые',
                    color: 'red-4',
                    list: [],
                },
                {
                    status: 2,
                    name: 'В работе',
                    color: 'primary',
                    list: []
                },
                {
                    status: 3,
                    name: 'Завершенные',
                    color: 'success',
                    list: []
                },
            ],

            employee: JSON.parse(localStorage.getItem('employee')),
            loading: false,
            items: [],
            priorities: [],
            executors: [],
            dialogType: 'create',

            dialogShow: false,
            show: false,

            itemID: null,
            page: 1,
            totalPage: 1,
            item_id: null,

            params: {},
            user: JSON.parse(localStorage.getItem('user')),
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        }
    },

    methods: {
        update: function (evt) {
            this.boards.forEach(item => {
                item.list.forEach(el => {
                    if (evt.added.element && el.id === evt.added.element.id) {
                        updateApplication(el.id, {status: item.status}).finally(() => {
                            if (item.status === 3) {
                                this.$socket.emit('notification_send')
                                emitter.emit('notification_event');
                            }
                        })
                        this.$socket.emit('application_channel')
                        emitter.emit('application_channel');
                    }
                })
            })
        },

        showDialog(value) {
            this.dialogShow = true
            this.item_id = value.id
            this.dialogType = value.type
        },

        convertToBoardData(data) {
            this.show = true
            return this.boards.filter(item => {
                item.list = []
                return data.filter(el => {
                    if (el.status.id === item.status) {
                        item.list.push({
                            id: el.id,
                            text: el.text,
                            status_id: el.status.id,
                            employee: el.employee,
                            executor: el.executor,
                            priority: (el.priority) ? el.priority.id : 3,
                            date: el.date,
                            files: el.files
                        })
                        item.list.sort(function (a, b) {
                            return a.priority - b.priority
                        });
                    }
                });
            });
        },

        getList() {
            this.params.page = this.page
            getApplicationList(this.params).then((response) => {
                this.convertToBoardData(response.items)
            })
        },

        setType(item) {
            let status = ''
            if (item.status.id === 2) {
                status = 'primary'
            } else if (item.status.id === 3) {
                status = 'success'
            } else {
                status = 'red'
            }
            return status
        },

        exportApplication(){
            this.loading = true
            Api.get('export/application', {
                params: this.params,
                responseType: 'arraybuffer'
            }).then(response => {
                FileDownload(response.data, 'ServiceDesk.xlsx')
                emitter.emit('contentLoaded', false);
                this.loading = false
            })
        },
    },

    created() {
        this.getList()
    },

    mounted() {
        this.$emitter.on('application_dialog', () => {
            this.boards = [
                {
                    status: 1,
                    name: 'Новые',
                    color: 'red-4',
                    list: [],
                },
                {
                    status: 2,
                    name: 'В работе',
                    color: 'primary',
                    list: []
                },
                {
                    status: 3,
                    name: 'Завершенные',
                    color: 'success',
                    list: []
                }
            ]
            this.dialogShow = false
            this.getList()
        })

        this.$emitter.on('application_dialog__update', () => {
            this.getList()
        })
        this.$emitter.on('application__delete', () => {
            this.getList()
            this.dialogShow = false
        })

        this.$emitter.on('application_dialog_item', (value) => {
            this.showDialog(value)
        })

    }
}
</script>


<style lang="scss" scoped>

.ghost {
    opacity: 0.5;
    background: #c8ebfb;
}

.not-draggable {
    cursor: no-drop;
}

.column {
    height: 100%;
    background: rgba(174, 170, 170, 0.1);

    .list-group {
        height: 100%;
        min-height: 70vh;
        margin: 0 10px 0 10px;
    }
}

</style>
