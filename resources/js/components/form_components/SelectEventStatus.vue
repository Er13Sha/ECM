<template>
    <q-select filled v-model="item" label="Тип события" clearable
              :options="items"
              :option-value="opt => opt.id"
              :option-label="opt => opt.name"
    />
</template>

<script>
import { ref } from "vue";
import Api from "@/utils/api";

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
             Api.post('event/status/all').then(res => {
                this.items = res.data

             })
        },

    },

    created(){
        this.getList()
    }
}
</script>

