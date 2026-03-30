<template>
    <role-form :id="id"/>
</template>

<script>
import RoleForm from "./RoleForm.vue";

export default {
    props: ['id'],
    components: {RoleForm}
}
</script>
