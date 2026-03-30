<template>

    <main-filter :filters="filters" :getFilter="getFilter"/>

    <q-markup-table flat bordered :wrap-cells="true">
        <thead>
        <tr>
            <th class="text-left" v-for="column in columns"><span class="text-subtitle2"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items">
            <td>{{ item.employee.lastname }} {{ item.employee.firstname }}</td>
            <td>
                <router-link :to="'/user/'+item.id+'/detail'">
                    <q-chip size="md">{{ item.name }}</q-chip>
                </router-link>
            </td>
            <td>
                <div v-for="el in item.roles" v-if="item.roles && item.roles.length > 0">
                    <span class="q-ma-sm text-body2">{{ el.name }}</span>
                </div>
            </td>
            <td>{{ item.id }}</td>
        </tr>
        </tbody>
    </q-markup-table>

    <div class="row justify-center q-mt-md">
        <q-pagination
            :min="1"
            :max="totalPage"
            color="grey-8"
            v-model="page"
            @click="getData()"
        />
    </div>

</template>

<script>

import {getUsers} from "@/services/user";
import MainFilter from "@/components/MainFilter.vue";

export default {
    components: {MainFilter},

    data() {
        return {
            page: 1,
            totalPage: 10,
            columns: ['ФИО','Наименование', 'Роль', 'ID'],
            items: [],
            filters: ['department'],
            params: {},
        }
    },

    methods: {
        getData() {
            this.params.page = this.page
            getUsers(this.params).then((response) => {
                this.items = response.data
                this.totalPage = response.last_page
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        getFilter() {
            this.$emitter.on('main_filter_event', (filter) => {
                this.params = filter
                this.params.page = this.page
                this.getData()
            })
        },
    },

    created() {
        this.getFilter()
        this.getData()
    }
}
</script>

