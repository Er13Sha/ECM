<template>
    <q-card class="q-mb-sm q-mt-sm" style="max-width: 330px">
        <q-card-section class="q-pa-sm">
            <div class="text-body2 flex justify-between">
                <div>
                    <div>
                        <b>#{{ item.id }}</b>
                    </div>
                    <div>
                        {{ (item.employee) ? item.employee.shortname : '' }}
                        {{ (item.employee && item.employee.cabinet) ? ' - ' + item.employee.cabinet + ' каб.' : '' }}
                    </div>
                    <div class="text-body3 q-mt-sm"><span v-html="item.text"></span></div>
                    <div v-if="item.files.length > 0" class="q-gutter-sm q-pa-sm">
                        <q-separator class="q-my-sm"/>
                        <template v-for="file in item.files">
                            <a :href="file.path" target="_blank" class="text-accent">
                                <span class="q-mt-sm" style="font-size: 12px">
                                    <q-icon name="description" size="xs"/>
                                    {{ file.name }}
                                </span>
                                <q-space />
                            </a>
                        </template>
                    </div>
                </div>
                <q-btn  v-if="permissions.includes('execute_application')" color="blue-grey-7" flat icon="edit"
                       size="sm"
                       style="height: 30px;position: absolute;right:0;top:0" @click="showData({id: item.id, type: 'update'})"/>
                <q-btn v-if="!permissions.includes('execute_application')" color="blue-grey-7" flat icon="visibility"
                       size="md"
                       style="height: 30px;position: absolute;right:0;top:0" @click="showData({id: item.id, type: 'show'})"/>
            </div>

            <q-separator class="q-my-sm"/>

            <div class="row ">
                <q-space/>
                <div class="col">
                    <q-chip size="12px">
                    <span v-if="!item.executor" @click="executorShow = true">
                        <q-icon name="person" size="xs"/>
                    </span>
                        <span v-else @click="executorShow = true">
                        {{ (item.executor) ? item.executor.shortname : '' }}
                    </span>
                    </q-chip>
                </div>

                <div class="col-auto text-grey text-caption row no-wrap items-center">
                    <q-icon class="q-mr-xs" name="schedule"/>
                    {{ $moment(item.date).format('YYYY-MM-DD HH:mm') }}
                </div>
            </div>

        </q-card-section>

        <q-separator :class="setColor(item.status_id)" class="q-pb-xs absolute-bottom"/>

    </q-card>

</template>

<script>

import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {

    props: ['item'],

    data() {
        return {
            executorShow: false,
            params: {},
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

        setColor(id) {
            let color = 'bg-blue-grey-1';
            if (id === 2) {
                color = 'bg-blue-2'
            } else if (id === 3) {
                color = 'bg-green-2'
            }
            return color;
        },

        showData(value) {
            if (!this.permissions.includes('execute_application')) {
                value.type = 'show'
            }
            this.$emitter.emit('application_dialog_item', value)
        },

    },
}
</script>
