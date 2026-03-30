<template>
    <q-btn
        color="primary"
        icon="info"
        label="Ссылки НПА"
        size="12px"
        rounded
        @click="dialog = true"
    />

    <q-dialog v-model="dialog" persistent>
        <q-card style="width: 960px; max-width: 80vw;">

            <q-card-section class="row items-center q-pb-none">
                <div class="text-h6">Ссылки НПА</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>

            <q-card-section v-if="permission.includes('create_knowledge')">
                <q-input v-model="npa.name" label="Наименование"/>
                <q-input v-model="npa.link" label="ссылка НПА"/>
                <div class="text-right q-mt-md">
                    <q-btn color="primary" icon="save" label="Добавить" @click="storeNPA()" ></q-btn>
                </div>
            </q-card-section>
            <q-card-section v-if="items.length > 0">
                <div v-for="(item, i) in items" :key="i" class="mb-2">
                    <q-separator class="q-my-sm"/>
                    <a :href="item.link" target="_blank" class="text-dark">{{ i + 1 }}) {{ item.name }}</a>
                    <q-btn v-if="permission.includes('create_knowledge')" class="q-ml-md" color="red" icon="delete" round size="xs"
                           @click="removeNPA(item.id)"/>
                </div>
            </q-card-section>
        </q-card>
    </q-dialog>
</template>

<script>
import Api from "@/utils/api";
import contentAccess from "@/utils/access";
import {mapGetters} from "vuex";

export default {

    data() {
        return {
            dialog: false,
            items: [],
            npa: {},
            employee: JSON.parse(localStorage.getItem('employee')),
            permission: []
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        })
    },

    watch: {
        user: function (val) {
            if (val) {
                val.permission.map(el => {
                    this.permission.push(el.name)
                })
            }
        }
    },

    methods: {

        getNPAList() {
            Api.post('npa/list').then(res => {
                this.items = res.data
            })
        },

        storeNPA() {
            Api.post('npa/store', this.npa).then(() => {
                this.getNPAList()
            })
        },

        removeNPA(id) {
            Api.post('npa/' + id + '/delete').then(() => {
                this.getNPAList()
            })
        }

    },

    mounted() {
        this.getNPAList();
    }
}
</script>

<style scoped>

</style>
