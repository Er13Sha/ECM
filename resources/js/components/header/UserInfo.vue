<template>
    <div class="profile-btn flex flex-center" v-if="employee" >
        <q-btn dense flat>
            <div class="q-mr-sm flex column text-right">
                <span class="text-body2 text-capitalize">{{ employee ? employee.lastname + ' ' + employee.firstname : '' }}</span>
                <span class="text-caption" v-if="employee.profession">{{ employee.profession.name }}</span>
            </div>
            <q-avatar size="34px" class="q-ml-sm" v-if="employee.photo">
                <img :src="employee.photo"/>
            </q-avatar>
            <q-menu anchor="center middle"
                    self="center middle">
                <q-list style="min-width: 100px">
                    <q-item v-close-popup v-ripple avatar clickable to="/profile">
                        <q-item-section>Профиль</q-item-section>
                        <q-item-section class="q-pl-lg">
                            <q-icon name="person"/>
                        </q-item-section>
                    </q-item>
                    <q-item v-close-popup v-ripple avatar clickable @click="logout">
                        <q-item-section>Выйти</q-item-section>
                        <q-item-section class="q-pl-lg">
                            <q-icon name="logout"/>
                        </q-item-section>
                    </q-item>
                </q-list>
            </q-menu>
        </q-btn>
    </div>
</template>

<script>
export default {
   props: ['employee'],

    methods: {
       logout() {
           this.$store.dispatch('auth/signOut')
           this.$router.replace('/login')
       },
    }
}
</script>

<style scoped>

</style>
