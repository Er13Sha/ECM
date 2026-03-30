<template>
    <q-card class="document-card" :class="(dynamic_file && images.length > 0) ? 'fullwidth' : ''">

        <q-card-section class="row items-center q-pt-xs q-pl-sx q-pb-none ">
            <div class="text-caption q-pa-sm" style="max-width: 90%">{{ name }}</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>


        <q-card-section v-if="!load">
            <div style="display: flex;justify-content: space-between">

                <div v-if="dynamic_file" class="document-view"
                     :class="(dynamic_file && images.length > 0) ? 'fullwidth' : ''">
                    <div class="flex justify-between">
                        <h4 class="text-body1 q-mt-none q-mb-none">Динамическая версия(не утверждена)</h4>
                    </div>
                    <q-separator/>
                    <iframe :src="dynamic_file" class="document-wrap"/>
                </div>
                <span v-if="!dynamic_file && images.length === 0">Нет данных</span>

                <div v-if="images.length > 0" class="document-view"
                     :class="(dynamic_file && images.length > 0) ? 'fullwidth' : ''">
                    <div class="flex justify-between">
                        <h4 class="text-body1 q-mt-none q-mb-none">Статичная версия(утвержденная) </h4>
                    </div>

                    <q-separator/>
                    <div class="document-wrap">
                        <div v-for="(el, index) in images" :key="index"
                             :style="'background-image: url('+el + '); background-size: contain; background-repeat:no-repeat; height: 1180px '"
                             class="docs_image">
                        </div>
                    </div>
                </div>

            </div>

            <div v-if="images.length > 0" class="text-center">
                <q-checkbox @click="storeViewer()" v-model="checked" label="Ознакомлен" :disable="checked"/>
            </div>
        </q-card-section>

        <q-card-section class="q-gutter-lg flex justify-center" v-else>
            <q-spinner color="primary" size="3em"/>
        </q-card-section>

    </q-card>
</template>

<script>
import {getKnowledgeImage} from "@/services/knowledge";
import Api from "@/utils/api";

export default {

    props: ['id'],

    data() {
        return {
            images: [],
            dynamic_file: '',
            name: '',
            load: false,
            checked: false
        }
    },

    methods: {
        async getDocsImage() {
            this.load = true
            this.images = []
            getKnowledgeImage(this.id).then(res => {
                this.checked = res.data.viewed
                this.name = res.data.name
                if (res.data.path.length > 0 || res.data.dynamic_file) {
                    this.load = false
                }
                this.dynamic_file = (res.data.dynamic_file) ? res.data.dynamic_file : ''
                res.data.path.forEach(el => {
                    this.images.push(el.data)
                })
            }).finally(() => {
                if (!this.dynamic_file && this.images.length === 0) {
                    this.load = false
                }
            });
        },

        storeViewer() {
            Api.post('knowledge/viewer/store', {id: this.id}).then(() => {
                this.checked = true
                emitter.emit('contentLoaded', false);
            })
        },

    },

    created() {
        this.getDocsImage()
    }
}
</script>
