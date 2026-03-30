<template>
    <div class="list-actions text-right">
        <div class="q-py-md q-gutter-sm">
            <q-btn color="primary" icon="save" label="Сохранить" @click="updateData()" :loading="loading" v-if="id"/>
            <q-btn color="primary" icon="save" label="Сохранить" @click="storeData()" :loading="loading" v-else/>
        </div>
    </div>

    <q-card >
        <q-card-section>
            <q-banner inline-actions class="text-white bg-red q-mb-md" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>

            <div class="q-gutter-md">
                <q-input label="Наименование" v-model="item.name" outlined/>
                <q-input label="Кодовое наименование" v-model="item.guard_name" outlined v-if="!id"/>
                <q-select label="Доступы" v-model="item.permissions"
                          outlined multiple
                          :options="permissions"
                          use-chips
                          option-value="name"
                          option-label="name_ru"
                />

            </div>
        </q-card-section>

        <q-card-actions v-if="id" class="q-my-md">
            <q-space/>
            <q-btn label="Удалить" size="sm" icon="delete" color="red" @click="removeData()"/>
        </q-card-actions>
    </q-card>

</template>

<script>
import {storeRole, updateRole, getRole, deleteRole, listPermission} from "@/services/role";
import {getEmployeeNames} from "@/services/employee";

export default {

    props: ['id'],

    data() {
        return {
            errors: [],
            permissions: [],
            employees: [],

            item: {
                name: '',
                guard_name: '',
                permission: [],
            },

            showBanner: false,
            loading: false
        }
    },

    methods: {
        updateData() {
            this.loading = true
            this.showBanner = false
            updateRole(this.id, this.item).then(() => {
                this.$router.push('/role')
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        },

        storeData() {
            this.loading = true
            this.showBanner = false
            storeRole(this.item).then(() => {
                this.$router.push('/role')
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            }).finally(() => {
                this.loading = false
            })
        },

        getData() {
            getRole(this.id).then(res => {
                this.item = res
            })
        },

        getPermission(){
            listPermission().then(res => {
                this.permissions = res
            })
        },

        removeData() {
            deleteRole(this.id).then(() => {
                this.$router.push('/role')
            })
        },


    },

    created() {
        this.getPermission()
        if (this.id) {
            this.getData()
        }
    }
}
</script>
