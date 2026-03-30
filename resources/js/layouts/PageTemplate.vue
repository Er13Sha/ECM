<template>
    <div id="main_content" class="page q-pa-md">
        <div :class="(!isLoad) ? 'active ' + $route.name : $route.name" class="page-content">
            <router-view/>
        </div>
    </div>
</template>

<script>
import mitt from 'mitt';

const emitter = mitt();
export default {
    components: {
    },

    setup() {
        return {
            thumbStyle: {
                right: '0px',
                borderRadius: '7px',
                backgroundColor: '#00c168',
                width: '4px',
                opacity: 0.75
            },

            barStyle: {
                right: '-2px',
                borderRadius: '9px',
                backgroundColor: '#00c168',
                width: '8px',
                opacity: 0.2
            },

        }
    },

    data() {
        return {
            isLoad: true,
            show: false,

        }
    },

    methods: {},


    mounted() {
        this.$emitter.on('contentLoaded', (value) => {
            this.isLoad = value
        })
    }

}
</script>
