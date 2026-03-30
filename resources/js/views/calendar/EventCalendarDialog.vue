<template>
    <q-card style="width: 600px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">{{ $moment(data.datetime).format('YYYY-MM-DD') }}</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll">

            <div v-for="(event, index) in data" :key="index" class="plate">
                <q-banner class="bg-grey-3">
                    <div class="text-right" style="float: right" v-if="event.employee_id === employee.id">
                        <q-btn round size="xs" color="red" @click="removeEvent(event.id)" icon="delete"/>
                    </div>
                    <b>{{ event.title }} </b>
                    <br>
                    Время: <b v-if="event.time">{{ event.time }} </b><b v-else>-</b>
                    <br>
                    Тема: <b v-if="event.text"> {{ event.text }}</b><b v-else>-</b>
                    <br>
                    <br>

                    <div v-if="event.employees.length > 0">
                        Сотрудники:
                        <br>
                        <q-chip square v-for="(item, i) in event.employees" :key="i">
                            {{ (item) ? item.lastname + ' ' + item.firstname : '' }}
                        </q-chip>
                    </div>

                    <br>

                    <div v-if="event.files.length > 0">
                        Материалы:
                        <br>
                        <a v-for="file in event.files" :key="file.id" :href="file.file" target="_blank" class="q-mr-sm q-mb-sm">
                            <q-badge v-if="file.file">
                                <q-icon name="description" size="sm"/>
                                {{ file.name }}
                            </q-badge>
                        </a>
                    </div>

                </q-banner>
                <br>
            </div>

        </q-card-section>
    </q-card>
</template>

<script>
// import authorization from "@/utils/Authorization";

import Api from "@/utils/api";
import {deleteEvent} from "@/services/calendar";

export default {

    props: ['data'],

    data() {
        return {
            dialog1: false,
            dialog2: false,
            editAccess: false,
            employee: JSON.parse(localStorage.getItem('employee')),
            statuses: [],
            selected: {},
            employees: []
        }
    },

    watch: {

        data: function () {
            this.selected = {}
        },

    },

    methods: {

        //
        // updateEvent(event_id) {
        //     Api.post('event/' + event_id + '/info/update', this.selected).then(() => {
        //         this.dialog2 = false
        //         Event.$emit('closeEventDialogEvent');
        //         Event.$emit('updateEventDialogEvent');
        //     })
        // },
        //
        removeEvent(event_id) {
            deleteEvent(event_id).then(() => {
                this.$emitter.emit('updateEventDialog');
            });
        },
        //
        // getEvent(event_id) {
        //     this.dialog2 = true
        //     this.selected = {}
        //     Api.post('event/' + event_id + '/info').then(res => {
        //         this.selected = {
        //             status: res.data.event.title,
        //             time: res.data.event.time,
        //             text: res.data.event.text,
        //             employee: res.data.employees,
        //             id: event_id
        //         }
        //     })
        // },

        getStatuses() {
            Api.post('event/status/all').then(res => {
                this.statuses = res.data
            })
        },

        getEmployees() {
            Api.post('employee/all', {filter: true}).then(res => {
                this.employees = res.data
            })
        }

    },

    created() {
        this.getStatuses()
        this.getEmployees()
    }


}
</script>

<style scoped lang="scss">
.events-wrapper {
    margin-top: 30px;

    .plate {
        padding: 10px;
        background: #bdffe142;
        margin: 10px 0;
        border-radius: 8px;
    }
}
</style>
