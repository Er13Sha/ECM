<template>
    <q-select
        filled
        v-model="item"
        :options="options_department"
        option-value="id"
        option-label="name"
        :label="label"
        clearable
        use-input
        emit-value
        map-options
        input-debounce="0"
        :loading="(options_department.length === 0)"
        @filter="filterDepartment"
    >
        <template v-slot:no-option>
            <q-item>
                <q-item-section class="text-grey">
                    нет результата
                </q-item-section>
            </q-item>
        </template>
    </q-select>
</template>

<script>

import {getDepartments} from "@/services/employee";
import { ref } from "vue";

export default {

    props: ['label'],

    setup() {
        const item = ref("");
        return { item };
    },

    data() {
        return {
            items: [],
            options_department: []
        }
    },

    methods: {
        filterDepartment(val, update) {
            this.options_department = this.items
            if (val === '') {
                update(() => {
                    this.options_department.value = this.items
                })
                return
            }
            update(() => {
                const needle = val.toLowerCase()
                this.options_department = this.items.filter(v => v.name.toLowerCase().indexOf(needle) > -1)
            })
        },

        async getList() {
              getDepartments().then((response) => {
                this.items = response
                 this.options_department = response
             });
        }
    },

    created() {
        this.getList()
    }
}
</script>

