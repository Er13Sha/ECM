<template>

    <div class="main-chat-item " style="clear: both;float: none">
        <q-separator class="q-my-md" color="grey-3" style="width: calc(100% + 40px); margin-left: -20px" v-if="messages.length > 0"/>

        <q-spinner-comment v-if="progress && feed_id === chat_feed_id" class="chat-progress" color="deep-purple" size="lg"/>
        <div :id="'feed_chat_'+feed_id" class="feed-chat q-mt-md q-mr-xl">
            <!--            <q-scroll-area :thumb-style="thumbStyle" :bar-style="barStyle" style="min-height:200px;height: 90%; "-->
            <!--                           ref="scrollAreaRef">-->
            <div class="row justify-center">
                <div style="width: 100%;">
                    <template v-for="(item, i) in messages" :key="i">
                        <template v-if="item.employee">
                            <div v-if="item.employee_id === user.employee.id" class="text-right ">
                                <q-chat-message
                                    :stamp="$moment(item.created_at).format('YYYY-MM-DD HH:MM')"
                                    :text="[item.message]"
                                    bg-color="green-1"
                                    sent
                                    text-color="black"
                                    text-html
                                />
                                <span v-if="item.employee.id === user.employee.id">
                                        <q-icon :color="(loading) ? 'secondary' : 'red'"
                                                :name="(loading) ? 'pending' : 'delete'"
                                                class="q-mr-md cursor-pointer" size="16px" style="margin-top: -48px;margin-right: -5px"/>
                                        <q-menu v-if="!loading" anchor="center middle" class="bg-red text-white"
                                                self="center middle">
                                          <q-list>
                                            <q-item v-close-popup clickable
                                                    style="min-width: 0; min-height: 0;padding: 4px 6px;">
                                              <q-item-section @click="deleteMessage(item.id)">Удалить</q-item-section>
                                            </q-item>
                                          </q-list>
                                        </q-menu>
                                    </span>
                            </div>

                            <q-chat-message
                                v-else
                                :avatar="(item.employee) ? item.employee.photo : ''"
                                :name="( item.employee ) ? item.employee.lastname + ' ' + item.employee.firstname : ''"
                                :stamp="$moment(item.created_at).format('YYYY-MM-DD HH:MM')"
                                :text="[item.message]"
                                bg-color="grey-1"
                                name-html
                                size="6"
                                text-color="black"
                                text-html
                            />
                        </template>
                    </template>
                </div>
            </div>
            <!--            </q-scroll-area>-->
        </div>
    </div>

    <q-separator class="q-my-md" color="grey-3" style="width: calc(100% + 40px); margin-left: -20px"/>

    <q-input v-model="params.message" :disable="(loading )" @keypress.enter="sendMessage()" bottom-slots class="q-py-none submit" filled label="Сообщение" dense
             rows="1"
             type="textarea">
        <template v-slot:append>
            <q-icon v-if="params.message !== ''" class="cursor-pointer" name="close"
                    @click="params.message = ''"/>
            <span style="position:relative;bottom: 10px">
                        <discord-picker
                            :value="params.message"
                            input
                            @update:value="params.message = $event" >
                      <q-icon color="blue-grey" name="add_reaction"/>
                        </discord-picker>
                    </span>
            <q-btn :loading="loading " dense flat icon="send" round @click="sendMessage()" class="q-ml-md"/>
        </template>

    </q-input>

</template>

<script>
import Api from "@/utils/api";
import {apiUrl} from "@/constants/config";
import {ref} from 'vue'
import DiscordPicker from 'vue3-discordpicker'
import {mapGetters} from "vuex";

export default {
    props: ['feed_id'],
    components: {
        DiscordPicker
    },

    data() {
        return {
            loading: false,
            progress: false,
            scrollAreaRef: null,
            messages: [],
            chat_feed_id: null,
            params: {
                message: ''
            },
        }
    },

    setup() {
        const position = ref(9999999)
        const scrollAreaRef = ref(null)

        return {
            position,
            scrollAreaRef,

            // scroll() {
            //     scrollAreaRef.value.setScrollPosition('vertical', position.value)
            //     position.value = 9999999
            // },

            thumbStyle: {
                right: '0px',
                borderRadius: '2px',
                backgroundColor: 'gray',
                width: '8px',
                opacity: 0.75
            },

            barStyle: {
                right: '2px',
                borderRadius: '9px',
                backgroundColor: 'gray',
                width: '4px',
                opacity: 0.2
            },

        }
    },

    computed: {
        ...mapGetters({
            authenticated: 'auth/authenticated',
            user: 'auth/user'
        })
    },

    methods: {

        beforeMessage() {
            this.progress = true
        },

        async getMessage() {
            this.beforeMessage()
            this.params.feed_id = this.feed_id
            Api.post(apiUrl + '/message/get/feed', this.params).then(response => {
                this.messages = response.data
            }).catch((e) => {
            }).finally(() => {
                this.progress = false
                this.loading = false
                emitter.emit('contentLoaded', false);
                // this.scroll()
            })
        },

        sendMessage() {
            this.loading = true
            if (this.params.message) {
                this.beforeMessage()
                Api.post(apiUrl + '/message/send/feed', this.params).then((res) => {
                    this.params.message = ''
                    this.$socket.emit('main_chat', res)
                    this.loading = false
                    this.chat_feed_id = this.feed_id
                    this.getMessage()
                })
            }
        },

        async deleteMessage(id) {
            this.loading = true
            await Api.post('message/delete/feed/' + id).then((res) => {
                this.$socket.emit('main_chat', res)
                this.loading = false
                this.getMessage()
            })
        },
    },

    mounted() {
        if (this.authenticated) {
            this.getMessage()
            let self = this
            this.sockets.subscribe("chat_message_send", function (data) {
                self.getMessage()
                self.chat_feed_id = data
            })
        }
    }
}
</script>

<style scoped>

</style>
