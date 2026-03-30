<template>
    <q-card style="width: 1200px; max-width: 80vw;">

        <q-card-section class="row items-center q-pb-none">
            <div class="text-h6">Новости/События</div>
            <q-space/>
            <q-btn icon="close" flat round dense v-close-popup/>
        </q-card-section>

        <q-card-section style="max-height: 60vh" class="scroll ">
            <div class="row q-gutter-md q-pb-md">
                <div class="col">
                    <select-feed-category v-model="item.category"/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <q-input filled label="Заголовок" v-model="item.title"/>
                </div>
            </div>

            <div class="row q-pb-md">
                <div class="col">
                    <text-editor :edit-text="item.text" v-model="item.text"/>
                </div>
            </div>

            <div class="row q-gutter-md q-pb-md">
                <div class="col">
                    <q-file filled label="Баннер" v-model="item.image" icon="image">
                        <template v-slot:prepend>
                            <q-icon name="image" @click.stop.prevent/>
                        </template>
                    </q-file>

                    <div v-if="typeof item.image === 'string' && item.image !== ''">
                        <q-img :src="item.image" width="200px" class="q-my-sm"></q-img>
                        <q-btn color="red" round size="sm" icon="delete" class="q-ml-sm"
                               @click="removeBanner(item.id)"></q-btn>
                    </div>
                </div>
                <div class="col">
                    <UploadFiles v-model="item.files"/>
                    <template v-if="item.files.length > 0">
                        <div v-for="file in item.files">
                            <q-icon size="12px" name="description"/>
                            <a :href="file.path" target="_blank">
                                <span>{{ file.name }}</span>
                            </a>
                            <q-btn flat round class="transparent q-ml-xs" icon="delete" size="sm" color="red"
                                   @click="removeFile(file.id)"></q-btn>
                        </div>
                    </template>
                </div>
            </div>
        </q-card-section>


        <q-card-section v-if="showBanner">
            <q-banner inline-actions class="text-white bg-red" id="main_banner">
                <div v-for="error in errors">
                    <div v-for="e in error">{{ e[0] }}</div>
                </div>
            </q-banner>
        </q-card-section>

        <q-card-section class="q-pa-xs">
            <div class="text-right flex">
                <q-toggle v-model="item.publish" label="Отображать"/>
                <q-toggle v-model="item.chat" label="Показывать чат"/>
                <q-toggle v-model="item.imageFull" label="Баннер на всю ширину"/>
                <q-toggle v-model="item.imageBack" label="Баннер на задний фон"/>
                <q-toggle v-model="item.imagePortrait" label="Баннер как фото сотрудника"/>
                <q-space/>
                <div class="q-gutter-sm">
                    <q-btn label="Сохранить" @click="storeData" color="primary" v-if="type === 'create'" :loading="loading"/>
                    <q-btn label="Сохранить" @click="saveData" color="primary" v-if="type === 'update'" :loading="loading"/>
                    <!--<q-btn label="Удалить" @click="removeDialog = true" color="red" v-if="type === 'update'"/>-->
                </div>
            </div>
        </q-card-section>

    </q-card>

    <q-dialog v-model="removeDialog">
        <q-card>
            <q-card-section class="row items-center q-pb-none">
                <div>Вы действительно хотите удалить запись?</div>
                <q-space/>
                <q-btn icon="close" flat round dense v-close-popup/>
            </q-card-section>

            <q-card-section>
                <q-btn label="Удалить" @click="removeData" color="red" v-if="type === 'update'"/>
            </q-card-section>
        </q-card>
    </q-dialog>
</template>

<script>

import {getFeedDetail, saveFeedDetail, storeFeed, removeFeedBanner, removeFeedFile} from "@/services/feed";
import TextEditor from "@/components/TextEditor.vue";
import SelectEmployee from "@/components/form_components/SelectEmployee.vue";
import SelectFeedCategory from "@/components/form_components/SelectFeedCategory.vue";
import UploadFiles from "@/components/form_components/UploadFiles.vue";
import UploadImage from "@/components/form_components/UploadImage.vue";

export default {
    props: ['id', 'type'],

    components: {
        UploadImage,
        SelectFeedCategory,
        SelectEmployee,
        TextEditor,
        UploadFiles,
    },

    data() {
        return {
            selected_employee: {},
            loaded: false,
            showBanner: false,
            errors: [],
            removeDialog: false,
            loading: false,
            item: {
                image: null,

                publish: true,
                chat: false,
                imageFull: false,
                imageBack: false,
                imagePortrait: false,

                category: {
                    id: 6,
                    name: 'Новости'
                },
                files: [],

                text: '',
                title: '',
                date: '',
            },
        }
    },

    methods: {

        removeData() {

        },

        removeBanner(id) {
            removeFeedBanner(id).then(() => {
                this.item.image = ''
            })
        },

        removeFile(file_id) {
            removeFeedFile(this.id, {file_id: file_id}).then(() => {
                this.item.files = this.item.files.filter(x => {
                    return x.id !== file_id;
                })
            })
        },

        saveData() {
            this.loading = true
            let params = this.item
            params.category_id = (params.category) ? params.category.id : null;

            const formData = new FormData()
            for (let [key, value] of Object.entries(params)) {
                formData.append(key, value)
            }

            for (let i = 0; i < this.item.files.length; i++) {
                formData.append('files[]', this.item.files[i])
            }

            saveFeedDetail(this.id, formData).then((response) => {
                this.getData()
                this.$socket.emit('live_feed_channel')
                this.$emitter.emit('live_feed_event');
            }).catch((reject) => {
                this.errors = reject
                this.showBanner = true
            }).finally(() => {
                this.loading = false
            });
        },

        storeData() {
            this.loading = true
            this.showBanner = false
            let params = this.item
            params.category_id = (params.category) ? params.category.id : null;

            const formData = new FormData()
            for (let [key, value] of Object.entries(params)) {
                formData.append(key, value)
            }

            for (let i = 0; i < this.item.files.length; i++) {
                formData.append('files[]', this.item.files[i])
            }

            storeFeed(formData).then((response) => {
                this.item = response
                this.$socket.emit('live_feed_channel')
                this.$emitter.emit('live_feed_event');
            }).catch((reject) => {
                this.errors = reject
                this.showBanner = true
            }).finally(() => {
                this.loading = false
            });
        },

        getData() {
            getFeedDetail(this.id).then((response) => {
                this.item = response
            }).catch((reject) => {
            }).finally(() => {
            });
        },

    },

    mounted() {
        if (this.type === 'update') {
            this.getData();
        }
    }

}
</script>

