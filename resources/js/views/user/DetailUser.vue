<template>
    <form-user :id="id" />
</template>

<script>
import FormUser from "./FormUser.vue";
export default {
    components: {FormUser},
    props: ['id']
}
</script>

<style scoped>

</style>
