<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Заявка</div>
            <q-space/>
            <q-btn v-close-popup dense flat icon="close" round/>
        </q-card-section>

        <q-card-section>
            <q-banner v-if="showBanner" id="main_banner" class="text-white bg-red" inline-actions>
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-section>

            <div class="flex justify-between">
                <div>
                    <div v-if="type === 'create'" class="q-gutter-sm">
                        <q-btn :loading="btnLoading" color="primary" label="Отправить" @click="storeData"/>
                    </div>
                    <div v-if="type === 'update'" class="row q-gutter-sm">
                        <!--                <q-btn label="Сохранить" color="primary" @click="updateData()" :loading="btnLoading"/>-->
                        <q-space/>
                        <q-btn v-if="item.status.id === 1" :loading="btnLoading" color="warning" label="Взять в работу"
                               @click="updateData({status_id: 2})"/>
                        <q-btn v-if="item.status.id === 2" :loading="btnLoading" color="primary"
                               label="Завершить работу" @click="updateData({status_id: 3})"/>
                        <q-chip v-if="item.status.id === 3" color="success" dark size="lg" square>Исполнено</q-chip>
                    </div>
                    <div v-else v-if="show" class="row q-gutter-sm">
                        <q-chip outline size="md" square :color="setColor(item.status.id)">{{ item.status.name }}</q-chip>
                    </div>
                </div>

                <q-btn
                    v-if="show && item.status.id === 1 && user && item.employee && item.employee.id === user.id"
                    :loading="loading1"
                    color="red"
                    label="Удалить"
                    size="12px"
                    @click="deleteData"/>
            </div>
        </q-card-section>

        <q-card-section class="scroll " style="max-height: 70vh">
            <div class="row q-pb-md">
                <div class="col">
                    <q-editor v-if="type === 'update' || type === 'create'" v-model="item.text" min-height="5rem"/>
                    <q-banner v-if="type === 'show'" class="bg-grey-3">{{ item.text }}</q-banner>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <q-select v-model="item.department" :options="departments" emit-value label="Кому"
                              map-options option-label="name"
                              option-value="id"/>
                </div>
                <div class="col">
                    <q-file v-model="item.files" :readonly="(id) ? true : false" color="teal" filled label="Файл"
                            multiple>
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>

                    <div class="q-gutter-sm q-pa-sm">
                        <template v-for="file in item.files">
                            <a :href="file.path" target="_blank">
                                <q-badge class="q-mt-sm">
                                    <q-icon name="description" size="sm"/>
                                    {{ file.name }}
                                    <!--                                <q-btn color="red" round size="sm" icon="delete" class="q-ml-sm"></q-btn>-->
                                </q-badge>
                            </a>
                        </template>
                    </div>

                </div>
            </div>

            <div>
                <span v-if="item.executor">Исполнитель
                <q-chip size="12px">
                    <span v-if="!item.executor" @click="executorShow = true">
                        <q-icon name="person" size="xs"/>
                    </span>
                    <span v-else @click="executorShow = true">
                            {{ (item.executor) ? item.executor.shortname : '' }}
                        </span>

                    <!--                <q-menu-->
                    <!--                    anchor="center middle"-->
                    <!--                    self="center middle"-->
                    <!--                >-->
                    <!--                    <q-list style="min-width: 100px" dense>-->
                    <!--                        <q-item clickable v-close-popup v-for="value in executors">-->
                    <!--                            <q-item-section @click="updateData({ executor: value})">{{ value.shortname }}</q-item-section>-->
                    <!--                        </q-item>-->
                    <!--                    </q-list>-->
                    <!--                </q-menu>-->

                </q-chip>
                </span>
            </div>

        </q-card-section>

        <q-card-section v-if="type === 'update' || type === 'show' || type === 'detail'">
            <application-comment :id="id" class="q-pa-none"/>
        </q-card-section>

    </q-card>
</template>

<script>
import {Notify} from "quasar";

import {
    getApplicationCategory,
    storeApplication,
    getApplication,
    updateApplication,
    deleteApplication
} from "@/services/application";
import {getEmployeeNames} from "@/services/employee";

import ApplicationComment from "@/views/application/ApplicationComment.vue";
import {mapGetters} from "vuex";

export default {

    props: ['id', 'type'],

    components: {
        ApplicationComment
    },

    data() {
        return {
            btnLoading: false,
            loading1: false,
            show: false,
            showBanner: false,
            executorShow: false,

            errors: [],
            departments: [],
            executors: [],

            item: {
                department: null,
                text: '',
                files: [],
                status: {}
            }
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        })
    },

    methods: {

        setColor(id) {
            let color = 'blue-grey-5';
            if (id === 2) {
                color = 'blue-6'
            } else if (id === 3) {
                color = 'green-6'
            }
            return color;
        },

        deleteData() {
            this.loading1 = true
            deleteApplication(this.id).then(() => {
                this.$emitter.emit('application__delete');
            }).finally(() => {
                this.loading1 = false
            })
        },

        updateData(data) {

            if (data.executor) {
                this.item.executor = data.executor
            }

            if (data.status_id) {
                this.item.status = data.status_id
            }

            updateApplication(this.id, this.item).then((res) => {
                this.$emitter.emit('application_dialog__update');
                this.getData()
                if (data.status_id === 3) {
                    this.$socket.emit('notification_send')
                    emitter.emit('notification_event');
                }
            })
        },

        async getData() {
            if (this.type === 'update' || this.type === 'show') {
                await getApplication(this.id).then((res) => {
                    this.show = true
                    this.item = res
                    this.item.department = res.category
                })
            }
        },

        storeData() {
            this.showBanner = false
            this.btnLoading = true

            this.item.category = (this.item.department) ? this.item.department.id : null

            const formData = new FormData();
            for (const i of Object.keys(this.item.files)) {
                formData.append('files[]', this.item.files[i])
            }

            for (let [key, value] of Object.entries(this.item)) {
                formData.append(key, value)
            }

            storeApplication(formData).then((response) => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                this.$socket.emit('application_channel')
                this.$socket.emit('notification_send')

                // emitter.emit('notification_event');
                emitter.emit('application_dialog');

            }).catch((reject) => {
                this.errors = reject
                this.showBanner = true
            }).finally(() => {
                this.btnLoading = false
            });
        },

        getCategory() {
            getApplicationCategory().then((response) => {
                this.departments = response
                response.forEach(el => {
                    if (el.id === 1) {
                        this.item.department = el
                    }
                })
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        getEmployee() {
            getEmployeeNames({department_id: 8}).then(res => {
                this.executors = res
            })
        },
    },

    created() {
        this.getCategory()
        this.getData()
    }
}
</script>

<style scoped>

</style>
