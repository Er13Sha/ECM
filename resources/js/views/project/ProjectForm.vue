<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Рабочие проекты</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll">
            <div class="row q-pb-md">
                <div class="col">
                    <q-input filled v-model="item.name" label="Наименование *"/>
                </div>
            </div>
            <div class="row q-pb-md">
                <div class="col">
                    <q-input filled type="textarea" v-model="item.description" rows="2" label="Описание"/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <select-employee filled v-model="item.employee_ids" rows="2" label="Участники" multiple/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <q-file filled v-model="item.files" rows="2" label="Файлы" multiple>
                        <template v-slot:prepend>
                            <q-icon name="cloud_upload"/>
                        </template>
                    </q-file>
                </div>
            </div>

        </q-card-section>

        <q-card-section>
            <q-banner inline-actions class="text-white bg-red" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-actions>
            <q-space/>
            <q-btn label="Сохранить" color="primary" @click="storeData"/>
        </q-card-actions>

    </q-card>

</template>

<script>
import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import {storeProject} from "@/services/project";
import {Notify} from "quasar";

export default {
    components: {SelectEmployee},
    data() {
        return {
            errors: [],
            showBanner: false,
            item: {
                files: []
            }
        }
    },
    methods: {
        storeData() {
            this.showBanner = false
            this.errors = []

            let params = {}
            params = this.item
            params.employees = JSON.stringify(this.item.employee_ids)

            storeProject(params).catch(err => {
                this.showBanner = true
                this.errors = err
            })
        }
    }
}
</script>

<style scoped>

</style>
