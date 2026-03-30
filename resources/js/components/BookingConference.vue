<template>

    <div class="flex flex-center">
    <q-btn
        push
           icon="alarm"
           :label="'Бронь конференц зала' + ((conference.time) ? ' | ' +conference.time : '')"
           class="bg-blue-8 text-white"
           size="13px"
           dense
           @click="dialog = true"
    >
    </q-btn>
    </div>

    <q-dialog v-model="dialog"  >

        <q-card style="width: 960px; max-width: 80vw;">

            <q-card-section v-if="errors.length > 0">
                <q-banner inline-actions class="text-white bg-pink-5" v-for="error in errors" :key="errors.indexOf(error)">
                     <span v-for="(item, index) in error" :key="index">
                        {{ item[0] }}
                     <br>
                        </span>
                </q-banner>
            </q-card-section>

            <q-card-section class="row items-center q-pb-none">
                <div class="text-h6">Бронирование конференц зала</div>
                <q-space/>
                <q-btn icon="close" flat round dense v-close-popup/>
            </q-card-section>

            <q-card-section style="max-height: 65vh" class="scroll ">
                <div class="q-py-md flex items-center justify-between">
                    <div class="flex column">
                        <q-btn color="primary" flat>Дата</q-btn>
                        <q-date v-model="selected.date" color="primary" label="fd"/>
                    </div>
                    <div class="flex column">
                        <q-btn color="primary" flat>Начало</q-btn>
                        <q-time
                            v-model="selected.start"
                            format24h
                            color="primary"
                        />
                    </div>
                    <div class="flex column">
                        <q-btn color="primary" flat>Конец</q-btn>
                        <q-time
                            v-model="selected.end"
                            format24h
                            color="primary"
                        />
                    </div>
                </div>

                <div class="q-py-md q-gutter-md flex items-center justify-between">
                    <q-select v-model="selected.room" :options="rooms" label="Место проведение" class="col"/>
                    <select-department  v-model="department" label="Структурное подразделение" class="col"/>
                </div>

                <div class="q-py-md" v-if="bookings.length > 0">
                    <span>Забронировано</span>
                    <q-banner dense class="bg-grey-3 q-mb-md" v-for="(item, i) in bookings" :key="i">
                        <template v-slot:avatar>
                            <q-icon name="schedule" color="primary"/>
                        </template>
                        {{ $moment.unix(item.date).format('YYYY-MM-DD') }} | с {{ item.time_start }} по {{
                            item.time_end
                        }}
                        | {{ item.room }}
                        <q-separator class="q-my-sm"/>
                        {{ (item.employee) ? item.employee.lastname + ' ' + item.employee.firstname : '-' }} | <span
                        v-if="item.department">{{ item.department.name }}</span>
                        <q-btn :loading="loading" round color="pink-5" v-if="editAccess || item.employee.id === user.employee.id" size="sm" icon="delete" style="float:right;"
                               @click="remove(item.id)">
                        </q-btn>
                    </q-banner>
                </div>
            </q-card-section>

            <q-card-actions align="right">
                <q-btn label="Забронировать" color="primary" icon="save" @click="store()" :loading="loading"/>
            </q-card-actions>

        </q-card>
    </q-dialog>

</template>

<script>
import Api from "@/utils/api";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";
import {mapGetters} from "vuex";

export default {
    components: {SelectDepartment},
    data() {
        return {
            department: null,
            conference: {
                time: ''
            },
            selected: {
                employee_id: null,
                start: null,
                end: null,
                date: null,
                room: 'Конференц-зал (6-этаж)',
            },
            editAccess: false,
            bookings: [],
            errors: [],
            departments: [],
            loading: false,
            dialog: false,
            rooms: [
                'Конференц-зал (6-этаж)'
            ],
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        })
    },

    methods: {

        handleDateClick() {

        },

        async getTodayBooking() {
             Api.post('booking/conference/today').then(res => {
                this.bookings = res.data
            }).finally(() => {
                this.loading = false
            })
        },

        store(){
            this.selected.department_id = this.department
            this.loading = true
            this.errors = []
            Api.post('booking/conference/store', this.selected).then(() => {
                this.getTodayBooking()
                this.$emitter.emit('bookingConferenceStoreEvent')
                this.$socket.emit('main_data_channel')
                this.dialog = false
            }).catch((err) => {
                this.errors.push(err.response.data)
            }).finally(() => {
                this.loading = false
            })
        },

        remove(id) {
            this.loading = true
            Api.post('booking/' + id + '/conference/delete').then(() => {
                this.getTodayBooking()
                this.$emitter.emit('bookingConferenceStoreEvent')
                this.$socket.emit('main_data_channel')
            }).catch(() => {
                this.loading = false
            })
        },

        getLastTodayBooking() {
            this.conference.time = ''
            Api.post('booking/conference/today/last').then(res => {
                if (res.data.time_start) {
                    this.conference = {
                        time: res.data.time_start
                    }
                }
            })
        },


    },

    created() {
        this.getLastTodayBooking()
        this.getTodayBooking()
    },

    mounted() {
        let self = this
        this.sockets.subscribe("main_data_channel_update", function () {
            self.getTodayBooking()
        })
    }

}
</script>

<style scoped lang="scss">
.time {
    padding: 5px 10px;
    background: #393389;
    color: #fff;
    border-radius: 4px;
    margin-right: 10px;

    .time_value {
        font-size: 18px;
    }
}

.booking {
    margin-bottom: 10px;
}
</style>
