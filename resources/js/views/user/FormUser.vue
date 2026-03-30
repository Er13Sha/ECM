<template>
    <div class="list-actions text-right">
        <div class="q-py-md q-gutter-sm">
            <q-btn color="secondary" icon="save" label="Сохранить" @click="updateData()" :loading="loading" v-if="id"/>
            <q-btn color="secondary" icon="save" label="Сохранить" @click="storeData()" :loading="loading" v-else/>
        </div>
    </div>

    <q-card>

        <q-card-section>
            <q-banner inline-actions class="text-white bg-red q-mb-md" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>

            <div class="q-gutter-md">
                <q-input label="Логин" v-model="item.name" outlined/>
                <q-input label="Email" v-model="item.email" outlined type="email"/>

                <q-input square clearable outlined v-model="item.password" :type="(!isLock) ? 'password' : 'text'"
                         autocomplete="new-password" label="Пароль">
                    <template v-slot:prepend>
                        <q-icon name="lock"/>
                    </template>
                    <template v-slot:append>
                        <q-btn flat>
                            <q-icon name="visibility" v-if="isLock" @click="isLock = false"/>
                            <q-icon name="visibility_off" v-if="!isLock" @click="isLock = true"/>
                        </q-btn>
                    </template>
                </q-input>

                <q-select label="Роли" v-model="item.role"
                          multiple
                          outlined
                          :options="roles"
                          option-value="name"
                          option-label="name"
                          map-options
                          emit-value
                />
            </div>
        </q-card-section>

    </q-card>
</template>

<script>

import {getUser, updateUser} from "@/services/user";
import { listRole } from "@/services/role";

export default {
    props: ['id'],

    data() {
        return {
            loading: false,
            showBanner: false,
            isLock: false,

            item: {},

            roles: [],
            errors: [],
        }
    },

    methods: {
        updateData() {
            this.loading = true
            this.showBanner = false
            updateUser(this.item, this.id).then(() => {
            }).finally(() => {
                this.loading = false
            })
        },

        getRoleData(){
            listRole().then(res => {
                this.roles = res
            })
        },

        getData() {
            getUser(this.id).then(res => {
                this.item = res
                this.item.role = res.roles.map(el => el.name)
            })
        }
    },

    created() {
        this.getRoleData()
        if (this.id) {
            this.getData()
        }
    }
}
</script>

<style scoped>

</style>
