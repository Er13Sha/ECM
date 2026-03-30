<template>
    <div v-if="dates.length > 0">
        <img src="../../img/6SSp.gif" style="position: absolute;z-index: -1;opacity: .5"/>
        <div class="event">
            <span>{{ $moment(dates[0].date).format('D MMMM') }}</span>
            <br>
            <div> {{ dates[0].title }}</div>
        </div>

    </div>
</template>

<script>
export default {
    data: () => {
        const today = new Date();
        const currentMonth = today.getMonth() + 1; // JavaScript месяцы начинаются с 0
        const currentDay = today.getDate();
        const currentYear = today.getFullYear();

        function getEventYear(eventMonth, eventDay) {
            // if (eventMonth < currentMonth || (eventMonth === currentMonth && eventDay < currentDay)) {
            //     return currentYear + 1; // Если событие уже прошло в этом году, используйте следующий год
            // }
            return currentYear; // Иначе используйте текущий год
        }

        return {
            dates: [
                {
                    date: `01-01-${getEventYear(1, 1)}`,
                    title: 'Жана жыл'
                },
                {
                    date: `01-02-${getEventYear(1, 1)}`,
                    title: 'Жана жыл'
                },
                {
                    date: `01-07-${getEventYear(1, 1)}`,
                    title: 'Православное Рождество'
                },
                {
                    date: `03-08-${getEventYear(1, 1)}`,
                    title: 'Международный женский день'
                },
                {
                    date: `03-21-${getEventYear(1, 1)}`,
                    title: 'Наурыз мейрамы'
                },
                {
                    date: `03-22-${getEventYear(1, 1)}`,
                    title: 'Наурыз мейрамы'
                },
                {
                    date: `03-23-${getEventYear(1, 1)}`,
                    title: 'Наурыз мейрамы'
                },
                {
                    date: `05-01-${getEventYear(1, 1)}`,
                    title: 'Праздник единства народа Казахстана'
                },
                {
                    date: `05-07-${getEventYear(1, 1)}`,
                    title: 'День защитника Отечества'
                },
                {
                    date: `05-09-${getEventYear(1, 1)}`,
                    title: 'День Победы'
                },
                {
                    date: `07-06-${getEventYear(1, 1)}`,
                    title: 'День столицы'
                },
                {
                    date: `08-30-${getEventYear(1, 1)}`,
                    title: 'День Конституции Республики Казахстан'
                },
                {
                    date: `10-25-${getEventYear(1, 1)}`,
                    title: 'День Республики Казахстана'
                },
                {
                    date: `12-16-${getEventYear(1, 1)}`,
                    title: 'День независимости Казахстана'
                }
            ],
            menu: false,
        }
    },

    methods: {
        getWeekend() {
            let now = this.$moment().format('MM-DD-YYYY');
            this.dates = this.dates.filter(date => this.$moment(date.date, 'MM-DD-YYYY').isSameOrAfter(now));
        }
    },

    created() {
         this.getWeekend()
    }
}
</script>

<style scoped lang="scss">

.event {
    margin: 20px 10px;
    border-radius: 8px;
    width: 200px;

    span {
        padding: 4px;
        background: #ec8d8d;
        border-radius: 8px;
        color: #fff;
    }

    div {
        margin-top: 8px;
        letter-spacing: 1.1px;
    }
}
</style>
