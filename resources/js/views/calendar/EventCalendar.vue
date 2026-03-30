<template>
    <div>
        <div class="list-actions text-right">
            <div class="q-pa-md q-gutter-sm">
                <q-btn color="primary" size="md" round icon="edit" v-if="access.create">
                </q-btn>
            </div>
        </div>

        <FullCalendar ref="calendar" :options="calendarOptions" v-if="initCalendar" class="main-calendar"/>

        <q-dialog v-model="dialogEvent">
            <event-calendar-dialog :data="dateEvent" />
        </q-dialog>
    </div>
</template>


<script>

import '@fullcalendar/core/vdom'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import ruLocale from '@fullcalendar/core/locales/ru';
import EventCalendarDialog from "@/views/calendar/EventCalendarDialog.vue";
import {getEventEmployeeAll, getEventAll} from "@/services/calendar";
import contentAccess from "@/utils/access";

export default {

    props: ['currentUser'],

    components: {
        EventCalendarDialog,
        FullCalendar,
    },

    data() {
        return {
            access: {
                create: contentAccess('calendar', 'create'),
                update: contentAccess('calendar', 'update'),
            },

            dateEvent: [],
            dateEvent2: [
            ],


            type: '',
            date: [],

            initCalendar: true,
            editAccess: true,
            dialogEvent: false,
            updated: false,

            plugins: [dayGridPlugin, interactionPlugin],
            calendarOptions: {
                plugins: [dayGridPlugin, interactionPlugin],
                displayEventTime: true,
                initialView: 'dayGridMonth',
                dateClick: this.handleDateClick,
                locale: ruLocale,
                selectable: true,
                editable: true,
                eventClick: this.handleEventClick,
                events: this.handleEventList,
                eventDisplay: 'block',
                eventTimeFormat: {
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false
                }
            }
        }
    },

    methods: {
        handleDateClick: function (arg) {
            this.date = arg.dateStr
        },

        async handleEventClick(arg) {
            let params = {
                date: this.$moment(arg.event.startStr).format('YYYY-MM-DD'),
                title: arg.event.title,
            }
            await getEventEmployeeAll(params).then(res => {
                this.dateEvent = res
                this.dateEvent.datetime = this.$moment(arg.event.startStr).format('YYYY-MM-DD')
            });

            this.dialogEvent = true

        },

        handleEventList: function (fetchInfo, successCallback, failureCallback) {
            failureCallback
            let self = this
            getEventAll({id: JSON.parse(localStorage.getItem('employee')).id}).then(res => {
                let events = [];
                if (res.length > 0) {
                    res.forEach(function (evt) {
                        events.push({
                            title: evt.title,
                            date: self.$moment(evt.date).format('YYYY-MM-DD HH:mm'),
                        });
                    });
                    successCallback(events);
                }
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

.events-wrapper {
    margin-top: 30px;

    .plate {
        padding: 10px;
        background: #fff0dd;
        margin: 10px 0;
        border-radius: 8px;
    }
}


.main-calendar {
    max-height: calc(100vh - 160px);
}

.v-btn.file {
    margin-bottom: 10px;
}

</style>
