<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1" v-if="catalog">
           {{ catalog.name }}
        </div>

        <div class="flex items-center q-gutter-md">
            <trust-create />
        </div>
    </div>

    <q-markup-table :wrap-cells="true" dense flat>
        <thead>
        <tr>
            <th class="text-left">Наименование</th>
            <th class="text-left">Номер доверенности</th>
            <th class="text-left">Инициатор (СП)</th>
            <th class="text-left">Поверенный</th>
            <th class="text-left">Срок действия</th>
            <th class="text-left">Дата выдачи</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in items" :key="index">
            <td>
                <span class="cursor-pointer" @click="showItemDialog(item.id)">
                    <q-icon name="description"/>
                    {{ item.name }}
                </span>
            </td>
            <td>{{ (item.file) ? item.file.warrant_id : '' }}</td>
            <td>{{
                    (item.file) ? ((item.file.department) ? item.file.department.name : '-') : ''
                }}
            </td>
            <td>{{ (item.file) ? item.file.agent : '' }}</td>
            <td>
                с {{
                    $moment.unix((item.file) ? item.file.date_expiration_start : '').format('YYYY-MM-DD')
                }}
                по {{
                    $moment.unix((item.file) ? item.file.date_expiration_end : '').format('YYYY-MM-DD')
                }}
            </td>
            <td>с {{ $moment.unix((item.file) ? item.file.date : '').format('YYYY-MM-DD') }}</td>
        </tr>
        </tbody>
    </q-markup-table>

    <div class="row justify-center q-mt-md">
        <q-pagination
            v-if="pages > 1"
            v-model="page"
            :max="pages"
            color="grey-8"
            @click="getList()"/>
    </div>

    <q-dialog v-model="dialogShowItem">
        <trust-detail :id="trust_id"/>
    </q-dialog>

</template>


<script>

import MainFilter from "@/components/MainFilter.vue";
import TrustDetail from "@/views/trust/TrustDetail.vue";
import TrustCreate from "@/views/trust/TrustCreate.vue";
import PermissionService from '@/utils/access';
import {mapGetters} from "vuex";
import {getTrustAdditionalList} from "@/services/trust";

export default {

    props: ['catalog_id'],

    components: {
        TrustDetail,
        TrustCreate,
        MainFilter
    },

    data() {
        return {

            items: [],

            filters: ['name'],

            search: '',
            title: '',

            page: 1,
            pages: 0,
            size: 1,

            trust_id: null,

            params: {},

            showFilter: false,
            dialogShowItem: false,
            dialogAddItem: false,

            formType: 'create',
            additionals: [{
                id: 1,
                year: '2024',
                name: 'действующие со 2 февраля (2024 г.)',
            },{
                id: 2,
                year: '2025',
                name: 'Архив 2025',
            }],
            catalog: {}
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

        showItemDialog(id) {
            this.dialogShowItem = true
            this.trust_id = id
        },

        getList() {
            this.params.page = this.page
            this.params.catalog_id = this.catalog_id
            getTrustAdditionalList(this.params).then((res) => {
                this.title = res.year
                this.pages = res.pages
                this.items = res.data
                this.page = res.page
            })
        },

        getFilter() {
            this.$emitter.on('main_filter_event', (filter) => {
                this.params.page = 1
                this.params = filter
                this.getList()
            })
        },
    },

    created() {
        this.getList()
    },

    mounted() {
        if (this.catalog_id != null) {
            this.catalog = this.additionals?.find(item => item.id === Number(this.catalog_id)) || null;
        }

        this.$emitter.on('docs_trust_form_dialog', () => {
            this.dialogAddItem = false
            this.getList()
        })
        this.getFilter();

    }
}
</script>
