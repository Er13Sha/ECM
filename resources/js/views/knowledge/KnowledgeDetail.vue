<template>
    <q-card id="knowledge_card" style="width:1280px; max-width: 80%;">

        <q-card-section class="row items-center q-pa-sm">
            <div class="text-body1">Внутренние нормативные документы</div>
            <q-space/>
            <q-btn v-close-popup dense flat icon="close" round/>
        </q-card-section>

        <q-separator/>

        <template v-if="!isLoad">
            <q-card-section class="scroll flex justify-between q-py-md" style="max-height: 80vh; height: 100%">

                <div class="q-gutter-md" style="max-width: 700px; width: 50%">
                    <div v-if="item.expired === true" class="text-pink-5 q-mb-sm">
                        {{ 'Утративший силу' }}
                    </div>
                    <div class="text-body2"><b>{{ item.name }}</b>
                        <q-btn flat icon="edit" round size="sm">
                            <q-popup-edit v-slot="scope" v-model="item.name">
                                <q-input v-model="item.name" autofocus dense type="string" @keyup.enter="scope.set">
                                    <template v-slot:after>
                                        <q-btn
                                            color="primary" dense flat icon="save"
                                            @click="updateKnowledge()"
                                        />
                                    </template>
                                </q-input>
                            </q-popup-edit>
                        </q-btn>
                    </div>

                    <q-btn color="secondary" icon="description" label="Просмотр документа"
                           @click="docsShowDialog = true"></q-btn>

                    <div>
                        <b>{{ (item.file_type) ? item.file_type.name : '' }}</b>
                        <q-btn flat icon="edit" round size="sm">
                            <q-popup-edit v-slot="scope" v-model="item.file_type" class="flex justify-between">
                                <select-type-knowledge v-model="item.file_type" clearable dense style="width: 160px"
                                                       @keyup.enter="scope.set"/>
                                <q-btn
                                    color="primary" dense flat icon="save"
                                    @click="updateKnowledge()"
                                />
                            </q-popup-edit>
                        </q-btn>
                    </div>
                    <div>Владелец:
                        <b>{{ (item.file) ? (item.file[0].department) ? item.file[0].department.name : '' : '' }}</b>
                        <q-btn flat icon="edit" round size="sm">
                            <q-popup-edit v-slot="scope" v-model="item.department_id"
                                          class="flex justify-between">
                                <select-department v-model="item.department_id" clearable dense style="width: 160px"
                                                   @keyup.enter="scope.set"/>
                                <q-btn
                                    color="primary" dense flat icon="save" @click="updateKnowledge()"
                                />
                            </q-popup-edit>
                        </q-btn>
                    </div>
                    <div>Орган утверждения: <b>{{ (item.file) ? item.file[0].agency : '' }}</b>
                        <q-btn flat icon="edit" round size="sm">
                            <q-popup-edit v-slot="scope" v-model="item.agency"
                                          class="flex justify-between">
                                <select-agency v-model="item.agency" clearable dense style="width: 160px"
                                                   @keyup.enter="scope.set"/>
                                <q-btn
                                    color="primary" dense flat icon="save" @click="updateKnowledge()"
                                />
                            </q-popup-edit>
                        </q-btn>
                    </div>
                    <div>Дата утверждения: <b>{{ (item.file) ? item.file[0].date_approve : '' }}</b></div>
                    <div>Дата вступления в силу: <b>{{ (item.file) ? item.file[0].date_start : '' }}</b></div>
                </div>

                <div v-if="history.length > 0 " class="q-gutter-md" style="max-width: 700px; width: 50%">
                    <div class="q-gutter-md">
                        <div class="text-caption">История</div>
                        <div class="text-caption">
                            <div v-for="(el, index) in history" :key="index" class="custom" >
                                <template v-if="el.file">
                                <a :href="el.file" class="text-dark" style="font-size: 12px" target="_blank" >
                                    <b>{{ el.name }} по состоянию на {{ el.date_start }}</b>
                                </a>
                                <a :href="el.file" target="_blank">
                                    <q-icon color="primary" name="download"/>
                                </a>

                                <q-btn size="sm" round flat @click="deleteHistoryFile(el.id)">
                                    <q-icon color="red" name="delete" class="cursor-pointer"/>
                                </q-btn>
                                </template>
                            </div>
                        </div>
                    </div>
                    <q-separator/>
                    <doc-viewers v-if="viewers.length > 0" :employees="viewers"/>

                </div>

            </q-card-section>

            <q-separator/>

            <q-card-actions v-if="permissions.includes('create_knowledge')" align="right" class="q-pa-md">
                <q-btn color="primary" dense icon="upload" @click="showUpload()">Обновить документ</q-btn>
                <q-space/>
                <q-checkbox label="Утративший силу" class="q-mr-md" v-model="item.expired"
                            @click="expiredKnowledge()"></q-checkbox>
                <q-btn color="pink-5" icon="delete" size="sm" @click="showRemoveDialog = true">Удалить</q-btn>
            </q-card-actions>

        </template>

        <div class="text-center">
            <q-circular-progress
                v-if="isLoad"
                class="q-ma-md"
                color="secondary"
                indeterminate
                rounded
                size="50px"
            />
        </div>

    </q-card>

    <q-dialog v-model="showUploadDialog"
              transition-hide="slide-down"
              transition-show="slide-up">
        <knowledge-upload :id="id" />
    </q-dialog>


    <q-dialog v-model="showRemoveDialog" size="xs">
        <q-card style="width: 600px">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-body1">Вы действительно хотите удалить документ полностью?</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>
            <q-card-section class="text-center">
                <q-btn color="pink-5" label="Да" @click="removeData"/>
            </q-card-section>
        </q-card>
    </q-dialog>

    <q-dialog v-model="deleteHistoryFileDialog" size="xs">
        <q-card style="width: 600px">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-body1">Вы действительно хотите удалить документ из истории?</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>
            <q-card-section class="text-center">
                <q-btn color="pink-5" label="Да" @click="removeHistoryData" :loading="history_loading"/>
            </q-card-section>
        </q-card>
    </q-dialog>

    <q-dialog v-model="docsShowDialog">
        <knowledge-document :id="id" />
    </q-dialog>

