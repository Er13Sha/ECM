<template>
    <q-card style="width: 1200px; max-width: 80vw;">
        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Отчет к Аппаратному совещанию</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 70vh" class="scroll">
            <div class="q-gutter-md row" style="align-items: flex-start">

                <q-banner class="col bg-grey-3">
                    <span class="text-body2">Выполненные задачи за прошедшую неделю</span>
                    <q-input type="textarea" rows="3" v-model="el.text" label="Описание" v-for="(el, i) in item.description_1" class="q-mb-sm">
                        <template v-slot:append v-if="i > 0 || id !== null">
                            <q-icon name="delete" color="red" @click="removeText('description_1', i)" class="cursor-pointer"/>
                        </template>
                    </q-input>
                    <br>
                    <q-btn icon="add" color="secondary" size="sm" @click="addText('description_1')"/>
                </q-banner>

                <q-banner class="col bg-grey-3">
                    <span class="text-body2">Задачи в работе на предстоящую неделю</span>
                    <q-input type="textarea" rows="3" v-model="el.text" label="Описание" v-for="(el, i) in item.description_2" class="q-mb-sm">
                        <template v-slot:append v-if="i > 0|| id !== null">
                            <q-icon name="delete" color="red" @click="removeText('description_2', i)" class="cursor-pointer"/>
                        </template>
                    </q-input>
                    <br>
                    <q-btn icon="add" color="secondary" size="sm" @click="addText('description_2')"/>
                </q-banner>

                <q-banner class="col bg-grey-3">
                    <span class="text-body2">Проблемные вопросы для обсуждения</span>
                    <q-input type="textarea" rows="3" v-model="el.text" label="Описание" v-for="(el, i) in item.description_3" class="q-mb-sm">
                        <template v-slot:append v-if="i > 0|| id !== null">
                            <q-icon name="delete" color="red" @click="removeText('description_3', i)" class="cursor-pointer"/>
                        </template>
                    </q-input>
                    <br>
                    <q-btn icon="add" color="secondary" size="sm" @click="addText('description_3')"/>
                </q-banner>

            </div>
        </q-card-section>

        <q-card-section>
            <q-space/>
            <div class="q-gutter-sm">
                <q-btn label="Сохранить" color="primary" @click="updateData" :loading="loading" v-if="id"/>
                <q-btn label="Сохранить" color="primary" @click="storeData" :loading="loading" v-else/>
            </div>
        </q-card-section>

    </q-card>
</template>

<script>
import {storeAgenda, getAgenda, updateAgenda} from "@/services/agenda";

export default {

    props: ['id'],

    data() {
        return {
            loading: false,

            item: {
                description_1: [
                    {text: '', category: 1}
                ],
                description_2: [
                    {text: '', category: 2}
                ],
                description_3: [
                    {text: '', category: 3}
                ]
            }
        }
    },

    methods: {

        getData(){
            this.item = {}
            getAgenda(this.id).then(res => {
                this.item.description_1 = []
                this.item.description_2 = []
                this.item.description_3 = []

                res.description.forEach(el => {
                    if(el.category_id === 1) {
                        this.item.description_1.push({
                            text: el.description, category: 1
                        })
                    }
                    if(el.category_id === 2) {
                        this.item.description_2.push({
                            text: el.description, category: 2
                        })
                    }
                    if(el.category_id === 3) {
                        this.item.description_3.push({
                            text: el.description, category: 3
                        })
                    }

                })
            })
        },


        addText(value) {
            if (value === 'description_1') {
                this.item.description_1.push({
                    text: '', category: 1
                })
            }
            else if (value === 'description_2') {
                this.item.description_2.push({
                    text: '', category: 2
                })
            }
            else if (value === 'description_3') {
                this.item.description_3.push({
                    text: '', category: 3
                })
            }
        },
        removeText(type, index){
            if (type === 'description_1') {
                if (index > -1) {
                    this.item.description_1.splice(index, 1);
                }
            }
            else if (type === 'description_2') {
                if (index > -1) {
                    this.item.description_2.splice(index, 1);
                }
            }
            else if (type === 'description_3') {
                if (index > -1) {
                    this.item.description_3.splice(index, 1);
                }
            }
        },

        storeData(){
            this.loading = true
            let formData = new FormData()

            let merge = [...this.item.description_1, ...this.item.description_2, ...this.item.description_3]
            formData.append('descriptions', JSON.stringify(merge))

            storeAgenda(formData).then((res) => {
                this.$emitter.emit('agenda_form_dialog')
            }).finally(() => {
                this.loading = false
            })
        },

        updateData(){
            this.loading = true
            let formData = new FormData()

            let merge = [...this.item.description_1, ...this.item.description_2, ...this.item.description_3]
            formData.append('descriptions', JSON.stringify(merge))

            updateAgenda(formData, this.id).then((res) => {
                this.$emitter.emit('agenda_form_dialog')
            }).finally(() => {
                this.loading = false
            })
        }
    },

    mounted(){
        if(this.id) {
            this.getData()
        }
    }
}
</script>

<style scoped>

</style>
