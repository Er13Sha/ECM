<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ title }}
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

    <q-list bordered dense separator class="q-mt-md" >

        <template
            v-for="(item, index) in catalog"
            :key="index"
        >
            <q-item
                v-ripple
                :to="'/docs/trust/catalog/'+item.id"
                clickable>
                <q-item-section>
                    <div class="item flex items-center justify-between ">
                         <span>
                            <q-icon color="warning" name="folder" size="40px"/>
                            {{ item.name }}
                         </span>
                    </div>
                </q-item-section>
            </q-item>
        </template>

<!--        <template-->
<!--            v-for="(item, index) in additionals"-->
<!--            :key="index"-->
<!--        >-->
<!--        <q-item-->
<!--            v-if="params.year === item.year"-->
<!--            v-ripple-->
<!--            :to="'/docs/trust/'+id + '/additional/' + item.id"-->
<!--            clickable>-->

<!--            <q-item-section>-->
<!--                <div class="item flex items-center justify-between ">-->
<!--                         <span>-->
<!--                            <q-icon color="warning" name="folder" size="40px"/>-->
<!--                            {{ item.name }}-->
<!--                         </span>-->
<!--                </div>-->
<!--            </q-item-section>-->

<!--        </q-item>-->
<!--        </template>-->
    </q-list>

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
import {getCatalogById, getTrustList} from "@/services/trust";
import TrustDetail from "@/views/trust/TrustDetail.vue";
import TrustCreate from "@/views/trust/TrustCreate.vue";
import PermissionService from '@/utils/access';
import {mapGetters} from "vuex";

export default {

    props: ['id'],

    components: {
        TrustDetail,
        TrustCreate,
        MainFilter
    },

    data() {
        return {

            items: [],
            additionals: [{
                id: 1,
                year: '2024',
                name: 'действующие со 2 февраля (2024 г.)',
            },{
                id: 2,
                year: '2025',
                name: 'Архив 2025',
            }],

            filters: ['name'],
            catalog: [],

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
            this.params.year = this.id
            getTrustList(this.params).then((res) => {
                this.title = res.year
                this.pages = res.pages
                this.items = res.data
                this.page = res.page
            })
        },

        getCatalog(){
            getCatalogById(this.id).then((res) => {
                this.catalog = res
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
        this.$emitter.on('docs_trust_form_dialog', () => {
            this.dialogAddItem = false
            this.getList()
        })
        this.getFilter();
        this.getCatalog();
    }
}
</script>
