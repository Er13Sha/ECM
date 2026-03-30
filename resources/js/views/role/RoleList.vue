<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>
        <div class="flex items-center q-gutter-sm">
            <router-link to="/role/create">
                <q-btn icon="add" color="light-blue-10" round/>
            </router-link>
        </div>
    </div>

    <q-markup-table flat dense wrap-cells>
        <thead>
        <tr>
            <td>Наименование</td>
            <td>Доступы</td>
            <td>Действия</td>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items">
            <td class="text-left "><span class="text-body1">{{ item.name_ru }}</span></td>
            <td class="text-left">
                <div class="flex flex-wrap">
                   <span v-for="permit in item.permissions">
                       <q-chip color="cyan-10" square dark>{{ permit.name_ru }}</q-chip>
                   </span>
                </div>
            </td>
            <td class="text-left">
                <router-link :to="'/role/' + item.id"><q-btn round icon="edit" color="primary" size="sm"/></router-link>
            </td>
        </tr>
        </tbody>
    </q-markup-table>
</template>

<script>
import {listRole} from '@/services/role'

export default {
    data() {
        return {
            items: []
        }
    },

    methods: {
        getData() {
            listRole().then(res => {
                this.items = res
            })
        }
    },

    created() {
        this.getData()
    }

}
</script>
