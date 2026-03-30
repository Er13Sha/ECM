<template>
    <q-card style="width: 1200px; max-width: 80vw;">
        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Протокольное поручение</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 80vh" class="scroll">
            <div class="row flex q-gutter-sm">
                <div class="col" style="width: 50%">
                    <div class="q-gutter-sm">

                        <div class="row q-gutter-sm">
                            <div class="col">
                                <q-file label="Загрузить подписанный протокол(Файл pdf)" color="teal" filled
                                        v-model="file">
                                    <template v-slot:append>
                                        <q-icon name="upload"/>
                                    </template>
                                </q-file>
                                <div class="q-gutter-sm q-pa-sm" v-if="item.file">
                                    <a target="_blank" :href="item.file">
                                        <q-badge class="q-mt-sm">
                                            <q-icon name="description" size="sm"/>
                                            Подписанный протокол(pdf) {{ $moment.unix(item.date).format('Y-MM-DD') }}
                                        </q-badge>
                                    </a>
                                </div>
                            </div>
                            <div class="col">
                                <select-employee
                                    v-model="item.manager"
                                    label="Менеджер"
                                    filled
                                    :filter="{manager: true}"
                                    clearable
                                />
                            </div>
                        </div>

                        <div class="row q-gutter-sm">
                            <div class="col">
                                <select-employee
                                    v-model="item.executor"
                                    label="Председательствовал" filled
                                    :filter="{ owner: true }"
                                    clearable
                                />
                            </div>
                        </div>

                        <div class="row q-gutter-sm">
                            <div class="col">
                                <select-employee
                                    v-model="item.present"
                                    label="Присутствовал"
                                    filled
                                    map-options
                                    :filter="{present: true}"
                                    multiple
                                    clearable
                                />
                            </div>
                        </div>

                        <div class="row q-gutter-sm">
                            <div class="col">
                                <select-employee
                                    v-model="item.absent"
                                    label="Отсутствовал"
                                    filled
                                    :filter="{absent: true}"
                                    multiple
                                    clearable
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col" style="width: 50%;">
                    <div class="row q-gutter-sm  flex-wrap">
                        <div v-for="(el, i) in messages" :key="i" class="col q-mb-sm" style="min-width: 49%;">
                            <q-input type="textarea" label="Поручение" filled v-model="el.description">
                                <template v-slot:append v-if="i > 0">
                                    <q-icon name="delete" color="red" class="cursor-pointer"
                                            size="xs"
                                            @click="removeMore(i)"/>
                                </template>
                            </q-input>
                            <select-employee v-model="el.employees" label="Ответственный" filled multiple/>
                        </div>
                    </div>
                    <q-btn
                        label="Добавить"
                        icon="add"
                        color="primary"
                        class="q-mt-sm"
                        size="11px"
                        @click="addMore()"/>
                </div>

            </div>

            <q-separator class="q-mt-lg"/>
            <div class="row" v-if="showProtocol && item.protocol_file">
                <iframe
                    :src="item.protocol_file"
                    style="width: 100%;height: calc(100vh + 24vh)"
                />
            </div>

        </q-card-section>


        <q-card-actions>
            <q-banner inline-actions class="text-white bg-red" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>

            <q-space/>
            <q-btn color="success" label="Сохранить" @click="storeData" :loading="loading"/>
        </q-card-actions>
    </q-card>

</template>

<script>

import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import {getAgendaProtocol, storeAgendaProtocol} from "@/services/agenda";
import {Notify} from "quasar";

export default {

    props: ['id'],

    components: {SelectEmployee},

    data() {
        return {
            showProtocol: false,
            showBanner: false,
            loading: false,

            errors: [],
            messages: [
                {
                    description: '',
                    employees: null,
                }
            ],
            file: null,

            item: {
                manager: 42,
                executor: 124,
                present: [],
                absent: []
            }
        }
    },

    methods: {
        storeData() {

            let messages_filter = []

            this.messages.map(mess => {
                if (mess.employees != null) {
                    messages_filter.push({
                        description: mess.description,
                        employees: JSON.stringify(mess.employees)
                    })
                }
            });

            let present_employees_arr = this.item.present
            let absent_employees_arr = this.item.absent

            let params = {
                date: this.item.date,
                messages: JSON.stringify(messages_filter),
                executor: this.item.executor,
                present_employees: JSON.stringify(present_employees_arr),
                absent_employees: JSON.stringify(absent_employees_arr),
                manager: this.item.manager,
                id: this.id,
                file: this.file
            }

            this.showBanner = false

            storeAgendaProtocol(params).then(res => {
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                });
                this.$emitter.emit('agenda_form_dialog')
                this.getData()
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject
            })

        },

        removeMore(id) {
            this.messages.splice(id, 1);
        },

        addMore() {
            this.messages.push({
                employees: null,
                description: ''
            })
        },

        getData() {
            this.loading = true
            this.showProtocol = false
            getAgendaProtocol(this.id, {date: this.date}).then(res => {
                this.item = res.protocol_data
                this.item.present = (res.protocol_data) ? JSON.parse(res.protocol_data.present_employee_ids) : null
                this.item.absent = (res.protocol_data) ? JSON.parse(res.protocol_data.absent_employee_ids) : null
                this.item.executor = 124
                if (!res.protocol_data.manager) {
                    this.item.manager = 42
                }
                if (res.protocol.length > 0) {
                    this.messages = res.protocol
                }
                this.loading = false
                this.showProtocol = true
            })
        }
    },

    created() {
        this.getData()
    }
}
</script>

<style scoped>

</style>
