<template>
    <q-list v-if="show" bordered class="rounded-borders text-white " padding style="height: calc(100vh - 100px)">

        <template v-for="(item, i) in items" v-if="items.length > 0" :key="i">

            <q-expansion-item
                v-if="item.expand"
                :caption="item.caption"
                :label="item.name"
                expand-separator
                icon="mail"
            >
                <template v-for="(child, c) in item.children" :key="c">
                    <router-link :to="child.link">
                        <q-item
                            v-ripple
                            active-class="main-menu-link"
                            class="q-mx-lg q-pa-sm"
                            clickable
                        >
                            <q-item-section avatar style="min-width: 30px">
                                <q-icon :color="child.color" :name="child.icon" size="xs"/>
                            </q-item-section>

                            <q-item-section>
                                <q-item-label style="font-size: 13px;">{{ child.name }}</q-item-label>
                                <q-item-label v-if="child.label" caption>{{ child.label }}</q-item-label>
                            </q-item-section>
                        </q-item>
                    </router-link>
                </template>
            </q-expansion-item>

            <router-link :to="item.link" v-if="!item.permission || item.permission && permissions.includes(item.permission)">
                <q-item
                    v-if="!item.expand"
                    v-ripple
                    :disabled="item.readonly"
                    active-class="my-menu-link"
                    clickable
                >
                    <q-item-section avatar>
                        <q-icon :name="item.icon" :style="'color:'+item.color"/>
                    </q-item-section>

                    <q-item-section>
                        <q-item-label>{{ item.name }}</q-item-label>
                        <q-item-label v-if="item.label" caption>{{ item.label }}</q-item-label>
                    </q-item-section>
                </q-item>
            </router-link>

        </template>

    </q-list>

    <div v-else class="text-center">
        <q-circular-progress
            class="q-my-lg"
            color="white"
            indeterminate
            rounded
            size="50px"
        />
    </div>

</template>

<script>
import {mapGetters} from 'vuex'
import section from "../constants/section";
import authUser from "@/utils/auth";
import PermissionService from '@/utils/access';

export default {

    components: {},

    data() {
        return {
            menu: section.items,
            items: [],
            show: false,
            employee: {},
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
        async getPermission() {
            this.show = true
            this.items = this.menu
        }
    },

    created() {
        authUser.getUser().then(res => {
            this.employee = res
            this.getPermission()
        });
    }
}
</script>
