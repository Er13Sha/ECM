<template>
    <q-card flat >
        <q-card-section>
            <div class="q-gutter-md">
                <q-input v-model="comment" filled label="Комментарий" rows="2" type="textarea"/>
                <q-btn color="secondary" icon="save" label="оставить комментрий" size="12px" @click="storeDataComment"/>
            </div>
            <div v-if="comments.length > 0" class="q-gutter-md q-my-md">
                <q-banner v-for="(comment, i) in comments" :key="i" class="bg-grey-2 comment">
                    <div class="text-right">
                        <q-icon v-if="comment.employee && user.employee.id === comment.employee.id"
                                class="cursor-pointer"
                                color="negative" name="close"
                                @click="removeComment(comment.id)"/>
                    </div>
                    <div><b>{{
                            (comment.employee) ? comment.employee.lastname + ' ' + comment.employee.firstname : ''
                        }}</b></div>
                    <div class="text-body1">{{ comment.comment }}</div>
                </q-banner>
            </div>
        </q-card-section>
    </q-card>

</template>

<script>
import {
    getPollingComment,
    removePollingComment,
    storePollingComment,
} from "@/services/polling";
import {mapGetters} from "vuex";

export default {

    props: ['id'],

    data() {
        return {
            comment: '',
            comments: []
        }
    },

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
    },

    methods: {
        storeDataComment() {
            storePollingComment({
                polling_id: this.id,
                comment: this.comment
            }).then(() => {
                this.getDataComment()
            })
        },

        getDataComment() {
            getPollingComment(this.id).then(res => {
                this.comments = res
            })
        },

        removeComment(id) {
            removePollingComment(id).then(res => {
                this.getDataComment()
            })
        }
    },

    created() {
        this.getDataComment()
    },
}
</script>

<style scoped>

</style>
