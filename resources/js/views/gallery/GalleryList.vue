<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md" >
            <q-btn color="light-blue-10" round icon="add" size="12px" @click="dialogShow = true" v-if="permissions.includes('create_gallery')" />
        </div>
    </div>

    <q-card class="card_style q-pa-none" flat>
        <q-list bordered dense separator>
            <template v-for="(item, index) in items" :key="index">
            <q-item  v-ripple :to="'/gallery/'+item.id+'/show'"
                     v-if="item.active === 1 || permissions.includes('create_gallery')"
                    clickable>
                <q-item-section>
                    <div class="item flex items-center justify-between">
                         <span>
                             <q-icon class="q-mr-sm" color="warning" name="folder" size="40px"/>{{ item.name }}
                         </span>
                        <!--                        <q-badge rounded color="black" label="3"/>-->
                    </div>
                </q-item-section>
            </q-item>
            </template>
        </q-list>
    </q-card>


    <q-dialog v-model="dialogShow">
        <q-card style="width: 1200px; max-width: 80vw;">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-h6">Заявка</div>
                <q-space/>
                <q-btn v-close-popup dense flat icon="close" round/>
            </q-card-section>
            <gallery-form :type="dialogType"/>
        </q-card>
    </q-dialog>
</template>

<script>


import {getGalleryList} from "@/services/gallery";
import GalleryForm from "@/views/gallery/GalleryForm.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {GalleryForm},
    data() {
        return {
            items: [],
            dialogShow: false,
            dialogType: 'create',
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
        getList() {
            getGalleryList(this.params).then((response) => {
                this.items = response
            })
        }
    },

    created() {
        this.getList()
    },

    mounted() {
        this.$emitter.on('gallery_form_dialog', () => {
            this.getList()
            this.dialogShow = false
        })
    }

}
</script>

<style scoped>

</style>
