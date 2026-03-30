<template>
    <div v-if="show && item.id === 42">
        <polling-risk :id="id" :item="item"/>
    </div>
    <div v-else-if="show && item.id === 43">
        <questionare-risk :id="id" :item="item"/>
    </div>
    <div v-else>
        <test-item v-if="show && item.type === 'Тест'" :id="id" :item="item"/>
        <polling-item v-if="show && item.type !== 'Тест'" :id="id" :item="item"/>
        <!--    <polling-multiple-item v-if="show && item.type !== 'Тест'" :id="id" :item="item"/>-->
        <polling-comment v-if="show && item.type !== 'Тест'" :id="id" />

    </div>
</template>

<script>
import {mapGetters} from "vuex";
import {getPollingData} from "@/services/polling";

import TestItem from './TestItem.vue'
import PollingItem from "./PollingItem.vue";
import PollingComment from "./PollingComment.vue";
import PollingMultipleItem from "./PollingMultipleItem.vue";
import PollingRisk from "./PollingRisk.vue";
import QuestionareRisk from "./QuestionareRisk.vue";
export default {
    props: ['id'],

    components: {
        PollingRisk,
        PollingComment,
        PollingItem,
        TestItem,
        PollingMultipleItem,
        QuestionareRisk
    },

    data() {
        return {
            item: {},
            show: false,
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
    },

    methods: {
        getData() {
            this.show = false
            getPollingData(this.id).then((res) => {
                this.item = res
                this.show = true
            })
        }
    },

    created() {
        this.getData()
    },

    mounted(){
        this.$emitter.on('PollingChoiceStore', () => {
            this.getData()
        })
    }
}
</script>
