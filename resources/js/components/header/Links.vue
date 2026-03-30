<template>
    <div id="main_links" class="flex flex-center">
        <div class="flex q-pa-xs q-gutter-x-sm">
            <div v-for="(item, i) in links" :key="i">
                <a :href="item.link" target="_blank">
                    <q-btn class="text-white q-my-xs q-pa-xs" flat size="12px" :class="'bg-indigo-8'" >
                        {{ item.name }}
                    </q-btn>
                </a>
            </div>
        </div>
    </div>
</template>

<script>
const mailUrl = import.meta.env.VITE_MAIL_URL || 'https://mail.example.com'
const documentUrl = import.meta.env.VITE_DOCUMENT_URL || 'https://docs.example.com'
const websiteUrl = import.meta.env.VITE_WEBSITE_URL || 'https://www.example.com'

const links = [
    {
        name: 'МЭГПР РК',
        link: 'https://www.gov.kz/memleket/entities/ecogeo?lang=kk',
    },
    {
        name: 'Корпоративный сайт',
        link: websiteUrl,
    },
    {
        name: 'e-Otinish.kz',
        link: 'https://eotinish.gov.kz/',
    },
    {
        name: 'Documentolog',
        link: documentUrl,
    },
    {
        name: 'Почта',
        link: mailUrl,
    },
    {
        name: 'e-gov.kz',
        link: 'https://egov.kz/cms/ru',
    },
    {
        name: 'Госзакупки',
        link: 'https://www.goszakup.gov.kz/',
    },
    {
        name: 'ИПС «Әділет»',
        link: 'https://adilet.zan.kz/',
    },
]

export default {
    setup() {
        return {
            links,
        }
    },
}
</script>

<style scoped>

</style>
