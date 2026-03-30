<template>

        <q-card id="knowledge_card" style="width: 1200px; max-width: 80vw;">
            <q-card-section class="row items-center ">
                <div class="text-h6">Доверенность</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>

            <q-separator/>

            <q-card-section class="scroll flex justify-between" style="max-height: 80vh">

                <div class="q-gutter-md" style="max-width: 700px; width: 50%">
                    <div>
                        <a :href="(item.file) ? item.file.path : ''" target="_blank">
                            <q-chip class="bg-primary text-subtitle1" dark icon="description" square>
                                {{ item.name }}
                            </q-chip>
                        </a>
                    </div>
                    <div>Номер доверенности: <b>{{ (item.file) ? item.file.warrant_id : '' }}</b></div>
                    <div>ФИО поверенного: <b>{{ (item.file) ? ((item.file.agent) ? item.file.agent : '') : '' }}</b>
                    </div>
                    <div>Должность поверенного:
                        <b>{{ (item.file) ? (item.file.profession ? item.file.profession.name : '') : '' }}</b></div>
                    <br>
                    <div>Инициатор СП: <b>{{
                            (item.file) ? ((item.file.department) ? item.file.department.name : '') : ''
                        }}</b></div>
                    <br>
                    <div>Дата: <b>{{ (item.file) ? $moment.unix(item.file.date).format('YYYY-MM-DD') : '' }}</b></div>
                    <div>Срок действия: <b>c
                        {{ (item.file) ? $moment.unix(item.file.date_expiration_start).format('YYYY-MM-DD') : '' }} по
                        {{ (item.file) ? $moment.unix(item.file.date_expiration_end).format('YYYY-MM-DD') : '' }}</b>
                    </div>
                </div>
                <div v-if="history.length > 0" class="q-gutter-md" style="max-width: 700px; width: 50%">
                    <div class="text-subtitle1">История</div>
                    <div class="text-subtitle2">
                        <div v-for="(el, index) in history" :key="index" class="custom">
                            <a :href="el.path" target="_blank" class="text-dark">
                                <b>
                                    {{ el.name }} по состоянию на
                                    {{ (item.file) ? $moment.unix(el.date_expiration_start).format('YYYY-MM-DD') : '' }}
                                </b>
                            </a>
                        </div>
                    </div>
                </div>
                
            </q-card-section>

            <q-separator/>

            <q-card-actions align="right" v-if="permissions.includes('create_trust')">
                <q-btn color="primary" icon="upload" @click="showEdit()">Обновить документ</q-btn>
                <q-space/>
                <q-btn v-close-popup color="primary" flat label="Закрыть"/>
            </q-card-actions>
        </q-card>

    <q-dialog v-model="showEditDialog" persistent transition-hide="slide-down"
              transition-show="slide-up">
        <trust-form :id="id" type="update"/>
    </q-dialog>
</template>

<script>

import {getTrust, getTrustHistory} from "@/services/trust";
import TrustForm from "@/views/trust/TrustForm.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {

    props: ['id'],

    components: {TrustForm},

    data() {
        return {
            showPdfDialog: true,
            maximizedToggle: false,
            showEditDialog: false,
            item: {},
            history: []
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
        showEdit() {
            this.showEditDialog = true
        },

        getData() {
            getTrust(this.id).then((res) => {
                this.item = res
            });
            getTrustHistory(this.id).then((res) => {
                this.history = res
            })
        }
    },

    created() {
        this.getData()
    },

    mounted() {
        this.$emitter.on('docs_trust_form_dialog', () => {
            this.showEditDialog = false
            this.getData()
        })
    }
}
</script>

<style scoped>

</style>
