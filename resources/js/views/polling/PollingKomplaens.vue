<template>

    <div v-for="(item, k) in items" :key="k" >
        <div class="text-weight-bold">
            {{ k + 1 + ') ' + item.text }}
        </div>
        <div class="flex column" v-if="!checked">
            <q-radio
                :val="el.value"
                v-model="item.variant"
                v-for="el in item.variants"
            >
                <template v-slot:default>
                    <div text-color="white" color="primary">
                        {{ el.value }}
                    </div>
                </template>
            </q-radio>
            <br>
            <br>
        </div>
    </div>

    <div class="text-right flex">
        <q-space/>
        <div class="q-gutter-sm">
            <q-btn label="Проголосовать" color="primary" @click="storeData" v-if="!checked" />
        </div>
    </div>


</template>

<script>
import {
    storePollingChoice,
    getPollingData,
} from "@/services/polling";
import contentAccess from "@/utils/access";

export default {

    props: ['data', 'polling_id'],

    data() {
        return {
            items: JSON.parse(this.data),
            item: {},
            checked: true,
        }
    },

    methods: {

        storeData() {

            this.items.forEach(item => {
                if(item.variant) {
                    storePollingChoice({
                        select: item.check,
                        data: item.variant,
                        polling_id: parseInt(this.polling_id)
                    }).then((res) => {
                        this.$emitter.emit('polling_komplaens');
                        this.checked = true
                    });
                }
            });
        },

        getData() {
            getPollingData(this.polling_id).then((res) => {
                if (res.selected === true) {
                    this.checked = true
                }else{
                    this.checked = false
                }
            })
        },

    },

    created() {
        this.getData()
    }
}
</script>

<style scoped>

</style>
