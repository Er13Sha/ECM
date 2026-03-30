<template>

    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1" >
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <q-btn color="light-blue-10" round icon="add" size="12px" @click="dialogAddItem = true" />
        </div>
    </div>

    <q-card flat class="card_style q-pa-none">
        <q-list bordered separator dense>
            <q-item clickable v-ripple v-for="(item, index) in items" :key="index"
                    :to="'/docs/learning/'+item.id+'/show'">
                <q-item-section>
                    <div class="item flex items-center justify-between ">
                         <span>
                             <q-icon name="folder" size="40px" color="warning"/>  {{ item.name }}
                         </span>
                        <q-badge rounded color="primary" :label="item.learning_material.length"/>
                    </div>
                </q-item-section>
            </q-item>
        </q-list>
    </q-card>

    <q-dialog v-model="dialogAddItem" transition-show="rotate" transition-hide="rotate">
        <learning-form :catalog="catalog"/>
    </q-dialog>

</template>

<script>


import {getLearningCatalog} from "@/services/learning";
import LearningForm from "@/views/learning/LearningForm.vue";
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {
    components: {LearningForm},
    data() {
        return {
            items: [],
            dialogAddItem: false,
            catalog: {}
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
            getLearningCatalog().then((response) => {
                this.items = response
            }).catch((reject) => {
            })
        }
    },

    created() {
        this.getList()
    },

    mounted() {
        this.$emitter.on('learning_form_dialog', () => {
            this.getList()
            this.dialogAddItem = false
        })
    }

}
</script>

<style scoped>

</style>
