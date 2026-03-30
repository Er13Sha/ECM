<template>
    <q-card v-if="user" class="card_style q-pa-none transparent" flat>

        <q-card-section class="scroll " style="max-height: 60vh">
            <div class="my-4">
                <div class="text-subtitle1"><b>{{ item.type }}</b></div>
                <span class="text-subtitle1"><b>{{ item.title }}</b></span>
                <br>
                <span class="text-body2"><span v-html="item.description"></span></span>

                <q-space/>
                <q-btn
                    v-if="permissions.includes('create_polling') || item.department_id === user.employee.department.id"
                    class="q-mt-md" color="primary" label="Результаты тестирования"
                    @click="resultDialog = true"/>
            </div>
        </q-card-section>

        <q-card-section>
            <div class="row" >
              <template v-if="item.id === 36 || item.id === 350003">
                <div
                    v-if="((item.choices && item.choices.attempt > 0) && !refresh && totalResult < 80 && items.length > 0)"
                    class="col col-md-12 q-mb-md">
                    <q-btn class="bg-secondary text-white" flat label="Пройти тест заново" @click="refreshData"/>
                </div>

                <div v-if="result.length > 0 && item.type === 'Тест'" class="col col-md-12 text-body1">
                    <span class="q-mr-sm">Общий результат - <b>{{ totalResult.toFixed(2) }}%</b></span>
                    <span v-if="totalResult > 0">
                        <span v-if="totalResult >= 80" class="text-green">(Пройден)</span>
                        <span v-else class="text-red-4">(Не пройден)</span>
                    </span>
                    <div v-if="item.type === 'Тест' && totalResult < 80">Количество попыток - <b>{{
                            item.choices.attempt
                        }}</b>
                    </div>
                </div>
              </template>

              <template v-else>
                <div
                    v-if="((item.choices && item.choices.attempt > 0) && !refresh && totalResult < 60 && items.length > 0)"
                    class="col col-md-12 q-mb-md">
                  <q-btn class="bg-secondary text-white" flat label="Пройти тест заново" @click="refreshData"/>
                </div>

                <div v-if="result.length > 0 && item.type === 'Тест'" class="col col-md-12 text-body1">
                  <span class="q-mr-sm">Общий результат - <b>{{ totalResult.toFixed(2) }}%</b></span>
                  <span v-if="totalResult > 0">
                        <span v-if="totalResult >= 60" class="text-green">(Пройден)</span>
                        <span v-else class="text-red-4">(Не пройден)</span>
                    </span>
                  <div v-if="item.type === 'Тест' && totalResult < 60">Количество попыток - <b>{{
                      item.choices.attempt
                    }}</b>
                  </div>
                </div>
              </template>


              <div v-if="items.length > 0" class="col col-md-12 q-mt-sm">
                    <div v-for="(el, i) in answers" :key="i" class="q-mb-sm">
                        <div class="text-weight-bold">{{ i + 1 }}) {{ el.title }}</div>
                        <div v-for="(text, i) in el.variants" :key="i" style="margin-left: -10px; margin-bottom: -8px">
                            <q-radio
                                v-model="el.selected"
                                :val="text.type"
                                checked-icon="task_alt"
                                disable
                                size="sm"
                                unchecked-icon="panorama_fish_eye"
                            >
                                <template v-slot:default>
                                    <span>{{ text.type }}</span>
                                </template>
                            </q-radio>
                        </div>
                    </div>
                </div>
            </div>
            <q-separator class="q-my-md"/>
        </q-card-section>

        <q-card-section>
            <div v-if="item.theme === 'default' && !resultShow" class="col">
                <div v-for="(el, i) in items" :key="i" class="q-mb-md">
                    <div class="text-weight-bold">{{ i + 1 }}) {{ el.title }}</div>
                    <div v-for="(text, i) in el.variants" :key="i" style="margin-left: -10px; margin-bottom: -8px">
                        <q-radio
                            v-model="el.selected"
                            :val="text.type"
                            size="xs"
                            @click="selectChoice()"
                        >
                            <template v-slot:default>
                                <span>{{ text.type }}</span>
                            </template>
                        </q-radio>
                    </div>
                    <q-input
                        v-if="el.text"
                        v-model="el.variant"
                        class="q-mt-lg text-capitalize" dense
                        label="ФИО сотрудника" outlined
                        style="width: 400px;"/>
                </div>
            </div>
        </q-card-section>

        <q-card-section v-if="showPoll && !resultShow" class="q-mt-none">
            <div class="text-right flex q-mt-none q-pt-none fixed-bottom right q-mb-md q-mr-md">
                <q-space/>
                <div class="q-gutter-sm">
                    <q-btn :label="item.type === 'Тест' ? 'Завершить тестирование' : 'Проголосовать'" color="primary"
                           @click="storeData"/>
                </div>
            </div>
        </q-card-section>

    </q-card>

    <q-dialog v-if="item" v-model="resultDialog">
        <q-card style="width: 100%; max-width: 800px;">

            <q-card-section>
                <div class="flex justify-between">
                    <div class="text-subtitle1">Результаты тестирования</div>
                    <q-btn color="green-5" icon="file_download" size="12px" @click="exportData">Экспорт</q-btn>
                </div>
            </q-card-section>

            <q-card-section class="scroll " style="max-height: 80vh">
                <q-markup-table dense flat separator="cell" wrap-cells v-if="item.id === 36">
                    <tbody>
                    <tr v-for="(el, index) in item.result" :key="index">
                        <template v-if="el.employee">
                            <td>
                                <span v-if="el.data">
                                    <template v-if="el.selected">
                                    <span :style="(el.selected < 80) ? 'color: red;' : ''">
                            <span v-if="el.employee">{{ index + 1 }}) {{ el.employee.fullname }} </span>
                                    </span>
                                    </template>
                                </span>
                            </td>
                            <td>
                                <span v-if="el.data">
                                    <template v-if="el.selected">
                    <span style="font-size: 12px"> <span :style="(el.selected < 80) ? 'color: red;' : ''">{{
                            (el.employee.department) ? el.employee.department.name : ''
                        }}: </span></span>
                                    </template>
                                </span>
                            </td>
                            <td style="width: 60px">
                                <span v-if="el.data" class="text-blue-grey-7 text-weight-bolder">
                                    <template v-if="el.selected">
                                        <span :style="(el.selected < 80) ? 'color: red;' : ''">{{
                                                el.selected
                                            }} %</span>
                                    </template>
                                </span>
                                <b v-else> - </b>
                            </td>

                            <td>
                              {{ el.created_at }}
                            </td>
                        </template>
                    </tr>
                    </tbody>
                </q-markup-table>

              <q-markup-table dense flat separator="cell" wrap-cells v-else>
                <tbody>
                <tr v-for="(el, index) in item.result" :key="index">
                  <template v-if="el.employee">
                    <td>
                                <span v-if="el.data">
                                    <template v-if="el.selected">
                                    <span :style="(el.selected < 60) ? 'color: red;' : ''">
                            <span v-if="el.employee">{{ index + 1 }}) {{ el.employee.fullname }} </span>
                                    </span>
                                    </template>
                                </span>
                    </td>
                    <td>
                                <span v-if="el.data">
                                    <template v-if="el.selected">
                    <span style="font-size: 12px"> <span :style="(el.selected < 60) ? 'color: red;' : ''">{{
                        (el.employee.department) ? el.employee.department.name : ''
                      }}: </span></span>
                                    </template>
                                </span>
                    </td>
                    <td style="width: 60px">
                                <span v-if="el.data" class="text-blue-grey-7 text-weight-bolder">
                                    <template v-if="el.selected">
                                        <span :style="(el.selected < 60) ? 'color: red;' : ''">{{
                                            el.selected
                                          }} %</span>
                                    </template>
                                </span>
                      <b v-else> - </b>
                    </td>
                  </template>
                </tr>
                </tbody>
              </q-markup-table>
            </q-card-section>
        </q-card>
    </q-dialog>

    <q-dialog v-if="resultShow && item.type === 'Тест'" v-model="showResultDialog">
        <q-card>
            <q-card-section>
                <div class="text-h6">Результат</div>
            </q-card-section>

            <q-card-section class="q-pt-none">
              <template v-if="item.id === 36">
                <div v-if="result.length > 0 && item.type === 'Тест'" class="col col-md-12 text-body1">
                    <span class="q-mr-sm">Общий результат - <b>{{ totalResult.toFixed(2) }}%</b></span>
                    <span v-if="totalResult > 0">
                        <span v-if="totalResult >= 80" class="text-green">(Пройден)</span>
                        <span v-else class="text-red-4">(Не пройден)</span>
                    </span>
                    <div v-if="item.type === 'Тест' && totalResult < 80">Количество попыток - <b>{{
                            item.choices.attempt
                        }}</b>
                    </div>

                    <div v-if="item.type === 'Тест' && totalResult < 80 && item.choices.attempt ===0 " class="q-mt-md">
                        Повторите
                        попытку позже
                    </div>
                </div>
              </template>
              <template v-else>
                <div v-if="result.length > 0 && item.type === 'Тест'" class="col col-md-12 text-body1">
                  <span class="q-mr-sm">Общий результат - <b>{{ totalResult.toFixed(2) }}%</b></span>
                  <span v-if="totalResult > 0">
                        <span v-if="totalResult >= 60" class="text-green">(Пройден)</span>
                        <span v-else class="text-red-4">(Не пройден)</span>
                    </span>
                  <div v-if="item.type === 'Тест' && totalResult < 60">Количество попыток - <b>{{
                      item.choices.attempt
                    }}</b>
                  </div>

                  <div v-if="item.type === 'Тест' && totalResult < 60 && item.choices.attempt ===0 " class="q-mt-md">
                    Повторите
                    попытку позже
                  </div>
                </div>
              </template>
            </q-card-section>

            <q-card-actions align="right">
                <q-btn v-close-popup color="primary" flat label="OK"/>
            </q-card-actions>
        </q-card>
    </q-dialog>

