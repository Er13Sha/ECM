<template>

    <div class="q-gutter-y-md q-mb-sm">
        <q-tabs
            v-model="tab"
            dense
            align="left"
            :breakpoint="0"
        >
            <q-tab name="tab1" class="text-dark">Данные</q-tab>
            <q-tab name="tab2" class="text-dark">Календарь</q-tab>
        </q-tabs>
    </div>


    <q-tab-panels v-model="tab" animated>
        <q-tab-panel name="tab1" class="q-pa-none q-ma-none">
            <div class="justify-between flex">
                <q-card flat class="fullwidth-card q-pa-md" style="width: calc(100% - 400px)">

                    <q-card-section>

                        <div class="row ">
                            <div class="q-gutter-sm q-pr-md col col-md-12 col-lg-4 col-sm-12">
                                <q-input label="Фамилия" v-model="employee.lastname"/>
                                <q-input label="Имя" v-model="employee.firstname"/>
                                <q-input label="Отчества" v-model="employee.middlename"/>
                            </div>

                            <div class="q-gutter-sm q-pr-md col col-md-12 col-lg-4 col-sm-12">
                                <select-employee-status v-model="employee.status" :filled="false"/>
                                <select-profession v-model="employee.profession" :filled="false" :readonly="!permissions.includes('create_user')"/>
                                <select-department v-model="employee.department_id" :filled="false" :readonly="!permissions.includes('create_user')"/>
                            </div>

                            <div class="q-gutter-sm col col-md-12 col-lg-4 col-sm-12">
                                <select-employee label="Замещаюший" v-model="employee.acting" map-options
                                                 :filled="false"/>
                                <q-input v-model="employee.birthdate" type="date" hint="День рождения"/>

                            </div>
                        </div>

                        <q-btn @click="updateData()" color="primary" icon="save" label="Сохранить данные"
                               :loading="loading1"
                               class="q-mt-md"
                               push glossy unelevated size="12px"/>

                    </q-card-section>

                    <q-separator class="q-my-lg"/>

                    <q-card-section class="row items-center q-pb-none q-pa-sm">
                        <div class="text-h6">Логин</div>
                    </q-card-section>
                    <q-card-section>
                        <div class="q-gutter-sm">
                            <q-input v-model="user.name" type="text" class="col" label="Логин">
                                <template v-slot:prepend>
                                    <q-icon name="person"/>
                                </template>
                                <template v-slot:append>
                                    <q-btn class="q-mt-md" label="Сохранить логин" icon="save" color="primary" @click="updateLogin()"
                                           push glossy
                                           unelevated size="12px" :loading="loading4"/>
                                </template>
                            </q-input>
                        </div>

                    </q-card-section>

                    <q-card-section class="row items-center q-pb-none q-pa-sm">
                        <div class="text-h6">Смена пароля</div>
                    </q-card-section>

                    <q-card-section>
                        <div class="q-gutter-sm">

                            <q-input v-model="user.password" :type="(!isLock) ? 'password' : 'text'" class="col"
                                     label="Новый пароль">
                                <template v-slot:prepend>
                                    <q-icon name="door_front"/>
                                </template>
                                <template v-slot:append>
                                    <q-btn flat>
                                        <q-icon name="visibility" v-if="isLock" @click="isLock = false"/>
                                        <q-icon name="visibility_off" v-if="!isLock" @click="isLock = true"/>
                                    </q-btn>
                                </template>
                            </q-input>

                            <q-input v-model="user.password_confirmation" :type="(!isLock) ? 'password' : 'text'"
                                     class="col"
                                     label="Подтверждение нового пароля">
                                <template v-slot:prepend>
                                    <q-icon name="door_front"/>
                                </template>
                            </q-input>
                        </div>
                    </q-card-section>
                    <q-card-section>
                        <q-banner inline-actions class="text-white bg-pink-5 q-mb-sm" id="main_banner" v-if="showBanner">
                            <div v-for="error in errors">
                                <span v-for="e in error">{{ e }}</span>
                            </div>
                        </q-banner>

                        <q-btn label="Сохранить новый пароль" icon="save" color="primary" @click="updatePassword()"
                               push glossy
                               unelevated size="12px" :loading="loading2"/>
                    </q-card-section>

                </q-card>


                <q-card flat class="q-pa-md" style="width: 400px">

                    <ProfileAvatar :getPhoto='getPhoto' :setPhoto="setPhoto" :id="employee.id"
                                   v-if="showAvatar"></ProfileAvatar>

                    <q-input
                        v-model="employee.tel"
                        label="Моб. телефон"
                        mask="(###) ### - ####"
                        prefix="+7"
                        unmasked-value
                        hint="Шаблон: (###) ### - ####"
                        class="q-mb-sm"
                    />

                    <q-input v-model="employee.email" type="email" label="email" class="q-mb-sm">
                        <template v-slot:prepend>
                            <q-icon name="mail"/>
                        </template>
                    </q-input>
                    <q-input v-model="employee.email_password" type="password" label="Пароль почты" class="q-mb-sm">
                        <template v-slot:prepend>
                            <q-icon name="key"/>
                        </template>
                    </q-input>

                    <q-input v-model="employee.extension" type="text" label="внутренний номер" class="q-mb-sm">
                        <template v-slot:prepend>
                            <q-icon name="call_end"/>
                        </template>
                    </q-input>

                    <q-input v-model="employee.cabinet" type="text" label="кабинет">
                        <template v-slot:prepend>
                            <q-icon name="door_front"/>
                        </template>
                    </q-input>

                    <q-btn @click="updateData()" color="primary" icon="save" label="Сохранить контакты"
                           :loading="loading3"
                           class="q-mt-md" push glossy unelevated size="12px"/>
                </q-card>


            </div>
        </q-tab-panel>

        <q-tab-panel name="tab2">
            <profile-calendar :employeeData="employee"/>
        </q-tab-panel>
    </q-tab-panels>