</template>

<script>
import {Notify} from "quasar";
import Api from "@/utils/api";

import KnowledgeForm from "@/views/knowledge/KnowledgeForm.vue";
import {deleteKnowledge, deleteKnowledgeFile, getKnowledge, getKnowledgeHistory} from "@/services/knowledge";
import KnowledgeUpload from "@/views/knowledge/KnowledgeUpload.vue";
import KnowledgeDocument from "@/views/knowledge/KnowledgeDocument.vue";
import SelectTypeKnowledge from "@/components/form_components/SelectTypeKnowledge.vue";
import DocViewers from "@/components/DocViewers.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';
import {getDepartments} from "@/services/employee";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import SelectAgency from "@/components/form_components/SelectAgency.vue";

export default {

    props: ['id'],

    components: {SelectDepartment, DocViewers, KnowledgeUpload, KnowledgeForm, KnowledgeDocument, SelectTypeKnowledge, SelectAgency},

    data() {
        return {
            docsShowDialog: false,
            maximizedToggle: false,
            showRemoveDialog: false,
            showUploadDialog: false,
            isLoad: true,
            deleteHistoryFileDialog: false,

            item: {},

            history: [],
            viewers: [],
            departments: [],

            knowledge_file_id: null,

            history_loading: false,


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
        deleteHistoryFile(id){
            this.knowledge_file_id = id
            this.deleteHistoryFileDialog = true
        },

        showUpload() {
            this.showUploadDialog = true
        },

        removeData() {
            this.showRemoveDialog = false
            deleteKnowledge(this.id).then((res) => {
                emitter.emit('knowledge_delete', res);
                Notify.create({
                    message: 'Файл удален',
                    color: 'success'
                })
            })
        },

        removeHistoryData(){
            this.deleteHistoryFileDialog = false
            this.history_loading = true;
            deleteKnowledgeFile(this.knowledge_file_id).then((res) => {
                emitter.emit('knowledge_delete', res);
                Notify.create({
                    message: 'Файл удален',
                    color: 'success'
                })
            }).finally(() => {
                this.history_loading = false;
            })
        },

        expiredKnowledge() {
            Api.post('/knowledge/' + this.id + '/expired', {
                expired: this.item.expired
            }).then(() => {
                emitter.emit('knowledge_form_dialog', this.item);
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                this.getData()
            })
        },

        updateKnowledge() {
            Api.post('/knowledge/' + this.id + '/fields', {
                file_type_id: (this.item.file_type) ? this.item.file_type.id : null,
                name: this.item.name,
                department_id: this.item.department_id,
                agency: this.item.agency ? this.item.agency.name : null,
            }).then(() => {
                emitter.emit('knowledge_form_dialog', this.item);
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                this.showEditName = false
                this.getData()
            })
        },

        getData() {
            getKnowledge(this.id).then((res) => {
                this.item = res.data
                this.viewers = res.data.viewers
                if (this.item.file.length > 0) {
                    if (this.item.file[0].department) {
                        this.item.department_id = this.item.file[0].department.id
                    }

                    if (this.item.file_type) {
                        this.item.file_type = this.item.file_type
                    }

                    if (this.item.file[0].agency) {
                        this.item.agency = this.item.file[0].agency
                    }
                }
            }).finally(() => {
                this.isLoad = false
            })
            getKnowledgeHistory(this.id).then((res) => {
                this.history = res.data
            })

            getDepartments().then((res) => {
                this.departments = res.data
            })
        },


    },

    created() {
        this.getData()
    },

    mounted() {
        this.$emitter.on('knowledge_docs_update_dialog', () => {
            this.showUploadDialog = false
            this.getData()
        })
    }
}
</script>
