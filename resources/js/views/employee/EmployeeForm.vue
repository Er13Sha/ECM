<template>
    <q-card style=" max-width: 100vw;" :style="type === 'show' ? 'width: 800px;' : 'width: 1200px'">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Сотрудник</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <template v-if="load">
            <q-card-section style="max-height: 80vh" class="scroll">

                <div class="q-pa-md" v-if="type === 'update'">
                   <profile-main :employeeData="employee"/>
                </div>

                <div class="content  flex no-wrap" v-if="type === 'show' && employee">
                    <div class="main-photo">
                        <img :src="employee.photo" width="240">
                        <div class="my-4 text-center">
                            <b>{{ (employee.status) ? employee.status.name : '-' }} </b>
                        </div>
                    </div>
                    <div class="q-pa-md text-body1">

                        <div class="title my-2"><b>{{ employee.fullname }}</b></div>

                        <div class="my-4 plate">
                            Должность: <b>{{ (employee.profession) ? employee.profession.name : '-' }}</b>
                        </div>

                        <div class="my-4 plate">
                            <b>{{ (employee.department) ? employee.department.name : '-' }}</b>
                        </div>

                        <div class="my-4 plate">
                            Кабинет: <b>{{ (employee.cabinet) ? '№' + employee.cabinet : '-' }}</b>
                        </div>

                        <div class="my-4 plate">
                            Внутренний номер: <b>{{ (employee.extension) ? employee.extension : '-' }}</b>
                        </div>

                        <div class="my-4 plate">
                            Моб. номер: <b><a :href="'tel:' + employee.phone">{{ (employee.tel) ?  employee.phone : '-' }}</a></b>
                        </div>

                        <div class="my-4 plate">
                            E-mail: <b>{{ (employee.email) ? employee.email : '-' }}</b>
                        </div>

                        <div class="my-4 plate">
                            {{ employee.text }}
                        </div>
                    </div>
                </div>

                <div v-if="type === 'create'">
                    <employee-create/>
                </div>

            </q-card-section>

            <q-card-section class="text-right q-pa-sm" v-if="permissions.includes('create_user')">
                <q-btn round color="primary" size="sm" @click="type = 'update'" v-if="type === 'show'">
                    <q-icon name="edit"/>
                </q-btn>
                <q-btn round color="primary" size="sm" @click="type = 'show'" v-if="type === 'update'">
                    <q-icon name="description"/>
                </q-btn>

                <q-btn round color="red" size="sm" @click="deleteDialog = true" v-if="type === 'update'" class="q-ml-sm">
                    <q-icon name="delete"/>
                </q-btn>
            </q-card-section>

        </template>

        <q-card-section class="text-center " v-else>
            <q-spinner
                color="primary"
                size="3em"
            />
        </q-card-section>

    </q-card>

    <q-dialog v-model="deleteDialog" size="xs">
        <q-card style="width: 600px">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-body1">Вы действительно хотите удалить запись?</div>
                <q-space/>
                <q-btn icon="close" flat round dense v-close-popup/>
            </q-card-section>
            <q-card-section>
                <q-btn label="Удалить" @click="removeData" color="red" :loading="loading"/>
            </q-card-section>
        </q-card>
    </q-dialog>
</template>

<script>
import EmployeeCreate from './EmployeeCreate.vue'
import {getEmployee} from "@/services/employee";
import Api from "@/utils/api";
import ProfileMain from "@/views/profile/ProfileMain.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {ProfileMain, EmployeeCreate},

    props: ['id', 'type'],

    data() {
        return {
            tab: 'tab1',
            employee: {},

            deleteDialog: false,
            loading: false,
            load: false,
            show: false,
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
        removeData(){
            Api.post('/employee/' + this.id + '/delete').then(() => {
                this.$emitter.emit('employee_form_dialog')
                this.deleteDialog = false
            });
        },

        getData() {
            getEmployee(this.id).then(res => {
                this.employee = res
                this.load = true
                let phone = '+7' + res.phone
                if(res.phone) {
                    this.employee.phone = phone.replace(/\D+/g, '').replace(/(\d{1})(\d{3})(\d{3})(\d{4})/, '+$1 ($2) $3-$4');
                }
            })
        }
    },

    created() {
        if (this.id) {
            this.getData()
        } else {
            this.load = true
        }
    }
}
</script>
