<template>
    <div class="row items-center justify-between q-mb-lg">
        <div class="text-body1">
            {{ $t('main.' + $route.name) }}
        </div>

        <div class="flex items-center q-gutter-md">
            <trust-create type="create"/>
        </div>
    </div>

    <q-card class="card_style q-pa-none" flat>
        <q-list bordered dense separator>
            <q-item
                v-for="(item, index) in items"
                :key="index"
                v-ripple
                :to="'/docs/trust/'+item"
                clickable>

                <q-item-section>
                    <div class="item flex items-center justify-between ">
                         <span>
                            <q-icon color="warning" name="folder" size="40px"/>
                            {{ item }}
                         </span>
                    </div>
                </q-item-section>

            </q-item>
        </q-list>
    </q-card>

</template>

<script>
import TrustCreate from "@/views/trust/TrustCreate.vue";
import {getTrustCatalog} from "@/services/trust";

export default {
    components: {TrustCreate},

    data() {
        return {
            items: []
        }
    },

    methods: {
        getCatalog() {
            getTrustCatalog().then((res) => {
                this.items = res
            })
        },
    },

    created() {
        this.getCatalog()
    }
}
</script>

<style scoped>

</style>
