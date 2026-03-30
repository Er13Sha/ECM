<template>
    <div id="loginForm" class="bg-blue-grey-10 flex justify-center content-center column " style="height:100vh;">


        <q-card bordered class="q-pa-sm" flat style="width: 400px;">
            <q-card-section>

                <q-banner v-if="showBanner" class="text-white bg-red" dense inline-actions>
                    <span v-for="(error, i) in errors" :key="i">
                        <span v-for="(item, index) in error" :key="index">
                            {{ item }}
                            <br>
                        </span>
                    </span>
                </q-banner>

                <q-form class="q-gutter-md">
                    <q-input v-model="auth.username" :rules="rules" clearable dense label="Логин" name="username"
                             square
                             type="text" @keydown.enter="login">
                        <template v-slot:prepend>
                            <q-icon name="person"/>
                        </template>
                    </q-input>
                    <q-input v-model="auth.password" :type="(!isLock) ? 'password' : 'text'" autocomplete="new-password" clearable dense
                             label="Пароль" square @keydown.enter="login">
                        <template v-slot:prepend>
                            <q-icon name="lock"/>
                        </template>
                        <template v-slot:append>
                            <q-btn v-if="isLock" flat @click="isLock = false">
                                <q-icon name="visibility"/>
                            </q-btn>
                            <q-btn v-if="!isLock" flat @click="isLock = true">
                                <q-icon name="visibility_off"/>
                            </q-btn>
                        </template>
                    </q-input>
                </q-form>
            </q-card-section>

            <q-card-actions class="q-px-md">
                <q-btn :loading="loading" class="full-width" color="light-green-7" label="Войти" size="16px" unelevated
                       @click="login()"/>
            </q-card-actions>

            <q-card-section class="text-center q-pa-none">
                <p class="text-grey-6">Не зарегистрированы? Обратитесь в Департамент управления человеческими ресурсами
                    и документационного обеспечения</p>
            </q-card-section>

        </q-card>

    </div>

</template>

<script>
import {mapActions} from 'vuex';
import Api from "@/utils/api";

export default {

    data() {
        return {
            auth: {username: '', password: ''},
            user: {},
            errors: [],
            showBanner: false,
            show1: false,
            loading: false,
            isLock: false,
            rules: [val => val.length <= 25 || 'Максимум 25 символов']
        }
    },

    methods: {

        ...mapActions({
            signIn: 'auth/signIn',
        }),

        async login() {
            this.showBanner = false
            this.loading = true
            await this.signIn(this.auth).then(() => {
                this.$router.replace({
                    name: 'home'
                })
            }).catch(reject => {
                this.showBanner = true
                this.errors = reject.response.data.error
                if (!reject.response.data.error) {
                    this.errors = [['Подключение к базе не удалось! Попробуйте позже еще раз']]
                }
            }).finally(() => {
                this.loading = false
            })
        }

    },


}
</script>

<style lang="scss">

#loginForm {

}

</style>
