<template>
    <q-btn color="light-blue-10" icon="add" round size="12px" @click="dialog = true"/>

    <q-dialog v-model="dialog">
        <trust-form type="create"/>
    </q-dialog>
</template>

<script>
import TrustForm from "@/views/trust/TrustForm.vue";

export default {
    components: {TrustForm},

    data(){
        return{
            dialog: false,
        }
    }
}
</script>

<style scoped>

</style>
