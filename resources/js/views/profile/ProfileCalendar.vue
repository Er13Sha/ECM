<template>
    <q-card bordered flat class="q-mb-lg q-pa-sm fullwidth-card" >

        <div class="list-actions text-right">
            <q-btn color="primary" @click="storeEvent">Сохранить</q-btn>
        </div>

        <div class="row q-pb-md q-gutter-md">
            <div class="col">
                <select-event-status v-model="selected.status" label="Тип события"/>
            </div>
            <div class="col">
                <upload-files v-model="selected.files"/>
            </div>
        </div>

        <div class="row q-pb-md q-gutter-md">
            <div class="col">
                <select-employee v-model="selected.employee" multiple label="Сотрудники" />
            </div>
        </div>

        <div class="row q-pb-md q-gutter-md">
            <div class="col">
                <q-input type="textarea" filled v-model="selected.text" multiple label="Текст" rows="4"/>
            </div>
        </div>

        <div class="flex flex-row  justify-between" v-if="updated">
            <FullCalendar ref="calendar" :options="calendarOptions" v-if="initCalendar" class="main-calendar"
                          style="width: 72%"/>

            <div class="q-pl-md">
                <q-time
                    v-model="selected.time"
                    format24h
                    color="primary"
                    style="width:20%;height: 380px;box-shadow: none"

                />

                <div class="dates_list q-pa-md">
                    <b>Выбранные даты</b>
                    <br>
                    <q-chip v-for="(date, index) in dates" :key="index" class="q-mr-sm q-mb-sm">
                        {{ date }}
                        <q-icon size="xs" round name="delete" color="red" class="cursor-pointer"
                                @click="removeDate(date)"/>
                    </q-chip>
                </div>
            </div>
        </div>

    </q-card>

    <q-dialog v-model="dialogEvent">
        <event-calendar-dialog :data="dateEvent"/>
    </q-dialog>

</template>

<script>
import '@fullcalendar/core/vdom'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import ruLocale from '@fullcalendar/core/locales/ru';

import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import SelectEventStatus from "@/components/form_components/SelectEventStatus.vue";
import UploadFiles from "@/components/form_components/UploadFiles.vue";
import EventCalendarDialog from '@/views/calendar/EventCalendarDialog.vue'

import Api from "@/utils/api";

export default {

    props: ['employeeData'],
    components: {
        FullCalendar,
        SelectEmployee,
        SelectEventStatus,
        UploadFiles,
        EventCalendarDialog
    },
    data() {
        return {
            dateEvent: [],
            initCalendar: true,
            calendarOptions: {
                plugins: [dayGridPlugin, interactionPlugin],
                initialView: 'dayGridMonth',
                locale: ruLocale,
                dateClick: this.handleDateClick,
                eventClick: this.handleEventClick,
                events: this.handleEventList,
                eventDisplay: 'block',
                eventTimeFormat: {
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false,
                }
            },
            selected: {
                status: {
                    id: 5,
                    name: 'Совещание'
                },
                employee: [JSON.parse(localStorage.getItem('employee')).id],
                files: [],
                dates: [],
                text: '',
                time: '',
            },
            dates: [],
            dialogEvent: false,
            updated: true,
        }
    },

    methods: {

        handleEventList: function (fetchInfo, successCallback, failureCallback) {
            failureCallback
            let self = this
            Api.post('event/get', {id: JSON.parse(localStorage.getItem('employee')).id}).then(response => {
                let events = [];
                if (response.data.length > 0) {
                    response.data.forEach(function (evt) {
                        events.push({
                            title: evt.title,
                            date: self.$moment(evt.date).format('YYYY-MM-DD HH:mm'),
                        });
                    });
                    successCallback(events);
                }
            })
        },
        //
        // setFiles() {
        //     this.selected.files = [
        //         ...this.selected.files
        //     ]
        // },
        //
        // getEmployees() {
        //     Api.post('employee/all', {filter: true}).then(response => {
        //         this.employees = response.data;
        //     })
        // },
        //
        // getEventStatuses() {
        //     Api.post('event/status/all').then(res => {
        //         this.statuses = res.data
        //     })
        // },
        //
        handleDateClick: function (arg) {
            this.updated = false
            this.dates.push(arg.dateStr);
            this.selected.dates = [...new Set(this.dates)]
            this.dates = [...new Set(this.dates)]
            this.updated = true
        },

        handleEventClick(arg) {
            let params = {
                date: this.$moment(arg.event.startStr).format('YYYY-MM-DD'),
                title: arg.event.title,
                id: JSON.parse(localStorage.getItem('employee')).id
            }
            Api.post('event/employee/get', params).then(response => {
                this.dialogEvent = true
                this.dateEvent = response.data
                this.dateEvent.datetime = this.$moment(arg.event.startStr).format('YYYY-MM-DD')
            });
        },

        removeDate(date) {
            this.selected.dates = this.selected.dates.filter(function (item) {
                return item !== date
            })
            this.dates = this.dates.filter(function (item) {
                return item !== date
            })
        },

        storeEvent() {

            let params = this.selected
            params.status_id = (this.selected.status) ? this.selected.status.name : null

            this.initCalendar = false
            const formData = new FormData();
            for (const i of Object.keys(this.selected.files)) {
                formData.append('files[]', this.selected.files[i])
            }
            formData.append('status', params.status_id)
            formData.append('text', params.text)
            formData.append('employee', params.employee)
            formData.append('dates', params.dates)
            formData.append('time', params.time)

            Api.post('event/store', formData, {headers: {'Content-Type': 'multipart/form-data'}}).then(() => {
                this.dates = []
                this.selected.files = []
                this.selected.employee = [JSON.parse(localStorage.getItem('employee')).id]
                this.initCalendar = true
                this.dialog2 = false
            }).finally(() => {
                this.initCalendar = true
            })
        },


    },

    mounted() {
        this.$emitter.on('updateEventDialog', () => {
            this.initCalendar = false
            setTimeout(() => {
                this.dialogEvent = false
                this.initCalendar = true
            }, 100)
        });
    }
}
</script>


<style lang="scss" scoped>


.main-calendar {
    max-height: calc(100vh - 160px);
}

.child1 {
    max-width: 62%;
    width: 100%;
}

.child2 {
    max-width: 35%;
    width: 100%;
}

.v-btn.file {
    margin-bottom: 10px;
}

.event-calendar {
    display: flex;
    justify-content: space-between;
}


</style>
