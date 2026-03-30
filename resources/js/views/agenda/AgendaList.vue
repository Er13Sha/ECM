<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div  class="flex items-center q-gutter-sm">
            <q-btn
                v-if="permissions.includes('read_agenda')"
                color="light-blue-10"
                round
                icon="add"
                size="12px"
                @click="dialogAdd = true"
            />
        </div>
    </div>

    <q-card flat >
        <q-list v-if="permissions.includes('read_agenda')" bordered class="rounded-borders">
            <q-expansion-item
                v-for="(item, i) in items"
                :key="i"
                :label="$moment.unix(item.date).format('YYYY-MM-DD')"
                :model-value="expansionShow" caption="Отчет к аппаратному совещанию"
                expand-separator
            >
                <div class="row  q-my-sm q-gutter-sm q-mb-lg q-px-md">
                    <div
                        v-if="showProtocol && (item.agenda.length > 0 && item.agenda[0] && item.agenda[0].protocol) && permissions.includes('create_agenda')">
                        <q-btn v-if="item.agenda[0].protocol" color="primary" icon="list" label="Протокольное поручение"
                               size="12px"
                               @click="showProtocolItem(item.agenda[0].protocol.id)"/>
                    </div>

                    <a v-if="item.agenda[0] && item.agenda[0].protocol && item.agenda[0].protocol.file && permissions.includes('create_agenda')"
                       :href="item.agenda[0].protocol.file"
                       class="text-dark"
                       target="_blank">
                        <q-btn color="success" icon="download" label="Скачать подписанный протокол" size="12px"/>
                    </a>

                    <q-btn v-if="permissions.includes('create_agenda')" color="positive" icon="text_snippet" label="Экспорт"
                           size="12px"
                           @click="exportData(item.date)"/>
                </div>

                <q-markup-table v-if="item.agenda.length > 0" :wrap-cells="true" class="agenda-table">
                    <thead>
                    <tr>
                        <th class="text-left"><span class="text-body2">Структурное подразделение</span></th>
                        <th class="text-left"><span
                            class="text-body2">Выполненные задачи за прошедшую неделю</span></th>
                        <th class="text-left"><span
                            class="text-body2">Задачи в работе на предстоящую неделю</span></th>
                        <th class="text-left"><span class="text-body2">Проблемные вопросы для обсуждения</span>
                        </th>
                        <th class="text-left"><span class="text-body2">Протокольное поручение</span></th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="(agenda, j) in item.agenda" :key="j">
                        <td :style="(agenda.parent === 1) ? 'background: #efe9ff;' : ''">
                            <q-btn v-if="agenda.employee.id === user.employee.id" class="q-mb-sm" color="primary" icon="edit"
                                   round
                                   size="sm" @click="editDialog(agenda.id)"/>
                            <br>
                            <span v-if="agenda.employee">
                                    <q-avatar class="q-mb-sm" size="36px">
                                        <img :src="agenda.employee.photo">
                                    </q-avatar>
                                    <div
                                        :style="((agenda.employee.profession) ? (agenda.employee.profession.id === 7 || agenda.employee.profession.id === 8 || agenda.employee.profession.id === 9 || agenda.employee.profession.id === 11 ||agenda.employee.profession.id === 13) : '') ? 'font-weight:600' : ''"
                                        class="text-body2">
                                        {{ agenda.employee.fullname }}
                                    </div>
                                </span>
                            <br>
                            <span class="text-overline" style="line-height: 2px">{{
                                    (agenda.employee) ? agenda.employee.profession.name : ''
                                }}</span>
                            <q-separator class="q-my-xs"/>
                            {{ (agenda.employee) ? agenda.employee.department.name : '' }}

                        </td>
                        <td style="background-color: rgba(186,255,172,0.26)!important;">
                            <div v-for="(row, j) in agenda.description" :key="j">
                                <template v-if="row.category_id === 1">
                                    <span v-html="row.description"/>
                                </template>
                            </div>
                        </td>
                        <td style="background-color: rgba(172,230,255,0.26)!important;">
                            <div v-for="(row, j) in agenda.description" :key="j" class="q-mb-md">
                                <template v-if="row.description && row.category_id === 2">
                                    <span v-html="row.description"/>
                                    <br>
                                    <q-btn v-if="row.description && agenda.employee.id === user.employee.id"
                                           dense
                                           flat
                                           icon="check_box_outline_blank"
                                           label="выполнено"
                                           @click="checkDescription(row.id)"
                                           size="sm">
                                    </q-btn>
                                </template>
                            </div>
                        </td>
                        <td style="background-color: rgba(255,248,172,0.26)!important;">
                            <div v-for="(row, j) in agenda.description" :key="j">
                                <template v-if="row.category_id === 3">
                                    <span v-html="row.description"/>
                                </template>
                            </div>
                        </td>
                        <td style="background-color: rgba(255,172,241,0.26)!important;">
                            <div v-for="(row, j) in agenda.description" v-if="permissions.includes('create_agenda')" :key="j">
                                <template v-if="row.category_id === 4">
                                    <span v-html="row.description"/>
                                </template>
                            </div>
                        </td>
                    </tr>
                    </tbody>
                </q-markup-table>
                <span v-else>Нет данных по этой дате</span>
            </q-expansion-item>
        </q-list>

    </q-card>

    <div class="flex justify-center q-my-md">
        <q-pagination
            v-if="totalPage > 1"
            v-model="page"
            :max="totalPage"
            :min="1"
            color="grey-8"
            direction-links
            @click="getList()"
        />
    </div>

    <q-dialog v-model="dialogAdd" persistent>
        <agenda-form :id="agenda_id"/>
    </q-dialog>

    <q-dialog v-model="dialogProtocol" persistent>
        <agenda-protocol-form :id="agenda_protocol_id"/>
    </q-dialog>

</template>

<script>
import {checkAgenda, getAgendaList} from "@/services/agenda";
import AgendaForm from "@/views/agenda/AgendaForm.vue";
import AgendaProtocolForm from "@/views/agenda/AgendaProtocolForm.vue";
import FileDownload from "js-file-download";
import Api from "@/utils/api";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {AgendaProtocolForm, AgendaForm},
    data() {
        return {
            items: [],
            params: {},
            showProtocol: true,
            dialogEdit: false,
            dialogAdd: false,
            dialogProtocol: false,
            expansionShow: false,

            agenda_id: null,
            agenda_protocol_id: null,

            totalPage: 1,
            page: 1,

            checked: false,
        }
    },

    watch: {
        dialogAdd(newQuestion, oldQuestion) {
            if (!newQuestion) {
                this.agenda_id = null
            }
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

        editDialog(id) {
            this.dialogAdd = true
            this.agenda_id = id
        },

        checkDescription(id) {
            checkAgenda({id: id}).then(() => {
                this.getList()
            })
        },

        async showProtocolItem(value) {
            this.agenda_protocol_id = value
            this.dialogProtocol = true
        },


        getList() {
            this.expansionShow = false
            this.params.page = this.page
            getAgendaList(this.params).then((res) => {
                this.items = res.data.data
                this.totalPage = res.data.pages
            })
        },

        exportData(date) {
            Api.get('export/agenda', {params: {date: date}, responseType: 'arraybuffer'}).then((res) => {
                FileDownload(res.data, 'Отчет к Аппаратному совещанию.xlsx')
            })
        },
    },

    created() {
        this.getList()
    },

    mounted() {
        this.$emitter.on('agenda_form_dialog', () => {
            this.agenda_id = null
            this.dialogAdd = false
            this.getList()
        })

    }

}
</script>

<style scoped>

</style>
