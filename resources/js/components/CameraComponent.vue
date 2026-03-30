<template>
        <q-card style="max-width: 800px; width: 100%">
            <q-card-section>
                В разработке
            </q-card-section>
            <q-card-section>
                <div class="video-section">
                    <video id="local-video" ref="localVideo" autoplay muted></video>
                    <video id="remote-video" autoplay muted></video>
                </div>
                <div class="flex justify-center flex-center">
                    <div class="q-gutter-md ">
                        <q-btn color="blue-7" icon="videocam" label="Начать видеозвонок" size="12px"
                               @click="callVideo()"></q-btn>
                        <q-btn color="deep-purple-8" icon="screen_share" label="Включить демонстрацию экрана"
                               size="12px"
                               @click="captureScreen()"></q-btn>
                    </div>
                </div>
            </q-card-section>

        </q-card>
</template>

<script>
export default {
    data() {
        return {
            mediaStream: null,
            devices: null,
        }
    },

    methods: {
        callVideo() {

        },

        startCamera() {
            const mediaStreamConstraints = {
                audio: true,
                video: true
            };

            navigator.mediaDevices.getUserMedia(mediaStreamConstraints).then(mediaStream => {
                this.$refs.localVideo.srcObject = mediaStream;
                this.$refs.localVideo.play()
                this.mediaStream = mediaStream
            })
        },

        async captureScreen() {
            try {
                await navigator.mediaDevices.getDisplayMedia({
                    video: {
                        cursor: "always"
                    },
                    audio: false
                }).then(mediaStream => {
                    this.$refs.localVideo.srcObject = mediaStream;
                    this.$refs.localVideo.play()
                })
            } catch (ex) {
                console.log("Error occurred", ex);
            }
        }
    },

    mounted() {
        this.startCamera()
    }
}
</script>

<style scoped>

</style>
