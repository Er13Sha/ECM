<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-sm">

            <knowledge-export />

            <npa-form />

            <q-btn v-if="permissions.includes('create_knowledge')"
                   color="light-blue-10"
                   icon="add"
                   round
                   size="12px"
                   @click="showDialog({ 'dialog': 'add'})"
            />
        </div>

    </div>

    <main-filter :filters="filters" />
    <div class="q-pa-sm" v-if="count > 0"><b>Количество - {{ count }}</b></div>

    <q-scroll-area style="height: calc(100vh - 310px);">
        <q-markup-table dense flat wrap-cells>
            <thead>
            <tr>
                <th v-for="column in columns" class="text-left">{{ column }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item,i) in items" :key="i" :class="item.expired ? 'bg-orange-1' : ''">
                <td class="text-left text-bold">
                    <span v-if="permissions.includes('create_knowledge')" class="cursor-pointer"
                          @click="showDialog({ 'dialog': 'detail', 'id': item.id })">
                    #{{ item.id }}
                    </span>
                    <span v-else>
                      #{{ item.id }}
                    </span>
                </td>
                <td class="text-left" style="max-width: 500px">
                  <div v-if="item.expired === true" class="text-pink-5">
                    {{ 'Утративший силу' }}
                  </div>
                    <div class="cursor-pointer text-body3 hover"
                         @click="showDialog({ 'dialog': 'detail', 'id': item.id })">
                        {{ item.name }}
                    </div>
                </td>
                <td class="text-left" >
                    <q-chip :color="fileTypeColor(item.file_type.position)"
                            dense
                            size="13px" square text-color="white">
                        {{ (item.file_type) ? item.file_type.name : '-' }}
                    </q-chip>
                </td>
                <td class="text-left" style="max-width: 300px">
                    <span>{{
                            (item.file[0]) ? (item.file[0].department ? item.file[0].department.name : '') : '-'
                        }}</span>
                </td>
                <td class="text-left"><span v-if="item.file[0]">{{ item.file[0].agency }}</span></td>
                <td class="text-left"><span v-if="item.file[0]">{{ item.file[0].date_approve }}</span></td>
                <td class="text-left"><span v-if="item.file[0]">{{ item.file[0].date_start }}</span></td>
                <td class="text-left"><span v-if="item.file[0]">{{ item.file[0].created_at }}</span></td>
                <td style="width: 60px">
                    <div class="q-gutter-xs">
                        <q-btn color="blue-grey" flat icon="more_horiz" round>
                            <q-tooltip>меню</q-tooltip>

                            <q-menu
                                anchor="center middle"
                                self="center right"
                            >
                                <q-list dense>
                                    <q-item v-if="permissions.includes('create_knowledge')" v-close-popup
                                            clickable
                                            @click="showDialog({ 'dialog': 'detail', 'id': item.id })">
                                        <span><q-icon class="q-mr-sm q-py-sm" name="edit"/>Редактировать</span>
                                    </q-item>
                                    <q-item v-close-popup clickable
                                            @click="showDialog({ 'dialog': 'document', 'id': item.id })">
                                        <span><q-icon class="q-mr-sm q-py-sm" name="visibility"/>Просмотр</span>
                                    </q-item>
                                    <q-item v-if="permissions.includes('create_knowledge')" v-close-popup clickable>
                                        <a :href="item.file[0].file " download target="_blank" class="text-dark"><span><q-icon
                                            class="q-mr-sm q-py-sm" name="download"/>Скачать</span></a>
                                    </q-item>
                                </q-list>
                            </q-menu>

                        </q-btn>
                    </div>
                </td>
            </tr>
            </tbody>
        </q-markup-table>
    </q-scroll-area>

    <div class="row justify-center q-py-sm">
        <q-pagination
            v-if="totalPage > 1"
            v-model="page"
            :max="totalPage"
            color="primary"
            direction-links
            @click="getList()"
        />
    </div>


    <KnowledgeDialog/>

</template>

<script>

import {getKnowledgeList} from "@/services/knowledge";
import MainFilter from '@/components/MainFilter.vue'
import KnowledgeDialog from './KnowledgeDialog.vue'
import NpaForm from "@/components/NpaForm.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';
import KnowledgeExport from "@/views/knowledge/KnowledgeExport.vue";

export default {

    components: {
      KnowledgeExport,
        MainFilter,
        KnowledgeDialog,
        NpaForm
    },

    data() {
        return {
            columns: ['ID', 'Наименование', 'Тип', 'Владелец', 'Орган Утверждения', 'Дата утверждения', 'Дата вступления в силу', 'Дата добавления', ''],
            items: [],

            params: {},

            page: 1,
            totalPage: 0,
            knowledge_id: null,

            showViewers: false,
            filterShow: false,
            filters: ['name', 'docs', 'department', 'agency', 'date_approve', 'date_entry', 'expired'],

            viewers: [],
            count: 0,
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

        fileTypeColor(position) {
            if (position < 14 && position >= 6) {
                return 'blue-' + position;
            } else if (position < 6 && position < 14) {
                return 'indigo-' + (position + 5);
            } else {
                return 'blue-grey-' + (position - 8)
            }
        },

        showDialog(value) {
            this.$emitter.emit('knowledge_dialog', value);
        },

        showItemDialog(value) {
            this.knowledge_id = value
            this.dialogShow = true
        },

         async getList() {
            this.params.page = this.page
            this.params.pages = 20
             await getKnowledgeList(this.params).then((response) => {
                 this.count = response.data.count
                this.items = response.data.items
                this.totalPage = response.data.pages
            })
        },

        getFilter() {
            this.$emitter.on('main_filter_event', (filter) => {
                this.page = 1
                this.params = filter
                this.getList()
            })
        },

        docsImageDialog(id) {
            this.knowledge_id = id
            this.docsShowDialog = true
        }

    },

    mounted() {
        this.getList();
        this.getFilter();
        localStorage.removeItem('knowledge_add_item')

        this.$emitter.on('knowledge_form_dialog', (value) => {
            this.getList()
        });

        this.$emitter.on('knowledge_delete', (value) => {
            this.getList()
        });

        // getKnowledgeViewers().then(res => {
        //     this.showViewers = true
        //     console.log(res)
        //     this.viewers = res.data
        // })

    }
}
</script>

