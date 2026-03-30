<template>
    <q-card v-if="user && item" class="card_style q-pa-none transparent" flat>
        <div class="my-4">
            <div class="text-subtitle1"><b>{{ item.type }}</b></div>
            <span class="text-subtitle1"><b>{{ item.title }}</b></span>
            <br>
            <span class="text-body2"><span v-html="item.description"></span></span>
        </div>
        <q-btn
            v-if="(item.department_id === user.employee.department.id || permissions.includes('create_polling'))"
            class="q-mt-md" color="primary" label="Результаты"
            @click="showTotalResult"/>
        <q-separator class="q-my-md"/>

        <q-card-section v-if="item.theme === 'default' && !resultShow">
            <div class="col">
                <div v-for="(el, i) in items" :key="i" class="q-mb-md">
                    <div class="text-weight-bold">{{ i + 1 }}) <span v-html="el.title"></span></div>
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

                        <q-input
                            v-if="text.text"
                            v-model="text.type"
                            dense
                            label="Введите свой вариант"
                            style="width: 300px;margin-left: 30px"
                            @keyup="selectChoice2(el)"
                        />
                    </div>
                    <q-input
                        v-if="el.text"
                        v-model="el.variant"
                        class="q-mt-lg" dense
                        label="Введите текст" outlined
                        style="width: 400px;"/>
                </div>
            </div>
        </q-card-section>

        <q-card-section>
            <div v-if="answers.length > 0" class="col col-md-12 q-mt-sm">
                <div v-for="(el, i) in answers" :key="i" class="q-mb-sm">
                    <div class="text-weight-bold">{{ i + 1 }}) <span v-html="el.title"></span> </div>
                    <div v-for="(text, i) in el.variants" :key="i" style="margin-left: -10px; margin-bottom: -8px">
                        <q-radio
                            v-if="!text.text"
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

                        <q-radio
                            v-if="text.text"
                            v-model="el.selected"
                            :val="el.selected"
                            checked-icon="task_alt"
                            disable
                            size="sm"
                            unchecked-icon="panorama_fish_eye"
                        >
                            <template v-slot:default>
                                <span>{{ el.selected }}</span>
                            </template>
                        </q-radio>

                    </div>
                    <div v-if="el.text">{{ el.type }}</div>
                </div>
            </div>

        </q-card-section>

        <q-card-section v-if="showPoll && !resultShow" class="q-mt-none">
            <div class=" flex q-mt-none q-pt-none q-mb-md q-mr-md">
                <div class="q-gutter-sm">
                    <q-btn :label="'Проголосовать'" color="primary" @click="storeData"/>
                </div>
            </div>
        </q-card-section>

    </q-card>

    <q-dialog v-model="resultDialog">
        <q-card style="width: 100%; max-width: 800px;">
            <q-card-section>
                <div class="text-subtitle1">Результаты</div>

                <div v-if="findResult.length > 1">
                    <template v-for="text in findResult">
                        {{ text }}
                        <br>
                    </template>
                </div>
                <q-markup-table class="resultTable" dense flat separator="cell" wrap-cells>
                    <tbody>
                    <tr v-for="(el, index) in item.result" :key="index">
                        <template v-if="el.employee">
                            <td>
                                {{ index + 1 }}) {{ el.employee.fullname }}
                            </td>
                            <td>
                        <span style="font-size: 12px">{{
                                (el.employee.department) ? el.employee.department.name : ''
                            }}: </span>
                            </td>
                            <td>
                            <span v-if="el.data">
                              <span v-for="(res, r) in JSON.parse(el.data)" :key="r">
                                  <b>{{ r + 1 }}) </b> <span v-html="res.title" v-if="res"> </span>: <div><b>{{
                                      res.selected
                                  }}</b></div><br>
                              </span>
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

</template>

<script>
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';
import {storePollingChoice, getPollingCount} from "@/services/polling";

export default {
    props: ['id', 'item'],

    data() {
        return {
            showPoll: false,
            resultShow: false,
            resultDialog: false,
            refresh: false,
            result: [],
            items: [],
            answers: [],
            findResult: []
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
                this.$emitter.emit('PollingChoiceStore')
                this.resultShow = true
                this.getData()
            })
        },

        selectChoice2(el){
            this.items.map(item => {
                if(el.title === item.title){
                    let text = item.variants[item.variants.length - 1]
                    item.selected = text.type
                }
            })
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
        showResult() {
            if (this.refresh === false) {
                let json = JSON.parse(this.item.options)
                if (this.item.choices) {
                    this.resultShow = true
                    this.showResultDialog = true
                    this.result = JSON.parse(this.item.choices.data)
                    let correct = 0
                    this.result.map(el => {
                        if (json.length > 0) {
                            json.map(item => {
                                if (el.title === item.title) {
                                    item.selected = el.selected
                                    let formatted = item
                                    if (item.text === true) {
                                        item.selected = el.selected
                                        formatted = {
                                            correct: item.correct,
                                            text: item.text,
                                            type: el.selected,
                                            title: el.title
                                        }
                                    }

                                    this.answers.push(formatted)
                                    item.variants.map(variant => {
                                        if (variant.type === el.selected && variant.correct === true) {
                                            correct++
                                        }
                                    })
                                }
                            })
                        }
                    })

                    this.totalResult = (correct * 100) / this.item.quantity
                }
            }

        },

        getData() {
            if (this.item) {
                if (this.item.selected) {
                    this.resultShow = true
                }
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
                        json.map((el) => {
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
            }
        },

        showTotalResult() {
            this.findResult = []
            this.resultDialog = true
            let self = this
            setTimeout(() => {
                self.displayFrequency()
            }, 1000)
        },

        extractText(html) {
            let div = document.createElement('div');
            div.innerHTML = html;
            return div.textContent || div.innerText || "";
        },

        // Функция для подсчета частоты значений в 3 колонке таблицы
        countFrequency() {
            const rows = document.querySelectorAll('.resultTable tr');
            let questionsMap = {};

            rows.forEach(row => {
                // Получаем все вопросы и соответствующие ответы из третьей колонки
                const questionsAndAnswers = row.cells[2].querySelectorAll('span > b, span > div > b');

                for (let i = 0; i < questionsAndAnswers.length; i += 2) {
                    const question = questionsAndAnswers[i].textContent.trim();
                    const answer = questionsAndAnswers[i + 1].textContent.trim();

                    if (!questionsMap[question]) {
                        questionsMap[question] = {};
                    }

                    questionsMap[question][answer] = (questionsMap[question][answer] || 0) + 1;
                }
            });

            // Определение победителя для каждого вопроса
            let winners = {};
            for (let question in questionsMap) {
                let maxCount = 0;
                let maxAnswer = "";

                for (let answer in questionsMap[question]) {
                    if (questionsMap[question][answer] > maxCount) {
                        maxCount = questionsMap[question][answer];
                        maxAnswer = answer;
                    }
                }

                winners[question] = maxAnswer;
            }

            return winners;
        },

        // Функция для вывода результата в читаемом виде
        displayFrequency() {
            const winners = this.countFrequency();
            this.findResult.push("Больше всех по каждому вопросу:");

            Object.keys(winners).forEach(question => {
                this.findResult.push(`Вопрос: ${question}`);
                this.findResult.push(`  Больше всех: ${winners[question]}`);
            });
        },

    },

    created() {
        this.getData()
    }
}
</script>
