<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn v-if="permissions.includes('create_feed')" color="light-blue-10" icon="add" round size="12px"
                   @click="showData({type: 'create'})"/>
        </div>
    </div>

    <q-markup-table :wrap-cells="true" bordered flat>
        <thead>
        <tr>
            <th v-for="column in columns" class="text-left"><span class="text-body"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in items" :key="index">
            <td>
                <b>{{ (item.title) ? item.title : item.category.name }}</b>
                <span v-if="item.title === ''" v-html="' - ' + substrText(item.text)"/>
            </td>
            <td>
                {{ $moment(item.date).format('DD.MM.YYYY') }}
            </td>
            <td>
                <!--                    <q-btn round color="primary" icon="edit" size="sm"-->
                <!--                           @click="showData({type: 'update', id: item.id})"/>-->
                <q-btn color="blue-grey" flat icon="more_horiz" round>
                    <q-tooltip>меню</q-tooltip>
                    <q-menu anchor="center middle" self="center right">
                        <q-list dense>
                            <q-item v-if="permissions.includes('create_feed')" v-close-popup clickable
                                    @click="showData({type: 'update', id: item.id})">
                                <span><q-icon class="q-mr-sm q-py-sm" name="edit"/>Редактировать</span>
                            </q-item>
                        </q-list>
                    </q-menu>
                </q-btn>
            </td>
        </tr>
        </tbody>
    </q-markup-table>

    <div class="row justify-center q-mt-md">
        <q-pagination
            v-model="page"
            :max="totalPage"
            color="grey-8"
            direction-links
            @click="getList()"
        />
    </div>

    <q-dialog v-model="dialog" transition-hide="rotate" transition-show="rotate">
        <feed-form :id="news_id" :type="type"/>
    </q-dialog>
</template>

<script>

import {getFeedList} from "@/services/feed";
import FeedForm from './FeedForm.vue';
import PermissionService from '@/utils/access';
import {mapGetters} from "vuex";

export default {
    components: {
        FeedForm
    },
    data() {
        return {
            dialog: false,
            items: [],
            columns: ['Заголовок', 'Дата', '-'],
            page: 1,
            totalPage: 1,

            params: {},

            type: null,
            news_id: null,

        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        },
    },

    methods: {

        substrText(text) {
            return new DOMParser()
                .parseFromString(text, "text/html")
                .documentElement.textContent.substr(0, 30) + '...';
        },

        showData(value) {
            this.news_id = value.id
            this.type = value.type
            this.dialog = true
        },

        getList() {
            this.params.totalPage = this.totalPage
            this.params.page = this.page

            getFeedList(this.params).then((response) => {
                this.items = response.data
                this.totalPage = response.meta.last_page
            })
        },
    },

    created() {
        this.getList();
    },

    mounted() {
        this.$emitter.on('feed_dialog', () => {
            this.dialog = false
            this.getList()
        })
    }

}

</script>


<style lang="scss">

// .list-actions {
//     margin-bottom: 20px;
//     padding-bottom: 10px;
//     display: flex;
//     flex-direction: row;
//     justify-content: flex-end;
//     width: 100%;

//     .v-btn {
//         margin-left: 10px;
//     }
// }


.opacity {
    opacity: .2;
    transition: .3s;
    pointer-events: none;
}

</style>
