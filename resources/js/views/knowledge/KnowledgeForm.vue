<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">База знаний (ВНД)</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll">
            <div class="row q-pb-md">
                <div class="col">
                    <q-input filled v-model="item.name" label="Наименование *" />
                </div>
            </div>

            <div class="row q-pb-md q-gutter-md">
                <div class="col">
                    <select-type-knowledge v-model="item.type" clearable/>
                </div>
                <div class="col">
                    <select-agency v-model="item.agency" clearable emit-value map-options/>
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
                    <select-department v-model="item.department" label="Владелец"/>
                </div>
            </div>

            <div class="row  q-gutter-md q-pb-md">
                <div class="col">
                    <q-file color="teal" filled v-model="item.static_file" label="Утвержденный документ" clearable
                            hint="Прикреплять утвержденную версию документа с подписью(сканированный документ в PDF формате)">
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>

                <div class="col">
                    <q-file color="teal" filled v-model="item.dynamic" label="Динамическая версия документа" clearable
                            hint="Прикреплять не утвержденную версию документа(без подписи PDF)">
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>
            </div>

        </q-card-section>

        <q-card-section>
            <q-banner inline-actions class="text-white bg-pink-5" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-actions>
                <q-btn label="Сохранить" color="primary" @click="storeData" :loading="btnLoading"/>
                <q-space/>
                <q-btn flat label="Закрыть" color="primary" v-close-popup/>
        </q-card-actions>

    </q-card>

</template>

<script>
import SelectTypeKnowledge from "@/components/form_components/SelectTypeKnowledge.vue";
import SelectAgency from "@/components/form_components/SelectAgency.vue";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import {storeKnowledge, getKnowledge} from "@/services/knowledge";
import {Notify} from "quasar";

export default {

    props: ['id'],

    components: {SelectAgency, SelectTypeKnowledge, SelectDepartment},
    data() {
        return {
            item: {},

            errors: [],
            types: [],

            showBanner: false,
            btnLoading: false,
        }
    },

    methods: {
        storeData() {
            this.showBanner = false
            this.item.department_id = (this.item.department) ? this.item.department : null
            this.item.agency_name = (this.item.agency) ? this.item.agency.name : null
            this.item.file_type_id = (this.item.type) ? this.item.type.id : 15
            this.btnLoading = true
            storeKnowledge(this.item).then((response) => {
                emitter.emit('notification_event');
                emitter.emit('knowledge_form_dialog', this.item);

                this.$socket.emit('notification_send')

            }).catch((reject) => {
                this.errors = JSON.parse(reject.error)
                this.showBanner = true
            }).finally(() => {
                this.btnLoading = false
            });
        },

        getData(){
            getKnowledge(this.id).then(res => {
                this.item = res.docs
                this.item.type = res.docs.file_type
                this.item.agency = res.docs.file[0].agency
                this.item.department = res.docs.file[0].department
            })
        }
    },

    created(){
        if(this.id){
            this.getData()
        }
    }
}
</script>

<style scoped>

</style>
