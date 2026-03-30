<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn color="light-blue-10" icon="add" round size="12px" @click="dialogAddItem = true"/>
        </div>
    </div>

    <q-card class="card_style q-pa-none " flat>
        <q-markup-table>
            <thead>
            <tr>
                <th class="text-left">Наименования</th>
                <th class="text-left">Дата загрузки</th>
                <th v-if="permission.includes('delete_sample')" class="text-left">Действие</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in items" :key="index">
                <template v-if="item.files">
                    <td>
                        <a :href="(item.files) ? item.files.file : ''" download style="color: #303030" target="_blank">
                            <div class="custom text-body2" style="cursor: pointer;">
                                <q-icon class="q-mr-2" name="description"/>
                                {{ item.name }}
                            </div>
                        </a>

                    </td>
                    <td>{{ $moment(item.created_at).format('YYYY-MM-DD HH:mm:ss') }}</td>
                    <td>
                        <q-btn v-if="permission.includes('delete_sample')" color="pink-5" icon="delete" round size="sm"
                               @click="removeDataDialog(item.id)"/>
                    </td>
                </template>
            </tr>
            </tbody>
        </q-markup-table>
    </q-card>

    <q-dialog v-model="dialogAddItem" transition-hide="rotate" transition-show="rotate">
        <sample-form/>
    </q-dialog>

    <q-dialog v-model="deleteDialog" size="xs">
        <q-card style="width: 600px">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-body1">Вы действительно хотите удалить запись?</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>
            <q-card-section>
                <q-btn :loading="loading" color="red" label="Удалить" @click="removeData"/>
            </q-card-section>
        </q-card>
    </q-dialog>


</template>


<script>

import {getSampleList, deleteSample} from "@/services/sample";
import SampleForm from "@/views/sample/SampleForm.vue";
import contentAccess from "@/utils/access";
import {mapGetters} from "vuex";

export default {
    components: {SampleForm},
    data() {
        return {
            items: [],
            search: '',

            item_id: null,
            dialogAddItem: false,
            deleteDialog: false,
            loading: false,

            permission: [],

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

        getList() {
            getSampleList(this.params).then((response) => {
                this.items = response
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        removeData() {
            this.loading = true
            deleteSample(this.item_id).then((response) => {
                this.getList()
            }).finally(() => {
                this.deleteDialog = false
                this.loading = false
            })
        },

        removeDataDialog(id) {
            this.deleteDialog = true
            this.item_id = id
        },


    },

    created() {
        this.getList()
    },

    mounted() {
        emitter.on('sample_dialog', () => {
            this.dialogAddItem = false
            this.getList()
        })
    }
}
</script>