</template>

<script>
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';
import {storePollingChoice, updatePollingChoice} from "@/services/polling";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

export default {
    props: ['id', 'item'],

    data() {
        return {
            resultShow: false,
            resultDialog: false,
            showResultDialog: false,
            totalResult: 0,
            showPoll: false,
            refresh: false,
            answers: [],
            result: [],
            items: [],
            tableData: []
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

        exportData() {
            const ws = XLSX.utils.json_to_sheet(this.item.result.map((el, i) => ({
                Номер: el.employee ? `${i + 1}) ${el.employee.fullname}` : '',
                Отдел: el.employee ? (el.employee.department ? el.employee.department.name : '') : '',
                Процент: el.data && el.selected ? `${el.selected} %` : '-',
                Дата: el.created_at && el.created_at ? `${el.created_at} %` : '-'
            })));

            ws['!cols'] = [{ wch: 40 }, { wch: 80 }, { wch: 10 }];

            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Отчет');

            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });

            function s2ab(s) {
                const buf = new ArrayBuffer(s.length);
                const view = new Uint8Array(buf);
                for (let i = 0; i < s.length; i++) {
                    view[i] = s.charCodeAt(i) & 0xFF;
                }
                return buf;
            }

            saveAs(new Blob([s2ab(wbout)], { type: 'application/octet-stream' }), 'report.xlsx');
        },

        getCount() {
            // getPollingCount(this.id).then(res => {
            //     this.result = res
            // })
        },

        selectChoice() {
            let choices_count = 0
            this.items.map(el => {
                if (el.selected !== false) {
                    choices_count++
                }
            })
            if (choices_count >= this.items.length) {
                this.showPoll = true
            }
        },

        refreshData() {
            this.refresh = true
            this.resultShow = false
            this.result = []
            this.answers = []
            this.items = []
            this.totalResult = 0
            this.getData()
        },

        storeData() {
            let selected = []
            this.refresh = false
            this.items.map(el => {
                if (el.selected || el.variant) {
                    selected.push({
                        title: el.title,
                        selected: el.selected ? el.selected : el.variant
                    })
                }
            })
            storePollingChoice({
                select: this.checkType,
                data: JSON.stringify(selected),
                polling_id: parseInt(this.id)
            }).then(() => {
                this.resultShow = true
                this.answers = []
                this.result = []
                this.items = []
                this.getData()
                this.getCount()
                this.$emitter.emit('PollingChoiceStore')
            })
        },

        showResult() {
            if (this.refresh === false) {
                let json = JSON.parse(this.item.options)
                if (this.item.choices) {
                    this.resultShow = true
                    this.showResultDialog = true
                    this.result = JSON.parse(this.item.choices.data)
                    let correct = 0
                    this.result.map(el => {
                        json.map(item => {
                            if (el.title === item.title) {
                                item.selected = el.selected
                                this.answers.push(item)
                                item.variants.map(variant => {
                                    if (variant.type === el.selected && variant.correct === true) {
                                        correct++
                                    }
                                })
                            }
                        })
                    })

                    this.totalResult = (correct * 100) / this.item.quantity
                }
            }

        },

        getData() {
            if (this.item) {
                this.item.result.sort((a, b) => {
                    return a.department_id - b.department_id
                })

                let json = JSON.parse(this.item.options)

                if (this.item.type === 'Тест') {

                    if (this.item.randomize === 1) {
                        let randomize = json.sort(() => Math.random() - 0.5);
                        randomize.map((el, i) => {

                            if (this.item.quantity > 0) {
                                if (i < this.item.quantity) {
                                    el.selected = false
                                    el.variants = el.variants.sort(() => Math.random() - 0.5)
                                    this.items.push(el)
                                }
                            } else {
                                el.selected = false
                                el.variants = el.variants.sort(() => Math.random() - 0.5)
                                this.items.push(el)
                            }
                        })
                    } else {
                        json.map((el, i) => {
                            if (this.item.quantity > 0) {
                                if (i < this.item.quantity) {
                                    el.selected = false
                                    this.items.push(el)
                                }
                            }
                        })
                    }
                } else {
                    this.showPoll = true
                    if (json) {
                        json.map((el) => {
                            el.selected = false
                            this.items.push(el)
                        })
                    }
                }

                this.showResult()
                this.updateData()
            }
        },

        updateData() {
            updatePollingChoice({
                select: this.totalResult,
                polling_id: parseInt(this.id)
            })
        },

    },

    created() {
        this.getData()
    },

}
</script>
