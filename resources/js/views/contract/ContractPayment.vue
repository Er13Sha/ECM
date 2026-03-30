<template>
    <div class="payment">
        <div class="d-flex">
            <div>
                <div class="text-subtitle1"><b>Оплата по договору</b></div>
                <div class="wrapper item">
                    <q-markup-table v-if="items.length >0">
                        <thead>
                        <tr>
                            <td>Дата</td>
                            <td>Сумма</td>
                            <td>-</td>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="(pay, i) in items" :key="i">
                            <template v-if="pay.docs_contract_id === id">
                                <td class="text-left">
                                    {{ $moment.unix(pay.date).format('YYYY-MM-DD') }}
                                </td>
                                <td class="text-left">
                                    {{ formatMoney(pay.amount) }}
                                </td>
                                <td class="text-left">
                                    <q-btn color="red" round size="xs" @click="removePayment(pay.id)"
                                           icon="delete"/>
                                </td>
                            </template>
                        </tr>
                        </tbody>
                    </q-markup-table>
                </div>
            </div>
            <q-separator class="q-my-md"/>
            <div>
                <div class="label"> Выполненные объязательства</div>
                <div class="label item2">{{ (total_completed === 0) ? '-' : formatMoney(total_completed) }}</div>
            </div>
            <div>
                <div class="label">Не выполненные объязательства</div>
                <div class="label item2">{{ formatMoney(total_not_completed) }}</div>
            </div>
        </div>

        <div class="row q-pb-md q-gutter-sm q-pt-md">
            <div class="col">
                <q-input type="date" filled v-model="item.date" dense hint="Дата"/>
            </div>
            <div class="col">
                <q-input filled v-model="item.amount" label="Сумма" dense/>
            </div>
            <div class="col">
                <q-btn icon="add" class="bg-primary" size="md" text-color="white" @click="addPayment"/>
            </div>
        </div>

    </div>
</template>

<script>
import {getContractPayment, storeContractPayment, deleteContractPayment} from "@/services/contract";

export default {

    props: ['id'],

    data() {
        return {
            items: [],
            item: {},
            total_completed: 0,
            total_not_completed: 0
        }
    },

    methods: {

        formatMoney(value) {
            return Intl.NumberFormat('kz-KZ', {style: 'currency', currency: 'KZT'}).format(value);
        },

        getList() {
            getContractPayment(this.id).then((res) => {
                this.items = res.payment
                this.total_completed = res.total_completed
                this.total_not_completed = res.total_not_completed
            })
        },

        addPayment() {
            let params = this.item
            params.contract_id = this.id
            storeContractPayment(params).then(() => {
                this.getList()
            })
        },

        removePayment(id) {
            deleteContractPayment(id).then(() => {
                this.getList()
            })
        },
    },

    created() {
        this.getList()
    }
}
</script>

<style scoped>

</style>
