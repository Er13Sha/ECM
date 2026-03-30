<template>
    <q-select  v-model="item" :options="categories" option-value="id" option-label="name" label="Категория" />
</template>

<script>
import {getFeedCategory} from "@/services/feed";
import {ref} from "vue";

export default {


    setup() {
        const item = ref("");
        return { item };
    },

    data(){
        return{
            categories: [],
        }
    },

    methods: {
        async getCategory(){
            getFeedCategory().then((response) => {
                this.categories = response
            });
        }
    },

    created(){
        this.getCategory()
    }
}
</script>

