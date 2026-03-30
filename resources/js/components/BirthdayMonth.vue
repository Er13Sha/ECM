<template>
    <div >
        <div class="birthday__block" v-if="employees.length > 0">
            <div class="birthday__background"></div>
            <q-separator class="q-my-sm"/>
            <span class="pa-4">Именинники месяца</span>
            <q-separator class="q-my-sm"/>
            <div class="employee" v-for="item in employees" :key="item.id" style="position: relative;z-index: 10">
            <span class="date"> <b>{{ $moment(item.birthdate).format('D MMMM') }} </b></span>

                <div class="fullname cursor-pointer" @click="showEmployee(item.id)">{{ item.fullname }}</div>
                <div class="text">{{ (item.department) ? item.department.name : '' }} ({{ ( item.profession) ? item.profession.name : '' }})</div>

            <br>

            </div>
        </div>
    </div>
    <div class="text-center">
        <q-circular-progress
            indeterminate
            rounded
            size="50px"
            color="red"
            class="q-ma-md"
            v-if="isLoad"
        />
    </div>

    <q-dialog v-model="dialog">px
        <employee-form :id="employee_id" type="show" />
    </q-dialog>
</template>

<script>

import Api from "../utils/api";
import EmployeeForm from "@/views/employee/EmployeeForm.vue";

export default {
    components: {EmployeeForm},
    data() {
        return {
            employee_id: null,
            employees: [],
            isLoad: false,
            dialog: false
        }
    },

    methods: {
        async getBirthdayMonth() {
            this.isLoad = true
             Api.post('employee/birthday/month').then(res => {
                this.employees = res.data
            }).finally(() => {
                this.isLoad = false
            })
        },

        showEmployee(id){
            this.employee_id = id
            this.dialog = true
        }
    },

    mounted() {
        this.getBirthdayMonth()
    }
}
</script>

<style scoped lang="scss">
.employee {
    .fullname {
        color: #544b63;
        font-family: 'Source Code Pro', monospace !important;
    }
    .text{
        font-size: 12px;
        font-style: italic;
    }

    .date {
        color: #ec8d8d;
    }

    span {
        border-radius: 5px;
        font-size: 14px;
    }
}
.birthday__block{
    position:relative;
    padding: 0 10px;
}

</style>
