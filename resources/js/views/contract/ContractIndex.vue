<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>
        <div class="flex items-center q-gutter-sm">
            <q-btn color="primary" size="12px" @click="exportExcel" rounded icon="file_download">Экспорт</q-btn>
            <q-btn color="light-blue-10" round icon="add" size="12px" @click="dialogAddItem = true" />
        </div>
    </div>

    <q-card class="card_style q-pa-none" flat>
        <q-list bordered dense separator>
            <q-item
                v-for="(item, index) in items"
                :key="index"
                v-ripple
                :to="'/docs/contract/'+item"
                clickable>

                <q-item-section>
                    <div class="item flex items-center justify-between ">
                         <span>
                            <q-icon color="warning" name="folder" size="40px"/>
                            {{ item }}
                         </span>
                    </div>
                </q-item-section>

            </q-item>
        </q-list>
    </q-card>

    <q-dialog v-model="dialogAddItem">
        <contract-form type="create"/>
    </q-dialog>

</template>

<script>
import FileDownload from "js-file-download";
import Api from "@/utils/api";
import {getContractCatalog} from "@/services/contract";
import ContractForm from "@/views/contract/ContractForm.vue";

export default {

    components: {ContractForm},

    data() {
        return{
            dialogAddItem: false,
            items: []
        }
    },

    methods: {
        getCatalog() {
            getContractCatalog().then((res) => {
                this.items = res
            })
        },

        exportExcel() {
            Api.get('export/docs/contract', {
                params: this.params,
                responseType: 'arraybuffer'
            }).then(response => {
                FileDownload(response.data, 'Договора.xlsx')
            })
        },
    },

    mounted() {
        this.$emitter.on('contract_form_dialog', () => {
            this.dialogAddItem = false
            this.getCatalog()
        });
    },

    created() {
        this.getCatalog()
    }
}
</script>

<style scoped>

</style>
