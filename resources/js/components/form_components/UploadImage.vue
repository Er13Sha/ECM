<template>
    <q-file color="teal" filled v-model="item" label="Баннер">
        <template v-slot:prepend>
            <q-icon name="image"/>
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

}
</script>

<style scoped>

</style>
