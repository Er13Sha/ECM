<template>
    <div style="max-width: 60%;">
        <q-spinner-comment color="deep-purple" size="lg" v-if="progress" class="chat-progress"/>
        <div class="q-pa-md row justify-between">
            <div style="width: 100%;" v-for="(item, i) in messages" :key="i">
                <template v-if="item.employee">
                    <q-chat-message
                        :avatar="(item.employee) ? item.employee.photo : ''"
                        :name="( item.employee ) ? item.employee.lastname + ' ' +item.employee.firstname : ''"
                        :text="[item.message]"
                        :stamp="$moment(item.created_at).format('YYYY-MM-DD HH:MM')"
                        sent
                        bg-color="amber-7"
                        v-if="item.employee_id === employee.id"
                    />

                    <q-chat-message
                        :avatar="(item.employee) ? item.employee.photo : ''"
                        :name="( item.employee ) ? item.employee.lastname + ' ' +item.employee.firstname : ''"
                        :text="[item.message]"
                        size="6"
                        :stamp="$moment(item.created_at).format('YYYY-MM-DD HH:MM')"
                        text-color="white"
                        bg-color="primary"
                        v-else
                    />
                </template>
            </div>
        </div>

        <q-input filled bottom-slots v-model="params.message" label="Сообщение" class="q-py-none submit" @keydown.enter="sendMessage()">
            <template v-slot:append>
                <q-icon
                    v-if="params.message !== ''"
                    name="close"
                    @click="params.message = ''"
                    class="cursor-pointer"
                />
                <span style="position:relative;bottom: 8px">
                        <discord-picker
                            input
                            :value="params.message"
                            @update:value="params.message = $event"
                        />
                    </span>
            </template>
            <template v-slot:after>
                <q-btn round dense flat icon="send" @click="sendMessage()" :loading="loading"/>
            </template>
        </q-input>
    </div>
</template>

<script>
import {ref} from "vue";
import {getProjectMessage, storeProjectMesssage} from "@/services/project";

export default {

    props: ['id'],

    setup() {
        const position = ref(0)
        const scrollAreaRef = ref(null)

        return {
            position,
            scrollAreaRef,

            scroll() {
                // scrollAreaRef.value.setScrollPosition('vertical', position.value)
                // position.value = scrollAreaRef.value.getScroll().verticalSize;
            },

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

    data() {
        return {
            employee: JSON.parse(localStorage.getItem('employee')),
            params: {
                files: [],
                parent_id: 0
            },

            loading: false,
            messages: [],
            progress: false,
        }
    },

    methods: {
        getList() {
            this.progress = true
            let params = {
                project_id: this.id
            }
            getProjectMessage(params).then((res) => {
                this.messages = res
                this.progress = false
            })
        },

        sendMessage() {
            this.loading = true
            const formData = new FormData();

            if (this.params.files.length > 0) {
                for (const i of Object.keys(this.params.files)) {
                    formData.append('files[]', this.params.files[i])
                }
            }

            formData.append('message', this.params.message);
            formData.append('project_id', this.id);
            formData.append('parent_id', this.params.parent_id);

            if (this.params.message === '' && this.params.files.length > 0) {
                formData.append('message', 'Файл');
            }
            storeProjectMesssage(formData).then(res => {
                this.params.message = ''
                this.getList()
                this.loading = false
            })
        },

    },

    created() {
        this.getList()
    }

}
</script>

<style scoped>

</style>
