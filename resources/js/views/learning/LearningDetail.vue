<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1" style="max-width: 90%">
            {{ catalog.description }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn color="light-blue-10" round icon="add" size="12px" @click="dialogAddItem = true" />
        </div>
    </div>

    <q-markup-table v-if="items.length > 0" :wrap-cells="true"  cell flat dense>
        <thead>
        <tr>
            <th v-for="column in columns" class="text-left"><span class="text-subtitle2"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="item in items">
            <td class="text-left ">
                <a :href="item.file.file" target="_blank"><span class="text-body2 q-mr-xs" style="color: #303030">
                    <q-icon name="description"
                            size="sm"/> {{
                        (item.file) ? item.file.name : ''
                    }} </span></a>
            </td>
            <td class="text-left ">
                <div v-for="(af, i) in item.files" :key="i" class="q-mb-sm">
                    <q-icon name="description" size="xs"/>
                    <a :href="af.file" style="color: #303030" target="_blank">{{ af.name }}</a><br>
                </div>
            </td>
            <td class="text-left">
                    <q-checkbox
                        v-if="!item.file.checked"
                        v-model="item.file.checked"
                        label="Ознакомлен(а)"
                        @update:model-value="storeViewer(item.file.id)"/>
                    <q-chip v-else color="green-4" outline size="12px">Вы ознакомлены</q-chip>
            </td>
            <td class="text-left" style="width: 200px">
                <doc-viewers :employees="item.file.viewers"/>
            </td>
            <td>
                <q-btn v-if="permissions.includes('create_learning')" color="red" icon="delete" round size="xs"
                       @click="removeDataDialog(item.file.id)"/>
            </td>
        </tr>
        </tbody>
    </q-markup-table>

    <div v-if="id == 9" class="q-mt-md q-gutter-sm">
        <q-btn color="indigo-5" label="Пройти тестирование" size="12px" to="/polling/20/show"/>
    </div>

    <q-dialog v-model="dialogDeleteCatalog" size="xs">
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

    <q-dialog v-model="dialogAddItem" transition-hide="rotate" transition-show="rotate">
        <learning-form :catalog="catalog"/>
    </q-dialog>



</template>

<script>

import {getLearningCatalogDetail, removeLearning, storeLearningDetailViewer} from "@/services/learning";
import LearningForm from "@/views/learning/LearningForm.vue";
import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import DocViewers from "@/components/DocViewers.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {

    props: ['id'],

    components: {DocViewers, SelectEmployee, LearningForm},

    data() {
        return {
            items: [],
            catalog: [],
            columns: ['Наименование', 'Доп. файлы', 'Действие', '-', ''],

            dialogDeleteCatalog: false,
            dialogAddItem: false,
            showSelect: false,
            loading: false,

            item_id: null,
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        }
    },

    methods: {
        getList() {
            this.items = [];
            getLearningCatalogDetail(this.id).then((response) => {
                this.catalog = response.catalog
                this.items = response.files
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        storeViewer(id) {
            storeLearningDetailViewer({learning_id: id}).then((response) => {
                this.getList()
            }).catch((reject) => {
            }).finally(() => {
            });
        },

        removeDataDialog(id) {
            this.item_id = id
            this.dialogDeleteCatalog = true
        },

        removeData() {
            this.loading = true
            removeLearning(this.item_id).then(() => {
                this.dialogDeleteCatalog = false
                this.item_id = null
                this.getList()
            }).finally(() => {
                this.loading = false
            })
        },
    },

    created() {
        this.getList()
    },

    mounted() {
        this.$emitter.on('learning_form_dialog', () => {
            this.getList()
            this.dialogAddItem = false
        })
    }

}
</script>

<style scoped>

</style>
