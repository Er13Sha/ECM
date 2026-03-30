<template>
    <div>
        <div class="text-subtitle1 q-mb-md">Оценка риска, связанного с процессом разработки и согласования внутренних нормативных документов Общества</div>

        <q-card class="q-mb-md">
            <q-card-section>
                1. Были ли в вашей практике факты несвоевременного согласования ваших нормативных документов, выносимых на утверждение уполномоченным органом Общества?
            </q-card-section>
            <q-card-actions align="right">
                <q-radio v-model="answers.q1" val="ДА" label="Да" />
                <q-radio v-model="answers.q1" val="НЕТ" label="Нет" />
            </q-card-actions>
        </q-card>

        <!-- Если ответ ДА -->
        <div v-if="answers.q1 === 'ДА'">
            <!-- Оценка по шкале -->
            <q-card class="q-mb-md">
                <q-card-section>
                    <p>Оцените причины нарушения сроков согласования проектов документов по 5-ти бальной шкале,
                        где 1- минимальная влияние параметра,
                        5 – максимальное влияние параметра
                    </p>

                    <q-item-label>Низкое качество подготовленного проекта документа</q-item-label>
                    <q-rating v-model="ratings.lowQuality" max="5" />

                    <q-item-label>Дефицит трудовых ресурсов</q-item-label>
                    <q-rating v-model="ratings.resourceDeficit" max="5" />

                    <q-item-label>Несоблюдение сроков согласования, установленных внутренними актами Общества, структурными подразделениями и/или руководящими лицами</q-item-label>
                    <q-rating v-model="ratings.missedDeadline" max="5" />

                    <q-input v-model="ratings.otherReason" label="Другие причины (указать)" />
                </q-card-section>
            </q-card>

            <!-- Оценка последствий -->
            <q-card class="q-mb-md">
                <q-card-section>
                    <p>Оцените последствия нарушения сроков согласования проектов документов по 5-ти бальной шкале, где 1 минимальная влияние параметра, 5 – максимальное влияние параметра:</p>

                    <q-item-label>Привело ли нарушение сроков утверждения документа к финансовым потерям или недополучению прибыли Общества</q-item-label>
                    <q-rating v-model="ratings.financialLoss" max="5" />

                    <q-item-label>Привело ли нарушение сроков утверждения документа к реализации репутационных рисков?</q-item-label>
                    <q-rating v-model="ratings.reputationRisk" max="5" />

                    <q-item-label>Привело ли нарушение сроков утверждения документа к несвоевременному исполнению плановых показателей?</q-item-label>
                    <q-rating v-model="ratings.missedTargets" max="5" />

                    <q-input v-model="ratings.otherConsequences" label="Другие последствия (указать и оценить по шкале)" />
                </q-card-section>
            </q-card>

            <!-- Предложения -->
            <q-card class="q-mb-md">
                <q-card-section>
                    <q-input v-model="proposals" label="Дайте предложения по мероприятиям для снижения данного риска" type="textarea" />
                </q-card-section>
            </q-card>
        </div>

        <q-btn label="Отправить" @click="submitForm" color="primary" v-if="!completed"/>

        <q-card v-if="allResults.length > 0 && (user.employee.department_id === 31 || user.employee.id === 1)" class="q-mt-md">
            <q-card-section>
                <div class="text-subtitle2">Все результаты сотрудников</div>
                <q-list bordered separator>
                    <q-item v-for="(result, index) in allResults" :key="index">
                        <q-item-section>
                            <p v-if="result.employee"><strong> {{ index + 1 }}) {{ result.employee.fullname }}</strong></p>
                            <p>Ответ на вопрос 1: {{ result.res.answers.q1 }}</p>
                            <div v-if="result.res.answers.q1 === 'ДА'">
                                <p><strong>Оценка причин:</strong></p>
                                <p>Низкое качество проекта: {{ result.res.ratings.lowQuality }}</p>
                                <p>Дефицит трудовых ресурсов: {{ result.res.ratings.resourceDeficit }}</p>
                                <p>Несоблюдение сроков: {{ result.res.ratings.missedDeadline }}</p>
                                <p>Другие причины: {{ result.res.ratings.otherReason }}</p>
                                <p><strong>Оценка последствий:</strong></p>
                                <p>Финансовые потери: {{ result.res.ratings.financialLoss }}</p>
                                <p>Репутационные риски: {{ result.res.ratings.reputationRisk }}</p>
                                <p>Несвоевременное исполнение планов: {{ result.res.ratings.missedTargets }}</p>
                                <p>Другие последствия: {{ result.res.ratings.otherConsequences }}</p>
                                <p><strong>Предложения:</strong> {{ result.res.proposals }}</p>
                            </div>
                        </q-item-section>
                    </q-item>
                </q-list>
            </q-card-section>
        </q-card>

    </div>
</template>

<script>
import {getPollingData, storePollingChoice} from "@/services/polling";
import {mapGetters} from "vuex";

export default {
    props: ['id'],

    data() {
        return {
            jsonResult: null,
            answers: {
                q1: ''
            },
            ratings: {
                lowQuality: null,
                resourceDeficit: null,
                missedDeadline: null,
                otherReason: '',
                financialLoss: null,
                reputationRisk: null,
                missedTargets: null,
                otherConsequences: ''
            },
            proposals: '',
            completed: false,
            allResults: []
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
    },

    methods: {
        submitForm() {
            const result = {
                answers: this.answers,
                ratings: this.ratings,
                proposals: this.proposals
            };

            this.jsonResult = JSON.stringify(result, null, 2);
            storePollingChoice({
                data: this.jsonResult,
                polling_id: parseInt(this.id)
            }).then(() => {
                this.$emitter.emit('PollingChoiceStore')
            })
        },

        getData(){
            getPollingData(this.id).then((res) => {
                if(res.choices){
                    this.completed = true
                    let result = JSON.parse(res.choices.data)
                    this.answers = result.answers
                    this.ratings = result.ratings
                    this.proposals = result.proposals
                }
                if(res.result.length > 0) {
                    let result = res.result

                    result.forEach(el => {
                        this.allResults.push({
                            employee: el.employee,
                            res: JSON.parse(el.data)
                        });
                    })
                }
            })
        },
    },
    created(){
        this.getData()
    }
}
</script>
