<template>
    <q-file color="teal" filled v-model="item" label="Прикрепить файл" multiple >
        <template v-slot:prepend>
            <q-icon name="cloud_upload"/>
        </template>
    </q-file>
</template>

<script>
import { ref } from "vue";

export default {

    setup() {
        const item = ref("");
        return { item };
    },

    methods: {

    },


}
</script>

<style scoped>

</style>
