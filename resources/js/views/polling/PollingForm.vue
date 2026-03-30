<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Опросы/Голосования</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 60vh" class="scroll ">
            <div class="row q-pb-md" v-if="type === 'create' || type === 'update'">
                <div class="col">
                    <q-select filled label="Тип" v-model="item.type" :options="types" emit-value map-options/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <q-input filled label="Наименование" v-model="item.title"/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <text-editor :edit-text="item.description" v-model="item.description"/>
                </div>
            </div>
        </q-card-section>

        <q-card-section >
            <div class="row q-pb-md">
                <div class="col ">
                    <div v-for="(el, index) in answers" :key="index" class="q-mb-xl">
                        <q-input
                            :label="(item.type === 'Тест' ? 'Вопрос ' : 'Описание ')+(index + 1)"
                            v-model="el.title"
                            class="q-mb-sm"
                            type="textarea"
                            rows="2"
                            dense
                            outlined
                        >
                            <template v-slot:append>
                                <div class="flex column justify-between q-mt-md">
                                    <q-btn @click="removeAnswer(index)" color="red" size="xs" push>
                                        <q-icon name="close" size="xs"/>
                                    </q-btn>
                                </div>
                            </template>
                        </q-input>

                        <q-btn @click="addVariants(index)" push color="primary" size="sm" label="Добавить вариант"
                               class="q-mb-sm">
                            <q-icon name="add" size="xs"/>
                        </q-btn>

                        <q-checkbox @click="ownVariants(index, el.text)" push color="blue-grey-6" size="sm" label="Свой вариант" v-model="el.text"
                               class="q-mb-sm q-ml-md">
                        </q-checkbox>

                        <q-input dense v-for="(variant, va) in el.variants"
                                 :key="va"
                                 :label="(item.type === 'Тест' ? 'Ответ ' : 'Вариант ')+(va + 1)"
                                 v-model="variant.type"
                                 class="q-mb-xs"
                                 filled
                        >
                            <template v-slot:append>
                                <q-checkbox
                                    v-model="variant.text"
                                    indeterminate-icon="help"
                                    size="sm"
                                    class="q-mr-md"
                                    label="свой вариант"
                                    left-label
                                    style="font-size: 13px"
                                    v-if="item.type !== 'Тест'"
                                />
                                <q-checkbox
                                    v-model="variant.correct"
                                    indeterminate-icon="help"
                                    size="sm"
                                    class="q-mr-md"
                                    label="ответ"
                                    left-label
                                    style="font-size: 13px"
                                    v-if="item.type === 'Тест'"
                                />
                                <q-btn @click="removeVariants(va, index)" color="red" size="xs" round>
                                    <q-icon name="close" size="xs"/>
                                </q-btn>
                            </template>
                        </q-input>

                    </div>
                    <q-btn color="secondary" @click="addAnswer()">
                        Добавить
                        <q-icon name="add"/>
                    </q-btn>
                </div>
            </div>
        </q-card-section>

        <q-card-section>
            <q-banner inline-actions class="text-white bg-red" id="main_banner" v-if="showBanner">
                <div v-for="error in errors">
                    <span v-for="e in error">{{ e }}</span>
                </div>
            </q-banner>
        </q-card-section>
        <q-separator class="q-mb-md" />

        <q-card-actions>
            <q-toggle v-model="item.status" label="Отображать" />
            <select-department v-model="item.department_id" label="Владелец (Отображение результатов)" dense class="q-mx-md"/>

            <q-toggle v-model="item.randomize" label="Отображать рандомна" v-if="item.type === 'Тест'"/>
            <q-input v-model="item.quantity" label="Отображаемое количество" v-if="item.type === 'Тест'" dense
                     filled class="q-ml-md"/>
            <q-space/>
            <div class="q-gutter-sm">
                <q-btn label="Сохранить" @click="storeData" color="primary" v-if="type === 'create'"/>
                <q-btn label="Обновить" @click="updateData" color="primary" v-if="type === 'update'"/>
                <!--<q-btn label="Удалить" @click="removeDialog = true" color="red" v-if="type === 'update'"/>-->
            </div>
        </q-card-actions>

    </q-card>

</template>

<script>
import TextEditor from "@/components/TextEditor.vue";
import {storePolling, updatePolling, getPollingData} from "@/services/polling";
import SelectDepartment from "@/components/form_components/SelectDepartment.vue";

export default {
    components: {SelectDepartment, TextEditor},
    props: ['type', 'polling_id'],

    data() {
        return {
            removeDialog: false,
            showBanner: false,

            errors: [],
            answers: [],

            types: ['Голосования', 'Опрос', 'Тест', 'Анкета'],
            item: {
                type: 'Опрос',
                title: '',
                description: '',
                status: true,
                randomize: false,
                quantity: 0
            }
        }
    },

    methods: {

        addAnswer() {
            this.answers.push({
                text: false,
                title: '',
                variants: [],
            })
        },
        removeAnswer(i) {
            this.answers.splice(i, 1); // 2nd parameter means remove one item only
        },

        addVariants(index) {
            this.answers.map((el, i) => {
                if (i === index) {
                    el.variants.push({
                        type: '',
                        correct: false,
                        text: false
                    })
                }
            });
        },

        ownVariants(index, active){
            if(active) {
                this.answers.map((el, i) => {
                    if (i === index) {
                        el.text = true
                    }
                });
            }
        },

        removeVariants(i, j) {
            this.answers.map((el, index) => {
                if(j === index) {
                    el.variants.splice(i, 1);
                }
            });
        },

        storeData() {
            this.item.options = this.answers
            storePolling(this.item).then(() => {
                this.getData()
            })
        },

        updateData() {
            this.item.options = this.answers
            updatePolling(this.item, this.polling_id).then((response) => {
                this.getData()
            })
        },

        getData() {
            getPollingData(this.polling_id).then((res) => {
                this.item = res
                this.variants = JSON.parse(res.options)
                this.item.status = (res.status === 1)

                this.answers = JSON.parse(res.options)
                console.log(JSON.parse(res.options))
            })
        }
    },

    mounted() {
        if (this.type === 'update') {
            this.getData();
        }
    }
}
</script>

<style scoped>

</style>
