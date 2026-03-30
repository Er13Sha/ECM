<template>

    <q-card-section>
        <span class="text-subtitle1">Комментарий</span>

        <div class="q-gutter-md">
            <q-input filled v-model="item.comment" label="текст">
                <template v-slot:append>
                    <q-icon name="send" @click="storeData()" class="cursor-pointer"/>
                </template>
            </q-input>
        </div>
        <br>

        <div class="q-gutter-md ">
            <q-banner class="bg-indigo-1 " v-for="item in items" dense rounded>
                <div class="text-caption flex justify-between"><span>{{ (item.employee) ? item.employee.lastname + ' ' + item.employee.firstname : ''}}</span> <span>{{ item.created_at}}</span>
                </div>
                <div class="text-body2">
                    {{ item.comment}}
                </div>
            </q-banner>
        </div>
    </q-card-section>

</template>

<script>

import {getApplicationComment, storeApplicationComment} from "@/services/application";

export default {

    props: ['id'],
    data() {
        return {
            item: {
                comment: '',
            },
            items: [],
        }
    },

    methods: {
        getData() {
            getApplicationComment(this.id).then((res) => {
                this.items = res
            })
        },

        storeData(){
            storeApplicationComment(this.id, this.item).then(() => {
                this.getData()
            })
        }
    },

    created() {
        this.getData()
    }


}
</script>

<style scoped>

</style>
