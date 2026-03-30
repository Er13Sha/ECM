<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Договор</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll ">
            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <q-input filled v-model="item.name" label="Наименование *"/>
                </div>
                <div class="col">
                    <q-select v-model="item.agent" option-label="name" option-value="id" label="Контрагент" filled
                              :options="agents"/>
                </div>
                <div class="col">
                    <q-input filled v-model="item.amount" label="Сумма" type="number"/>
                </div>
                <div class="col">
                  <select-department label="Владелец договора" v-model="item.department"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-sm">
                <div class="col">
                    <q-input type="date" filled v-model="item.date_service" hint="Срок оказанных услуг (выполненных работ), поставки товаров"/>
                </div>
                <div class="col">
                    <q-input type="date" filled v-model="item.date" hint="Дата регистрации"/>
                </div>
                <div class="col">
                    <q-input type="date" filled v-model="item.date_start" hint="срок действия с"/>
                </div>
                <div class="col">
                    <q-input type="date" filled v-model="item.date_end" hint="срок действия по"/>
                </div>
            </div>

            <div class="row q-pb-md q-gutter-sm">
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
            <q-banner inline-actions class="text-white bg-red" id="main_banner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-section>
            <q-space/>
            <div class="q-gutter-sm">
                <q-btn label="Сохранить" color="primary" @click="storeData" :loading="loading"/>
            </div>
        </q-card-section>

    </q-card>
</template>

<script>
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import SelectProfession from "@/components/form_components/SelectProfession.vue";
import {storeContract, getContractAgents} from "@/services/contract";

export default {

    props: ['id'],

    components: {SelectDepartment, SelectProfession},

    data() {
        return {
            item: {},

            errors: [],
            agents: [],

            directions: ['С правом', 'Без права'],
            doc_types: ['Разовая', 'Общая (генеральная)'],

            loading: false,
            showBanner: false,
        }
    },

    methods: {

        getAgents() {
            getContractAgents().then(res => {
                this.agents = res
            })
        },

        storeData() {
            this.loading = true
            this.showBanner = false
            let params = this.item
            params.department_id = (this.item.department) ? this.item.department : null
            params.agent_id = (this.item.agent) ? this.item.agent.id : null
            params.id = this.id
            storeContract(params).then((res) => {
                this.$emitter.emit('contract_form_dialog');
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        }
    },

    created() {
        this.getAgents()
    }
}
</script>

<style scoped>

</style>
