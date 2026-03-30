<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ title }}
        </div>
        <div class="flex items-center q-gutter-sm">
            <q-btn color="primary" icon="file_download" rounded size="12px" @click="exportExcel">Экспорт</q-btn>
            <q-btn color="light-blue-10" icon="add" round size="12px" @click="dialogAddItem = true"/>
        </div>
    </div>

    <q-markup-table :wrap-cells="true" bordered flat>
        <thead>
        <tr>
            <th v-for="column in columns" class="text-left"><span class="text-subtitle2"> {{
                    column
                }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items" :key="i">
            <td class="text-left cursor-pointer" @click="showData(item.id)">
                № {{ item.contract_id }}
            </td>
            <td class="text-left">{{ $moment.unix(item.date).format('YYYY-MM-DD') }}</td>
            <td class="text-left"><a v-if="item.file" :href="item.file" download
                                     target="_blank">{{ item.name }}</a>
                <span v-else>{{ item.name }}</span></td>
            <td class="text-left">{{ (item.agent) ? item.agent.name : '' }} |
                {{ (item.agent) ? item.agent.bin : '' }}
            </td>
            <td class="text-left">
                <div style="max-width: 200px;">{{
                        (item.department) ? item.department.name : ''
                    }}
                </div>
            </td>
            <td class="text-left">{{ item.amount }} &#8376;</td>
            <td class="text-left">c {{ $moment.unix(item.date_start).format('YYYY-MM-DD') }} по
                {{ $moment.unix(item.date_end).format('YYYY-MM-DD') }}
            </td>
        </tr>
        </tbody>
    </q-markup-table>

    <div class="row justify-center q-mt-md">
        <q-pagination
            v-model="page"
            :max="pages"
            :min="1"
            color="grey-8"
            @click="getList()"
        />
    </div>

    <q-dialog v-model="dialogAddItem">
        <contract-form :type="formType"/>
    </q-dialog>

    <q-dialog v-model="dialogShowItem">
        <contract-detail :id="contract_id"/>
    </q-dialog>

</template>

<script>
import Api from "@/utils/api";
import FileDownload from "js-file-download";
import {getContractList} from "@/services/contract";
import ContractForm from "@/views/contract/ContractForm.vue";
import ContractDetail from "@/views/contract/ContractDetail.vue";
import MainFilter from "@/components/MainFilter.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    props: ['id'],

    components: {
        ContractForm,
        ContractDetail,
        MainFilter
    },
    data() {
        return {
            columns: ['Номер договора', 'Дата', 'Наименование', 'Контрагент', 'Владелец договора', 'Сумма', 'Срок действия (с, по)'],
            items: [],

            filters: ['name', 'contract_id', 'department', 'contragent', 'date', 'date_start', 'date_end',],

            params: {},
            data: {},

            page: 1,
            pages: 0,
            title: '',

            formType: 'create',
            contract_id: null,

            dialogAddItem: false,
            dialogShowItem: false,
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

        getFilter() {
            this.$emitter.on('main_filter_event', (filter) => {
                this.params = filter
                this.params.page = this.page
                this.getList()
            })
        },

        showData(id) {
            this.dialogShowItem = true
            this.contract_id = id
        },

        getList() {
            this.params.page = this.page
            this.params.year = this.id
            getContractList(this.params).then((response) => {
                this.items = response.data
                this.pages = response.pages
                this.title = response.year
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        exportExcel() {
            Api.get('export/docs/contract', {
                params: this.params,
                responseType: 'arraybuffer'
            }).then(response => {
                FileDownload(response.data, 'Договора.xlsx')
            })
        },
    },

    created() {
        this.getList()
        this.getFilter()
    },

    mounted() {
        this.$emitter.on('contract_form_dialog', () => {
            this.dialogAddItem = false
            this.getList()
        });
    }
}
</script>
