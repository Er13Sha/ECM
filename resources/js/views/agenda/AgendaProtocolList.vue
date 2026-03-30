<template>

    <q-markup-table  flat>
        <thead>
        <tr>
            <td>Наименование</td>
            <td>Дата</td>
            <td>Файл</td>
        </tr>
        </thead>

        <tbody>
        <tr v-for="(item, index) in items" :key="index">
            <template v-if="item.file">
                <td>Протокол №{{ item.id }}</td>
                <td>{{ $moment.unix(item.date).format('YYYY-MM-DD') }}</td>
                <td><a target="_blank" :href="item.file">
                    <q-btn color="primary" size="sm" icon="desc">Просмотр</q-btn>
                </a></td>
            </template>
        </tr>
        </tbody>
    </q-markup-table>
</template>

<script>
import Api from "@/utils/api";

export default {

    data(){
        return{
            items: []
        }
    },

    methods: {
        getList() {
            this.$emitter.emit('contentLoaded', true);
            Api.post('protocol/list').then(res => {
                this.items = res.data
            }).finally(() => {
                this.$emitter.emit('contentLoaded', false);
            })
        }
    },

    created() {
        this.getList()
    }
}
</script>

<style scoped>

</style>
