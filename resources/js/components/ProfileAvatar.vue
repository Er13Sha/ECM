<template>

    <q-card flat class="profile_photo q-py-sm flex items-center justify-center"
            style="cursor:pointer;" @click="dialog = true">
        <img :src="croppedImage" width="180" height="180"/>
        <q-btn color="red lighten-2" size="sm" label="Фото" icon-right="upload" class="full-width"/>
    </q-card>

    <q-dialog v-model="dialog">
        <q-card flat bordered style="max-width: 520px">
            <q-card-section class="text-h5 grey lighten-2">Фото</q-card-section>
            <q-card-section>
                <q-btn label="Удалить текущее фото" dense flat color="pink-5" class="q-mb-md" size="sm" @click="removeAvatar()" v-if="croppedImage"/>
                <q-space/>
                <q-file
                    label="Загрузить фото"
                    filled
                    v-model="file"
                    @update:model-value="uploadPhoto()"
                >
                    <template v-slot:prepend>
                        <q-icon name="photo"/>
                    </template>
                </q-file>
            </q-card-section>

            <q-card-section v-if="show">
                <div style="width:500px;height:500px">
                    <vue-cropper autoCrop :img="img" ref="cropper" centerBox fixed :fixedNumber="[1,1]"/>
                </div>
            </q-card-section>

            <q-card-section>
                <q-btn class="full-width" @click="getCropData()" label="Сохранить" color="primary"
                       v-if="img"
                       icon="camera"></q-btn>
            </q-card-section>

        </q-card>
    </q-dialog>


</template>

<script>
import 'vue-cropper/dist/index.css'
import {VueCropper} from "vue-cropper";
import Api from "@/utils/api";
import {Notify} from "quasar";

export default {

    props: ['getPhoto', 'setPhoto', 'id'],

    components: {
        VueCropper,
    },
    data() {
        return {
            dialog: false,
            img: '',
            file: null,
            croppedImage: '',
            show: false,
            defaultImage: ''
        }
    },

    methods: {


        storeAvatar(data){
            Api.post('/employee/' + this.id + '/avatar/store', {photo: data}, {headers: {'Content-Type': 'multipart/form-data'}}).then(() => {
                this.dialog = false
                this.$emitter.emit('profile_avatar')
                Notify.create({
                    message: 'Фото профиля успешно загружен',
                    color: 'success'
                })
            })
        },

        removeAvatar(){
            Api.post('/employee/' + this.id + '/avatar/remove').then(res => {
                this.dialog = false
                this.$emitter.emit('profile_avatar')
                Notify.create({
                    message: 'Фото профиля удалено',
                    color: 'success'
                })
            })
        },

        uploadPhoto() {
            this.show = true
            this.img = URL.createObjectURL(this.file);
        },

        getCropData() {
            this.$refs.cropper.getCropData(data => {
                this.croppedImage = data
                this.getPhoto(data);
                this.dialog = false
                this.storeAvatar(data)
            })
        }
    },

    mounted() {
        this.croppedImage = this.setPhoto
    }
}
</script>

<style lang="scss">


</style>
