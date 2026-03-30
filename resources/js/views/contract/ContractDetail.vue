<template>
    <q-card style="width:1200px; max-width: 80%;" id="knowledge_card">
        <template v-if="!isLoad">
            <q-card-section class="row items-center ">
                <div class="text-h6">Договора</div>
                <q-space/>
                <q-btn icon="close" flat round dense v-close-popup/>
            </q-card-section>

            <q-separator/>

            <q-card-section style="max-height: 80vh; height: 100%" class="scroll flex justify-between">

                <div class="q-gutter-md q-mb-lg" style="width: 50%">
                    <div class="text-h6"><b>{{ item.name }}</b></div>
                    <div>Номер договора: <b>{{ (item.contract_id) ? '№' + item.contract_id : '' }}</b></div>
                    <div>Дата: <b>{{ (item.date) ? item.date : '' }}</b></div>
                    <div>Контрагент: <b>{{ (item.agent) ? item.agent.name : '-' }}</b></div>
                    <div>Сумма: <b>{{ (item.amount) ? item.amount + ' &#8376;' : '-' }}</b></div>
                    <div>Срок действия: с <b>{{ (item.date_start) ? item.date_start : '' }}</b> по
                        <b>{{ (item.date_end) ? item.date_end : '-' }}</b></div>
                    <div>Срок оказанных услуг (выполненных работ), поставки товаров:
                        <b>{{ (item.date_service) ? item.date_service : '-' }}</b></div>
                    <div>Контрагент: <b>{{ (item.department) ? item.department.name : '-' }}</b></div>

                </div>

                <div class="q-gutter-md q-mb-lg" style="width: 50%">
                    <contract-payment :id="item.id" class="mt-5" v-if="item.id"/>
                </div>

                <contract-addition :id="item.id" v-if="item.id"/>

            </q-card-section>

            <q-separator/>

            <q-card-actions align="right">
                <q-btn icon="upload" color="primary" @click="showEdit()">Доп. соглашение</q-btn>
                <q-space/>
                <q-btn flat label="Закрыть" color="primary" v-close-popup/>
            </q-card-actions>

        </template>

        <div class="text-center">
            <q-circular-progress
                indeterminate
                rounded
                size="50px"
                color="secondary"
                class="q-ma-md"
                v-if="isLoad"
            />
        </div>

    </q-card>

    <q-dialog v-model="dialogShow" persistent transition-show="slide-up" transition-hide="slide-down">
        <contract-form :id="id" />
    </q-dialog>

</template>

<script>
import {getContract} from "@/services/contract";
import ContractForm from "@/views/contract/ContractForm.vue";
import ContractAddition from "@/views/contract/ContractAddition.vue";
import ContractPayment from "@/views/contract/ContractPayment.vue";

export default {
    components: {ContractAddition, ContractForm, ContractPayment},
    props: ['id'],

    data() {
        return {
            isLoad: true,
            dialogShow: false,

            item: {}
        }
    },

    methods: {
        getData() {
            getContract(this.id).then((res) => {
                this.item = res
                this.isLoad = false
            });
        },

        showEdit() {
            this.dialogShow = true
        }
    },

    created() {
        this.getData()
    },

    mounted(){
        this.$emitter.on('contract_form_dialog', () => {
            this.dialogShow = false
            this.getData()
        });
    }
}
</script>

<style scoped>

</style>
