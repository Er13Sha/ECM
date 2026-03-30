<template>
    <div class="q-mb-md q-gutter-sm row ">
        <q-input filled label="Логин" v-model="employee.login"/>
        <q-input filled label="Пароль" v-model="employee.password" maxlength="20"/>

    </div>

    <div class="q-mb-md q-gutter-sm row ">
        <q-input filled label="Фамилия" class="col" v-model="employee.lastname"/>
        <q-input filled label="Имя" class="col" v-model="employee.firstname"/>
        <q-input filled label="Отчества" class="col" v-model="employee.middlename"/>
    </div>

    <div class="q-mb-md q-gutter-sm row ">
        <select-department v-model="employee.department" class="col" label="Структурное подразделение" emit-value map-options/>
        <select-profession v-model="employee.profession" class="col" emit-value map-options/>
        <q-input filled v-model="employee.extension" type="text" class="col" label="внутренний номер">
            <template v-slot:prepend>
                <q-icon name="call_end"/>
            </template>
        </q-input>
    </div>

        <q-banner inline-actions class="text-white bg-red q-mb-md" id="main_banner" v-if="showBanner">
            <div v-for="error in errors">
                <div v-for="e in error">{{ e[0] }}</div>
            </div>
        </q-banner>

        <q-btn color="primary" label="Сохранить" @click="storeData()" :loading="loading">
            <q-icon name="save" class="q-ml-sm"/>
        </q-btn>

</template>

<script>
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import SelectProfession from "@/components/form_components/SelectProfession.vue";
import SelectEmployeeStatus from "@/components/form_components/SelectEmployeeStatus.vue";
import TextEditor from "@/components/TextEditor.vue";
import {storeEmployee} from '@/services/employee'

export default {
    data() {
        return {
            showBanner: false,
            loading: false,
            errors: [],
            employee: {
                description: ''
            }
        };
    },
    components: {TextEditor, SelectDepartment, SelectProfession, SelectEmployeeStatus},

    methods: {

        storeData() {
            this.loading = true
            this.showBanner = false
            storeEmployee(this.employee).then((res) => {
                this.showBanner = false
            }).catch((reject) =>{
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        }

    }
}
</script>
