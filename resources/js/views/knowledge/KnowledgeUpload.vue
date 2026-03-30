<template>
    <q-card style="width:800px; max-width: 80%;">
        <q-card-section>
            <div class="text-h6">Обновление текущей версии документа</div>

            <q-banner dense class="bg-yellow-1">
                -Текущая версия документа переместиться в архив после обновления
                <br>
                -Для корректного отображения документа, загружайте файл с названием без пробелов иначе файл не отобразиться
            </q-banner>

        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll">
            <div class="row q-pb-md q-gutter-md">
                <div class="col">
                    <select-agency v-model="item.agency"/>
                </div>
                <div class="col">
                    <q-input v-model="item.date_approve" filled type="date" hint="Дата утверждения"/>
                </div>
                <div class="col">
                    <q-input v-model="item.date_start" filled type="date" hint="Дата вступления в силу"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-md">
                <div class="col">
                    <select-type-knowledge v-model="item.file_type_id" clearable emit-value map-options/>
                </div>
                <div class="col">
                    <select-department v-model="item.department" label="Владелец"/>
                </div>
            </div>

            <div class="row  q-gutter-md q-pb-md">
                <div class="col">
                    <q-file color="teal" filled v-model="item.static_file" label="Прикрепить документ">
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>

                <div class="col">
                    <q-file color="teal" filled v-model="item.dynamic" label="Динамическая версия документа" clearable>
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>

            </div>

        </q-card-section>

        <q-card-section v-if="showBanner">
            <q-banner inline-actions class="text-white bg-pink-5" id="main_banner" >
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-actions>
            <q-btn label="Сохранить" color="primary" @click="storeData" :loading="loading"/>
            <q-space/>
            <q-btn flat label="Закрыть" color="primary" v-close-popup/>
        </q-card-actions>

    </q-card>
</template>

<script>
import SelectTypeKnowledge from "@/components/form_components/SelectTypeKnowledge.vue";
import SelectAgency from "@/components/form_components/SelectAgency.vue";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import {updateKnowledgeDocs} from "@/services/knowledge";
import {Notify} from "quasar";

export default {
    components: {SelectAgency, SelectTypeKnowledge, SelectDepartment},

    props: ['id'],

    data() {
        return {
            item: {},

            errors: [],

            loading: false,
            showBanner: false,
        }
    },

    methods: {
        storeData() {
            this.loading = true
            this.showBanner = false
            let params = this.item
            params.department_id = (this.item.department) ? this.item.department : null
            params.agency = (this.item.agency) ? this.item.agency.name : null
            updateKnowledgeDocs(this.id, this.item).then((res) => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
                this.$emitter.emit('knowledge_docs_update_dialog')
            }).catch(reject => {
                this.errors = JSON.parse(reject.error)
                this.showBanner = true
            }).finally(() => {
                this.loading = false
            })
        }
    }
}
</script>

<style scoped>

</style>
