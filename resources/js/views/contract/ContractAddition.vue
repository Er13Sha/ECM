<template>
    <q-markup-table flat bordered :wrap-cells="true" style="width: 100%" v-if="items.length > 0">
        <thead>
        <tr>
            <th class="text-left" v-for="column in columns"><span class="text-subtitle2"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items" :key="i">
            <td class="text-left cursor-pointer" >
                № {{ item.contract_id }}
            </td>
            <td class="text-left">{{ item.date }}</td>
            <td class="text-left"><a :href="item.file" target="_blank" download v-if="item.file">{{ item.name }}</a>
                <span v-else>{{ item.name }}</span></td>
            <td class="text-left">{{ (item.agent) ? item.agent.name : '' }} | {{ (item.agent) ? item.agent.bin : '' }}
            </td>
            <td class="text-left">{{ item.amount }} &#8376;</td>
            <td class="text-left">c {{ item.date_start }} по {{ item.date_end }}</td>
        </tr>
        </tbody>
    </q-markup-table>

</template>

<script>
import {getContractAddition} from "@/services/contract";

export default {

    props: ['id'],

    data() {
        return{
            columns: ['Номер договора', 'Дата', 'Наименование', 'Контрагент', 'Сумма', 'Срок действия (с, по)'],
            items: []
        }
    },

    methods: {
        getList(){
            this.items = []
            getContractAddition(this.id).then((res) => {
                this.items = res
            })
        }
    },

    created(){
        this.getList()
    },

    mounted(){
        this.$emitter.on('contract_form_dialog', () => {
            this.getList()
        });
    }
}
</script>

<style scoped>

</style>
