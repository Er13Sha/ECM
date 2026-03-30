<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn v-if="permissions.includes('create_polling')" color="light-blue-10" icon="add" round size="12px"
                   @click="showData({type: 'create'})"/>
        </div>
    </div>

    <q-card class="card_style q-pa-none" flat>

        <q-markup-table :wrap-cells="true" bordered flat>
            <thead>
            <tr>
                <th v-for="column in columns" class="text-left"><span class="text-body"> {{ column }}</span></th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in items" :key="index"
                :class="($moment(item.created_at).format('YYYY-MM-DD') === $moment(new Date()).format('YYYY-MM-DD')) ? 'bg-purple-1' : ''">
                <td :class="item.status === 0 ? 'text-grey' : ''" class="cursor-pointer " @click="showDetail(item)">
                    <q-icon v-if="item.type === 'Тест'" class="q-mr-xs" color="blue-grey-5" name="quiz" size="xs"/>
                    <q-icon v-if="item.type === 'Опрос' || item.type === 'Голосования'" class="q-mr-xs" color="blue-grey-5" name="checklist"
                            size="xs"/>
                    <span class="text-body2">{{ item.type }}</span>
                    <div class="text-body2">{{ item.title }} </div>
                    <div v-if="item.description" class="text-grey" v-html="substrText(item.description)"/>
                </td>
                <td>
                    {{ $moment(item.created_at).format('DD.MM.YYYY') }}
                </td>
                <td>
                    <q-btn color="blue-grey" flat icon="more_horiz" round>
                        <q-tooltip>меню</q-tooltip>
                        <q-menu anchor="center middle" self="center right">
                            <q-list dense>
                                <q-item v-if="permissions.includes('create_polling')" v-close-popup clickable
                                        @click="showData({type: 'update', id: item.id})">
                                    <span><q-icon class="q-mr-sm q-py-sm" name="edit"/>Редактировать</span>
                                </q-item>
                                <q-item v-close-popup clickable @click="showData({type: 'show', id: item.id})">
                                    <span><q-icon class="q-mr-sm q-py-sm" name="visibility"/>Просмотр</span>
                                </q-item>
                            </q-list>
                        </q-menu>
                    </q-btn>
                </td>
            </tr>
            </tbody>
        </q-markup-table>

    </q-card>


    <q-dialog v-model="dialog" transition-hide="rotate" transition-show="rotate">
        <PollingForm :polling_id="polling_id" :type="type"/>
    </q-dialog>

    <q-dialog v-model="dialogDetail" persistent transition-hide="rotate" transition-show="rotate">
        <PollingDetail :polling_id="polling_id"/>
    </q-dialog>

</template>

<script>

import {getPollingList} from "@/services/polling";
import PollingForm from "./PollingForm.vue";
import PollingDetail from "./PollingDetail.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {PollingDetail, PollingForm},
    data() {
        return {
            items: [],
            columns: ['Наименование', 'Дата', '-'],

            dialog: false,
            dialogDetail: false,

            type: null,
            polling_id: null,

        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        }
    },

    methods: {

        substrText(text) {
            return new DOMParser()
                .parseFromString(text, "text/html")
                .documentElement.textContent.substr(0, 60) + '...';
        },

        showData(value) {
            this.polling_id = value.id
            this.type = value.type
            if (value.type === 'update' || value.type === 'create') {
                this.dialog = true
            }
            if (value.type === 'show') {
                this.$router.push('/polling/' + value.id + '/show')
            }
        },

        showDetail(item) {
            if (item.status === 1) {
                this.polling_id = item.id
                this.$router.push({name: 'polling_detail', params: {id: item.id}})
            }
        },

        getList() {
            getPollingList(this.params).then((response) => {
                this.items = response.data
            })
        }
    },

    created() {
        this.$emitter.on('polling_dialog', () => {
            this.dialog = false
            this.getList()
        })

        this.getList();
    }

}
</script>


<style lang="scss">

</style>
