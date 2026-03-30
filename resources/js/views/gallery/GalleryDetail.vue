<template>

    <div v-if="show" class="q-pa-md row items-start q-gutter-md">
        <template v-for="(item, index) in items" :key="index">
        <q-card  class="my-card gallery-card" v-if="item.file">
            <img v-if="isImage(item.file) " :src="item.file" class="cursor-pointer" rel="group1"
                 @click="showImage(index, item.file)">
            <div class="video-container" v-if="!isImage(item.file)">
                <video
                    :src="item.file"
                    controls
                    controlsList="nodownload"
                    class="responsive-video"
                ></video>
            </div>
            <div class="absolute-bottom-right" v-if="permissions.includes('create_gallery')">
                <q-btn color="white" round size="sm" class="q-ma-xs" @click="removeDialog(item.id)">
                    <q-icon name="delete" color="red" />
                </q-btn>
            </div>
        </q-card>
        </template>
    </div>

    <vue-easy-lightbox
        :imgs="imgs"
        :index="index"
        :visible="visible"
        escDisabled
        moveDisabled
        scrollDisabled
        @hide="handleHide"
    ></vue-easy-lightbox>

    <q-dialog v-model="showRemoveDialog" size="xs">
        <q-card style="width: 600px">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-body1">Вы действительно хотите удалить документ полностью?</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>
            <q-card-section class="text-center">
                <q-btn color="pink-5" label="Да" @click="deleteItem"/>
            </q-card-section>
        </q-card>
    </q-dialog>

</template>

<script>

import {getGalleryData, deleteGallery} from "@/services/gallery";
import VueEasyLightbox from 'vue-easy-lightbox';
import PermissionService from '@/utils/access';
import {mapGetters} from "vuex";

export default {
    props: ['id'],

    components: {
        VueEasyLightbox
    },

    data() {
        return {
            showRemoveDialog: false,
            show: false,
            slide: 0,
            slide1: 1,
            fullscreen: false,
            items: [],
            items2: [],
            image: '',
            imageDialog: false,
            imgs: '',
            visible: false,
            index: 0,
            item_id: null,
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

        showImage(i, image) {
            this.visible = true
            this.imgs = this.items2
            this.index = i
        },
        handleHide() {
            this.visible = false
        },

        isImage(url) {
            return /\.(JPEG|PNG|JPG|jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
        },

        deleteItem(){
            deleteGallery(this.item_id).then(() => {
                this.getData()
                this.showRemoveDialog = false
            })
        },

        removeDialog(id){
          this.showRemoveDialog = true
          this.item_id = id
        },

        async getData() {
            await getGalleryData(this.id).then((response) => {
                this.items = response.gallery
                this.items2 = response.gallery.map(el => {
                    return el.file
                })
                emitter.emit('contentLoaded', false);
            }).finally(() => {
                this.show = true
            })
        },
    },

    created() {
        this.getData()
    }
}
</script>

<style scoped>
.video-container {
    position: relative;
    width: 100%;
    padding-top: 56.25%; /* Соотношение 16:9 */
    overflow: hidden;
}

.responsive-video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain; /* или 'cover' для обрезки */
}
</style>
