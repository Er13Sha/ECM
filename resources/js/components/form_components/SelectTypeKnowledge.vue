<template>
    <q-select filled v-model="item" :options="items" option-value="id" :option-label="opt=> opt.name" label="Тип ВНД" />
</template>

<script>
import {getKnowledgeTypes} from "@/services/knowledge";
import {ref} from "vue";

export default {

    setup() {
        const item = ref("");
        return { item };
    },

    data(){
        return{
            items: [],
        }
    },

    methods: {
        async getList(){
            getKnowledgeTypes().then((response) => {
                this.items = response
            });
        }
    },

    created(){
        this.getList()
    }
}
</script>

