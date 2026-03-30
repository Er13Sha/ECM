<template>
    <q-card-section>
        <q-banner inline-actions class="text-white bg-red" id="main_banner" v-if="showBanner">
            <div v-for="error in errors">
                <span v-for="e in error">{{ e }}</span>
            </div>
        </q-banner>
    </q-card-section>

    <q-card-section>
        <div class="q-gutter-sm" v-if="type === 'create'">
            <q-btn label="Сохранить" color="primary" @click="storeData" :loading="loading"/>
            <q-chip class="bg-warning" v-if="loading" dark square>Загрузка больших файлов займет некоторое время!</q-chip>
        </div>
    </q-card-section>


    <q-card-section style="max-height: 70vh" class="scroll ">
        <div class="row q-pb-md">
            <div class="col">
                <q-select
                    filled
                    v-model="item.catalog"
                    :options="catalogs"
                    option-value="id"
                    option-label="name"
                    label="Раздел"
                    emit-value
                    map-options
                />
            </div>
            <q-btn :icon="(!showInput) ? 'add' : 'remove'" color="primary" @click="showInput = !showInput"/>
        </div>

        <div class="row q-pb-md" v-if="showInput">
            <div class="col">
                <q-input
                    filled
                    v-model="item.text"
                    label="Новый раздел *"
                />
            </div>
            <q-btn icon="add" color="primary" @click="addCatalog"/>
        </div>


        <div class="row q-pb-md">
            <div class="col">
                <q-file color="teal" multiple filled v-model="item.files" label="Файлы">
                    <template v-slot:prepend>
                        <q-icon name="cloud_upload"/>
                    </template>
                </q-file>
            </div>
        </div>

    </q-card-section>

</template>

<script>
import Api from "@/utils/api";
import {storeGallery} from "@/services/gallery";
import {Notify} from "quasar";

export default {

    props: ['type'],

    data() {
        return {
            showBanner: false,
            btnLoading: false,
            showInput: false,

            item: {},

            catalogs: [],
            errors: [],
            loading: false,
        }
    },

    methods: {

        getCatalog(){
            Api.post('gallery/catalog').then(res =>{
                this.catalogs = res.data
            })
        },

        addCatalog() {
            Api.post('gallery/catalog/store', {catalog: this.item.text}).then(res =>{
                this.item.catalog = res.data.id
                this.getCatalog()
                this.item.text = ''
            })
        },

        storeData() {
            this.showBanner = false
            this.loading = true
            const formData = new FormData();
            for (const i of Object.keys(this.item.files)) {
                formData.append('files[]', this.item.files[i])
            }

            for (let [key, value] of Object.entries(this.item)) {
                formData.append(key, value)
            }

            storeGallery(formData).then( () => {
                this.$emitter.emit('gallery_form_dialog')
                this.$router.push('/gallery')
                Notify.create({
                    message: 'Сохранено',
                    color: 'success'
                })
            }).catch(err => {
                Notify.create({
                    message: 'Ошибка',
                    color: 'red'
                })
                this.showBanner = true
                this.errors = err
            }).finally(() => {
                this.loading = false
            })
        },

    },

    mounted(){
        this.getCatalog()
    }
}
</script>

<style scoped>

</style>
