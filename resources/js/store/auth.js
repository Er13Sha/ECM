import Api from "@/utils/api";
import { logout } from '@/services/user'
import router from '@/router/routes'
export default {
    namespaced: true,

    state: {
        token: null,
        user: null
    },

    getters: {

        authenticated(state) {
            return state.token
        },

        user(state) {
            return state.user
        },
    },

    mutations: {
        SET_TOKEN(state, token) {
            state.token = token
        },

        SET_USER(state, data) {
            state.user = data
        }
    },

    actions: {

         signOut({commit}) {
             logout().finally(() => {
                 commit('SET_TOKEN', null)
                 commit('SET_USER', null)
             })
        },

        async signIn({dispatch}, credentials) {
            let response = await Api.post('sanctum/login', credentials)
            dispatch('attempt', response.data.token)
        },

        async attempt({commit, state}, token) {
            if (token) {
                commit('SET_TOKEN', token)
            }

            if (!state.token) {
                return
            }

            try {
                const response = await Api.post('user')
                commit('SET_USER', response.data)
            } catch (e) {
                commit('SET_TOKEN', null)
                commit('SET_USER', null)
                router.push('login')
            }
        }
    }
}
