<template>
    <q-select
        filled
        v-model="selected_employee"
        :options="options_employee"
        option-value="id"
        option-label="fullname"
        label="Сотрудник"
        use-input
        map-options
        emit-value
        input-debounce="0"
        clearable
        @filter="filterEmployee"
        :loading="(options_employee.length === 0)"

    >
        <template v-slot:no-option>
            <q-item>
                <q-item-section class="text-grey">
                    No results
                </q-item-section>
            </q-item>
        </template>
    </q-select>
</template>

<script>

import {getEmployeeNames} from "@/services/employee";
import {ref} from "vue";

export default {

    setup() {
        const selected_employee = ref("");
        return {selected_employee};
    },

    props: ['employee', 'filter'],

    data() {
        return {
            employees: [],
            options_employee: []
        }
    },

    methods: {

        filterEmployee(val, update) {
            this.options_employee = this.employees
            if (val === '') {
                update(() => {
                    this.options_employee.value = this.employees
                })
                return
            }
            update(() => {
                const needle = val.toLowerCase()
                this.options_employee = this.employees.filter(v => v.fullname.toLowerCase().indexOf(needle) > -1)
            })
        },

        getValue(value){
        },
        async getEmployee() {
            this.employees = []
            await getEmployeeNames().then((response) => {

                if(this.filter != null) {
                    if (this.filter.manager && this.filter.manager === true) {
                        response.forEach(el => {
                            if (el.profession_id === 3 || el.profession_id === 10) {
                                this.employees.push(el)
                            }
                        })
                    } else if (this.filter.owner && this.filter.owner === true) {
                        response.forEach(el => {
                            if (el.profession_id === 8 || el.profession_id === 7 || el.profession_id === 9) {
                                this.employees.push(el)
                            }
                        })
                    } else if ((this.filter.present && this.filter.present === true) || (this.filter.absent && this.filter.absent === true)) {
                        response.forEach(el => {
                            if (el.profession_id === 1 || el.profession_id === 7 || el.profession_id === 9) {
                                this.employees.push(el)
                            }
                        })
                    }
                }
                else{
                    this.employees = response
                }

                this.options_employee = this.employees

            });
        }
    },

    created() {
        this.getEmployee()
    }
}
</script>

