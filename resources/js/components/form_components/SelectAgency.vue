<template>
    <q-select filled v-model="item" label="Орган утверждения" clearable
             :options="items"
              :option-value="opt => opt.name"
              :option-label="opt => opt.name"
    />
</template>

<script>
import {getKnowledgeAgency} from "@/services/knowledge";
import { ref } from "vue";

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
              getKnowledgeAgency().then((response) => {
                this.items = response
             });
        },

    },

    created(){
        this.getList()
    }
}
</script>

