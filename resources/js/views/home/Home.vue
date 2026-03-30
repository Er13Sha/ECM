<template>

    <div v-if="permissions.includes('create_feed')"
         class="q-pa-sm q-gutter-sm text-right flex justify-end relative-position"
         style="margin-bottom: -60px; max-width: 1200px; z-index: 1;">
        <q-btn color="primary" icon="add" round @click="updateFeed({type: 'create'})"/>
    </div>

    <q-scroll-area style="height: calc(100vh - 100px);">

        <q-timeline v-if="items.length > 0" class="q-px-lg home-timeline" color="teal-3">

            <template v-for="(el, i) in items">
<!--                <q-timeline-entry :body="$moment(el.date).format('MMMM, YYYY')" heading/>-->

                <q-timeline-entry
                    v-for="(item, k) in el.items"
                    :subtitle="$moment(item.date).format('MMMM DD, YYYY')"
                    :title="item.title"
                >
                    <div :class="item.type" class="item-feed q-pa-md q-mb-md">

                        <div :class="setBackground(item.background)" class="item-data">

                            <q-item-section v-if="item.category_id === 7 && item.employee" avatar top>
                                <q-avatar><img :src="item.employee"></q-avatar>
                            </q-item-section>

                            <q-item-section v-if="item.image"
                                            :class="setImageClass(item.type, item.imageFull, item.imagePortrait, item.image)"
                                            class="item-image q-mr-md"
                                            top>
                                <img :src="item.image" width="240">
                            </q-item-section>

                            <q-item-section
                                :class="setImageClass(item.type, item.imageFull, item.imagePortrait, item.image)"
                                class="item-content q-py-xs">
                                <q-item-label v-if="item.category_id !== 3" class="text-left">
                                  <span class="text-weight-bold">{{
                                          (item.employee) ? item.employee.shortname : ''
                                      }}</span>
                                </q-item-label>

                                <q-item-label>
                                    <div v-if="permissions.includes('create_feed')" class="text-right "
                                         style="margin-bottom: -20px"
                                         @click="updateFeed({type: 'update', id: item.id})">
                                        <q-btn color="primary" icon="edit" round size="sm"/>
                                    </div>
                                    <span v-html="item.text"></span>
                                </q-item-label>

                                <div v-for="file in item.files">
                                    <q-icon name="description" /><a :href="file.path" class="text-accent" target="_blank">{{ file.name }}</a>
                                </div>

                            </q-item-section>

                            <div class="row justify-end text-right absolute " style="right: -20px;bottom: 20px">

                                <q-btn :disabled="(item.liked || (liked === item.id))"
                                       :loading="loading && liked === item.id" flat
                                       round
                                       @click="storeLike(item.id)">
                                    <q-icon :color="(item.liked || (liked === item.id)) ? 'deep-orange' : 'blue-grey-3'"
                                            name="thumb_up"
                                            size="sm"/>
                                    <q-badge :label="item.likes" color="blue-grey" floating
                                             style="top:4px;right:0px;padding: 1px 4px;"
                                             transparent/>
                                </q-btn>

                                <!--                            <q-btn flat round @click="itemId = item.id" v-if="item.chat && itemId !== item.id">-->
                                <!--                                <q-icon size="sm" name="comment" color="blue-grey-8"/>-->
                                <!--                                <q-badge color="orange" :label="item.messages" floating-->
                                <!--                                         style="padding: 1px 4px;right: 2px;top:4px"/>-->
                                <!--                            </q-btn>-->

                                <!--                            <q-btn flat  round @click="itemId = null" v-if="item.chat && itemId === item.id">-->
                                <!--                                <q-icon size="sm" name="comment" color="blue-grey-8"/>-->
                                <!--                                <q-badge color="orange" :label="item.messages" floating-->
                                <!--                                         style="padding: 1px 4px;right: 2px;top:4px" />-->
                                <!--                            </q-btn>-->
                            </div>

                            <!--                        <div v-if="itemId === item.id">-->

                            <!--                        </div>-->
                        </div>

                        <main-chat v-if="item.chat" :feed_id="item.id"
                                   class="q-mt-md"
                                   style="float: none;clear: both; top:10px;position:relative;max-width: 90%;width: 90%"/>
                    </div>

                </q-timeline-entry>
            </template>

        </q-timeline>

        <div v-if="items.length > 0 && pageCount < totalCount" class="text-center q-mb-sm">
            <q-btn :loading="loading" color="primary" icon="expand_more" rounded @click="getMore()">Еще</q-btn>
        </div>
    </q-scroll-area>

    <q-dialog v-model="showAddDialog">
        <feed-form :id="news_id" :type="type"/>
    </q-dialog>

