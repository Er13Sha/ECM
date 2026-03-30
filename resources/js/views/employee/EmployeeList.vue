<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-sm">
            <q-btn color="primary" icon="lan" label="Структура компании" rounded size="12px" to="structure"/>
            <q-btn
                v-if="permissions.includes('create_user')"
                color="light-blue-10"
                icon="add"
                round
                size="12px"
                @click="showData({id:null, data: null, type: 'create'})"
            />
        </div>
    </div>

    <main-filter :filters="filters"/>
    <div class="q-pa-sm"><b>зарегистрирована - {{ count }}</b></div>

    <q-scroll-area style="height: calc(100vh - 290px);">

        <q-markup-table dense flat wrap-cells>
            <thead>
            <tr>
                <th v-for="column in columns" class="text-left"><span class="text-body"> {{ column }}</span></th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in items" :key="index">
                <td>
                    <q-avatar class="cursor-pointer" size="45px"
                              @click="showData({id: item.id, data: item, type: 'show'})">
                        <img v-if="item.photo" :src="item.photo">
                        <q-icon v-else name="account_circle" size="lg"/>
                    </q-avatar>
                </td>
                <td>
                <span class="cursor-pointer"
                      @click="showData({id: item.id, data: item, type: 'show'})">
                   {{ item.fullname }}
                </span>
                    <br>
                    <span class="text-grey-6">{{ item.email }}</span>
                    <br>
                    <span class="text-grey-6">{{ (item.phone) ? '+7' + item.phone : '' }}</span>
                </td>
                <td>{{ (item.profession) ? item.profession.name : '-' }}</td>
                <td>{{ (item.department) ? item.department.name : '-' }}</td>
                <td>
                    <q-icon v-if="item.extension" name="phone"/>
                    {{ (item.extension) ? item.extension : '-' }}
                </td>
                <td>{{ (item.cabinet) ? item.cabinet : '-' }}</td>
                <td>
                    <q-chip :color="(item.status && item.status.id === 2) ? 'red' : 'indigo-4' " outline>
                        {{ (item.status) ? item.status.name : '-' }}
                    </q-chip>
                </td>
                <td>
                    <div class="q-gutter-xs">
                        <q-btn color="blue-grey" flat icon="more_horiz" round>
                            <q-tooltip>меню</q-tooltip>

                            <q-menu
                                anchor="center middle"
                                self="center right"
                            >
                                <q-list dense>
                                    <q-item v-if="permissions.includes('create_user')" v-close-popup
                                            clickable
                                            @click="showData({id: item.id, data: item, type: 'update'})">
                                        <span><q-icon class="q-mr-sm q-py-sm" name="edit"/>Редактировать</span>
                                    </q-item>
                                    <q-item v-close-popup clickable
                                            @click="showData({id: item.id, data: item, type: 'show'})">
                                        <span><q-icon class="q-mr-sm q-py-sm" name="visibility"/>Просмотр</span>
                                    </q-item>
                                    <q-item v-close-popup clickable @click="showCamera = true">
                                        <span><q-icon class="q-mr-sm q-py-sm" name="videocam"/>Видеозвонок</span>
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
            :min="1"
            color="grey-8"
            direction-links
            @click="getList()"
        />
    </div>

    <q-dialog v-model="dialog">
        <employee-form :id="employee_id" :employee="employeeData" :permission="permissions" :type="type"/>
    </q-dialog>

    <q-dialog v-model="showCamera">
    <camera-component />
    </q-dialog>

</template>

<script>
import Api from "@/utils/api";
import {getEmployeeList} from "@/services/employee";
import EmployeeForm from "@/views/employee/EmployeeForm.vue";
import PermissionService from '@/utils/access';
import MainFilter from "@/components/MainFilter.vue"
import CameraComponent from "@/components/CameraComponent.vue";
import {mapGetters} from "vuex";

export default {
    components: {
        EmployeeForm, MainFilter, CameraComponent
    },

    data() {
        return {
            dialog: false,

            items: [],
            columns: ['Фото', 'ФИО', 'Должность', 'Структурное подразделение', 'Внутренний номер', '№ Кабинета', 'Статус', '-'],
            filters: ['employee', 'department', 'profession', 'phone'],

            showFilter: false,
            show: false,
            toggleExport: false,

            count: 0,

            page: 1,
            totalPage: 1,

            params: {},
            employeeData: {},

            employee_id: null,
            type: 'create',

            permission: [],

            showCamera: false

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

        showData(value) {
            this.employee_id = value.id
            this.employeeData = value.data
            this.dialog = true
            this.type = value.type
        },

        getList() {
            this.params.page = this.page
            getEmployeeList(this.params).then((response) => {
                this.items = response.data
                this.totalPage = response.meta.last_page
            })

            Api.post('employee/count').then(res => {
                this.count = res.data
            })
        },

        // downloadExcel() {
        //     Api.get('export/employee', {responseType: 'arraybuffer'}).then(response => {
        //         FileDownload(response.data, 'Сотрудники.xlsx')
        //     })
        // },

        getFilter() {
            this.$emitter.on('main_filter_event', (filter) => {
                this.page = 1
                this.params = filter
                this.getList()
            })
        },
    },

    created() {
        this.getList()
    },

    mounted() {
        this.getFilter();

        this.$emitter.on('employee_form_dialog', () => {
            this.dialog = false
            this.getList()
        })
    }
}
</script>


<style lang="scss">


</style>
