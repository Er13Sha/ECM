<template>
    <q-select
        filled
        v-model="item"
        :options="items"
        option-value="id"
        option-label="name"
        label="Должность"
        :loading="(items.length === 0)"

    />
</template>

<script>

import {getProfessions} from "@/services/employee";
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
        }
    },

    methods: {
        async getList() {
             getProfessions().then((response) => {
                this.items = response
             });
        }
    },

    created() {
        this.getList()
    }
}
</script>