</template>

<script>
import ProfileAvatar from "@/components/ProfileAvatar.vue";
import {getEmployee, updateEmployee} from "@/services/employee";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import SelectProfession from "@/components/form_components/SelectProfession.vue";
import SelectEmployeeStatus from "@/components/form_components/SelectEmployeeStatus.vue";
import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import ProfileCalendar from "@/views/profile/ProfileCalendar.vue";
import PermissionService from '@/utils/access';

import Api from '@/utils/api'
import {Notify} from "quasar";
import {mapGetters} from "vuex";

export default {

    props: ['employeeData'],
    components: {
        ProfileCalendar,
        SelectEmployeeStatus,
        SelectProfession,
        SelectDepartment,
        ProfileAvatar,
        SelectEmployee
    },

    data() {

        return {
            tab: 'tab1',
            date: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
            dateFormatted: this.formatDate((new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10)),
            errors: [],
            employee: JSON.parse(localStorage.getItem('user')).employee,
            photo: '',
            showPassword: false,
            isLock: false,
            showBanner: false,
            user: {
                name: '',
                password: '',
                password_confirmation: ''
            },
            nameRules: [
                v => !!v || 'объязательно к заполнению',
            ],
            valid: true,

            setPhoto: '',
            loading1: false,
            loading2: false,
            loading3: false,
            loading4: false,
            showAvatar: false
        }
    },

    computed: {
        ...mapGetters({
            user2: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user2);
        },
        computedDateFormatted() {
            return this.formatDate(this.date)
        },
    },

    watch: {
        date() {
            this.dateFormatted = this.formatDate(this.date)
        },
    },


    methods: {

        getPhoto(data) {
            this.photo = data
        },

        formatDate(date) {
            if (!date) return null

            return this.$moment(date).format('YYYY-MM-DD')
        },
        parseDate(date) {
            if (!date) return null

            return this.$moment(date).format('YYYY-MM-DD')
        },

        updateData() {
            this.loading1 = true
            this.loading3 = true
            let params = this.employee
            params.profession_id = this.employee.profession.id
            params.status_id = (this.employee.status) ? this.employee.status.id : null
            params.photo = this.photo
            updateEmployee(this.employee.id, params).then(() => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
            }).finally(() => {
                this.loading1 = false
                this.loading3 = false
            })
        },

        updateLogin(){
            this.loading4 = true
            Api.post('user/' + this.user.id + '/update', this.user).then(() => {
                Notify.create({
                    message: 'Успешно обновлено!',
                    color: 'success'
                })
            }).catch(error => {
                Notify.create({
                    message: 'Ошибка!',
                    color: 'red'
                })
                this.errors = error.response.data
            }).finally(() => {
                this.loading4 = false
            })
        },

        updatePassword() {
            this.loading2 = true
            this.showBanner = false
            this.errors = []
            Api.post('user/' + this.user.id + '/update/password', this.user).then(() => {
                Notify.create({
                    message: 'Успешно обновлено!',
                    color: 'success'
                })
            }).catch(error => {
                Notify.create({
                    message: 'Ошибка!',
                    color: 'red'
                })
                this.showBanner = true
                this.errors = error.response.data
            }).finally(() => {
                this.loading2 = false
            })
        },

        async getData() {
            await getEmployee(this.employee.id).then(response => {
                this.user = response.user
                this.employee = response
                this.setPhoto = response.photo_base64
                this.employee.birthdate = this.$moment.unix(response.birthdate).format('YYYY-MM-DD')
                this.showAvatar = true
                this.employee.department_id = response.department.id

                if(this.employee.user.email_password){
                    this.employee.email_password = this.employee.user.email_password
                }
            })
        },

    },

    created() {
        if (this.employeeData) {
            this.employee = this.employeeData
        }

        this.getData()
    },

}

</script>

<style scoped>

</style>
