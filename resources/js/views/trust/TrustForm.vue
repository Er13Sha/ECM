<template>
    <q-card style="width: 1200px; max-width: 80vw;">
        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Доверенность</div>
            <q-space/>
            <q-btn v-close-popup dense flat icon="close" round/>
        </q-card-section>

        <q-card-section class="scroll " style="max-height: 70vh">

            <q-banner v-if="type === 'update'" class="bg-yellow-1" dense>
                -Текущая версия документа переместиться в архив после обновления
            </q-banner>

            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <q-input v-model="item.name" filled label="Наименование *"/>
                </div>
                <div class="col">
                    <q-input v-model="item.agent" filled label="ФИО поверенного*"/>
                </div>
                <div class="col">
                    <q-input v-model="item.warrant_id" filled label="Номер доверенности *" type="number"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <select-department v-model="item.department" label="Инициатор (СП)"/>
                </div>
                <div class="col">
                    <select-profession v-model="item.profession" label="Должность поверенного"/>
                </div>
                <div class="col">
                    <q-select v-model="item.direction" :options="directions" filled label="Права передоверия"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <q-input v-model="item.date_start" filled hint="Дата начало" type="date"/>
                </div>
                <div class="col">
                    <q-input v-model="item.date_end" filled hint="Дата окончание" type="date"/>
                </div>
                <div class="col">
                    <q-input v-model="item.date" filled hint="Дата выдачи" type="date"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <q-select v-model="item.docs_type" :options="doc_types" filled label="Вид доверенности"/>
                </div>
                <div class="col">
                    <q-file v-model="item.file" filled label="Файл">
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>
            </div>

        </q-card-section>

        <q-card-section v-if="showBanner">
            <q-banner id="main_banner" class="text-white bg-pink-5" inline-actions>
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-actions class="q-mx-md">
            <div style="width: 280px">
                <q-select :options="folders" color="primary"  label="Вложенная папка" v-model="item.folder"/>
            </div>

            <q-space/>

            <div class="q-gutter-sm">
                <div>
                    <q-btn v-if="type === 'create'" :loading="loading" color="primary" label="Сохранить"
                           @click="storeData"/>
                    <q-btn v-if="type === 'update'" :loading="loading" color="primary" label="Сохранить"
                           @click="updateData"/>
                </div>
            </div>
        </q-card-actions>
    </q-card>
</template>

<script>
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import SelectProfession from "@/components/form_components/SelectProfession.vue";
import {storeTrust, updateTrust} from "@/services/trust";
import {Notify} from "quasar";

export default {

    props: ['type', 'id'],

    components: {SelectDepartment, SelectProfession},

    data() {
        return {
            item: {
                folder: ''
            },

            errors: [],
            folders: [
                'действующие со 2 февраля (2024 г.)',
                'Архив 2025'
            ],
            directions: ['С правом', 'Без права'],
            doc_types: ['Разовая', 'Общая (генеральная)'],

            loading: false,
            showBanner: false,
        }
    },

    methods: {
        storeData() {
            this.showBanner = false
            let params = this.item

            this.loading = true
            params.department_id = (this.item.department) ? this.item.department : null
            params.profession_id = (this.item.profession) ? this.item.profession.id : null

            storeTrust(this.item).then((res) => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                emitter.emit('docs_trust_form_dialog');
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        },
        updateData() {
            this.showBanner = false
            this.loading = true
            let params = this.item

            params.department_id = (this.item.department) ? this.item.department : null
            params.profession_id = (this.item.profession) ? this.item.profession.id : null

            updateTrust(this.id, this.item).then(() => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                emitter.emit('docs_trust_form_dialog');
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        }
    }
}
</script>

<style scoped>

</style>