</template>

<script>

import Api from '@/utils/api'
import MainChat from "@/components/chats/MainChat.vue";
import {getFeedAll} from "@/services/feed";
import FeedForm from '@/views/feed/FeedForm.vue';
import {mapGetters} from "vuex";
import PermissionService from '@/utils/access';

export default {

    components: {
        MainChat,
        FeedForm
    },

    data: () => ({
        news: [],
        items: [],
        polling: [],
        new_message: [],

        params: {
            page: 1
        },

        pdf: '',
        type: 'create',
        page: 1,
        totalCount: 0,
        pageCount: 0,

        itemId: null,
        news_id: null,

        active: false,
        dialog: false,
        checked: false,
        isSend: false,
        loading: false,
        liked: null,

        showAddDialog: false,
    }),

    computed: {
        ...mapGetters({
            user: 'auth/user'
        }),
        permissions() {
            return PermissionService.getUserPermissions(this.user);
        }
    },

    methods: {

        updateFeed(value) {
            this.type = value.type
            if (value.id) {
                this.news_id = value.id
            }
            this.showAddDialog = true
        },

        scrollFunction() {
            console.log("scrolling from method");
        },

        setImageClass(type, fullwidth, portrait, image) {
            let styles = '';
            if (type !== 'birthday' && image !== '') {
                if (type === 'notification') {
                    styles += 'notification_image ';
                } else {
                    styles += 'feed_image ';
                }
            }
            if (portrait) {
                styles += 'portrait ';
            }
            if (fullwidth === 1) {
                styles += 'fullwidth ';
            }
            if (!image && !portrait) {
                styles += 'feed_content ';
            }

            return styles;
        },

        setBackground(back) {
            if (back === 'back1') {
                return 'back1';
            } else if (back === 'back2') {
                return 'back2';
            } else if (back === 'back3') {
                return 'back3';
            }
        },

        isImage(url) {
            return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
        },

        getMore() {
            this.loading = true
            this.params.page++
            this.getList()
        },

        async getList() {
            await getFeedAll(this.params).then((response) => {
                response.data.map(el => {
                    this.items.push(el)
                })

                this.totalCount = response.total;
                this.pageCount += response.count;

            }).catch((reject) => {
            }).finally(() => {
                this.loading = false
                emitter.emit('contentLoaded', false);
            });

        },

        getLikes(feed_id) {
            this.liked = feed_id
            Api.post('feed_like/get', {feed_id: feed_id}).then(res => {
                emitter.emit('contentLoaded', false);
                this.items.forEach(el => {
                    el.items.forEach(item => {
                        if (item.id === feed_id) {
                            item.likes = res.data.likes
                        }
                    })
                })
            })
        },

        storeLike(feed_id) {
            this.loading = true
            this.liked = feed_id
            Api.post('feed_like/store', {feed_id: feed_id}).then(res => {
                if (res.data === 'success') {
                    this.getLikes(feed_id)
                }
            }).finally(() => {
                this.loading = false
            })
        },

        storeViewer() {
            Api.post('news/viewer/store', {id: this.news_id}).then(res => {
                this.checked = true
            })
        },

        showEmployee(id) {
            this.$emitter.emit('show_employee_event', {employee_id: id})
        }
    },

    created() {
        this.getList()
    },

    mounted() {

        this.sockets.subscribe("live_feed_channel_update", function () {
            this.getList();
        });

        this.$emitter.on('live_feed_event', () => {
            this.items = [];
            this.getList();
            this.showAddDialog = false
        })

        // document.getElementById('main_content').addEventListener("scroll", this.scrollFunction);
    }
}

</script>

