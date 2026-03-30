<template>
    <q-select
        filled
        v-model="item"
        :options="items"
        option-value="id"
        option-label="name"
        label="Статус"
    />
</template>

<script>
import {ref} from "vue";
import {getStatus} from "@/services/employee";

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
             getStatus().then((response) => {
                this.items = response
             });
        }
    },

    created() {
        this.getList()
    }
}
</script>

<style scoped>

</style>
