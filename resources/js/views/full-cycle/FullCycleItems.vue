<template>

    <div class="flex justify-between q-gutter-md q-pb-md">
        <q-space/>
        <full-cycle-import :getImport="getImport"/>
        <a href="/templates/full_cycle.xlsx" download>
            <q-btn
                color="orange-8"
                icon="article"
                label="Шаблон"
            />
        </a>
        <q-btn
            color="green-5"
            icon="file_download"
            label="Экспорт"
            @click="exportToExcel"
        />
    </div>

    <div class="flex items-start ">
        <full-cycle-generate
            v-if="item && items.length > 0"
            :id="item.id"
            :companyName="item.company_name"
            :wasteType="item.waste_type"
            :reportId="item.report_id"
            :reportRange="item.report_range"
            :pozId="item.poz_id"
            :pozDt="item.poz_dt"
            :weight="item.weight"
        />
    </div>
    <div style="max-height: calc(100vh - 400px); overflow-y: auto">

        <q-markup-table class="q-mt-md q-mb-md" dense flat wrap-cells id="generated_table">
            <thead>
            <tr>
                <th class="text-left">#</th>
                <th class="text-left">Дата генерации</th>
                <th class="text-left">Наименование компании</th>
                <th class="text-left">Вид отхода</th>
                <th class="text-left">Номер отчета</th>
                <th class="text-left">Отчетный период</th>
                <th class="text-left">№ ПОЗ</th>
                <th class="text-left">дата ПОЗ</th>
                <th class="text-left">Масса</th>
                <th class="text-left">ФИО сотрудника</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, index) in itemsGenerate" :key="index">
                <td>{{ item.id }}</td>
                <td>{{ item.generated_dt }}</td>
                <td>{{ item.company_name }}</td>
                <td>{{ item.waste_type }}</td>
                <td>{{ item.report_id }}</td>
                <td>{{ item.report_range }}</td>
                <td>{{ item.poz_id }}</td>
                <td>{{ item.poz_dt }}</td>
                <td>{{ item.weight }}</td>
                <td>{{
                        item.employee ? item.employee.lastname + ' ' + item.employee.firstname + ' ' + (item.employee.middlename ? item.employee.middlename : '') : ''
                    }}
                </td>
            </tr>
            </tbody>
        </q-markup-table>
    </div>


    <q-btn
        v-if="records.length > 0"
        class="q-mt-lg"
        color="blue-8"
        icon="list"
        label="Записи"
        unelevated
        @click="showNotary = !showNotary"
    />

    <q-markup-table dense flat wrap-cells v-if="showNotary" >
        <thead>
        <tr>
            <th v-for="column in columns" class="text-left"><span class="text-body"> {{ column }}</span></th>
        </tr>
        </thead>
        <tbody>
        <template v-if="items.length > 0">
            <tr v-for="(item, index) in items" :key="index">
                <td>
                    {{ item.id }}
                </td>
                <td>
                    {{ item.company_name }}
                </td>
                <td>
                    {{ item.waste_type }}
                </td>
                <td>
                    {{ item.report_id }}
                </td>
                <td>
                    {{ item.report_range }}
                </td>
                <td>
                    {{ item.poz_id }}
                </td>
                <td>
                    {{ item.poz_dt }}
                </td>
                <td>
                    {{ item.weight }}
                </td>
            </tr>
        </template>
        <tr v-if="items.length === 0 && isDataLoaded">
            <td class="q-pa-md">
                <q-icon name="warning" size="sm"/>
                Нет данных
            </td>
        </tr>
        </tbody>
    </q-markup-table>
</template>

<script>
import * as XLSX from 'xlsx';
import {deleteFullCycle, getAllFullCycleItems, getFullCycleGenerateItems, getFullCycleItems} from "@/services/full-cycle";
import FullCycleImport from "./FullCycleImport.vue";
import FullCycleGenerate from "./FullCycleGenerate.vue";

export default {
    components: {
        FullCycleImport: FullCycleImport,
        FullCycleGenerate: FullCycleGenerate
    },

    data() {
        return {
            isGenerateDialogOpen: false,
            isDataLoaded: false,
            showNotary: false,
            params: {},
            items: [],
            records: [],
            itemsGenerate: [],
            generatedIds: [],
            totalPage: 1,
            notaryImportId: null,
            item: null,
            columns: ['#','Наименование компании', 'Вид отхода','Номер отчета', 'Отчетный период', '№ ПОЗ', 'дата ПОЗ', 'Масса'],
            columns2: ['#', 'Наименование компании', 'Вид отхода','Номер отчета', 'Отчетный период', '№ ПОЗ', 'дата ПОЗ', , 'Масса']

        };
    },
    mounted() {
        this.$emitter.on('NOTARY_UPDATE_EVENT', () => {
            this.fetchFullCycle();
            this.fetchAllFullCycle()
        })
        this.fetchAllFullCycle()
        this.fetchFullCycle()
    },
    methods: {
        exportToExcel() {
            let table = document.getElementById('generated_table'); // Селектор вашей таблицы
            let wb = XLSX.utils.table_to_book(table); // Преобразование таблицы в формат книги Excel

            // Настройка автоширины столбцов
            const ws = wb.Sheets[wb.SheetNames[0]];
            const range = XLSX.utils.decode_range(ws['!ref']); // Получаем диапазон ячеек на листе
            let maxColWidth = [];
            for (let C = range.s.c; C <= range.e.c; ++C) {
                maxColWidth[C] = {wch: 10}; // Устанавливаем минимальную ширину столбца
                for (let R = range.s.r; R <= range.e.r; ++R) {
                    const cell_address = {c: C, r: R};
                    const cell_ref = XLSX.utils.encode_cell(cell_address);
                    const cell = ws[cell_ref];
                    if (cell && cell.v) {
                        const cellLen = cell.v.toString().length;
                        if (cellLen > maxColWidth[C].wch) {
                            maxColWidth[C].wch = cellLen; // Обновляем ширину столбца, если содержимое ячейки больше текущей максимальной ширины
                        }
                    }
                }
            }
            ws['!cols'] = maxColWidth;

            XLSX.writeFile(wb, 'notary.xlsx'); // Создание и сохранение файла Excel
        },

        getImport(data) {
            if (data) {
                this.notaryImportId = data.id
                this.fetchFullCycle()
                this.isGenerateDialogOpen = true
            }
        },

        async deleteItem(id) {
            try {
                this.items = await deleteFullCycle(id)
                await this.fetchFullCycle()
            } catch (error) {
                this.$q.notify({
                    color: 'red-5',
                    textColor: 'white',
                    icon: 'warning',
                    message: 'Не удалось удалить'
                });
            }
        },

        getRandomLicenseId(array) {
            const randomIndex = Math.floor(Math.random() * array.length);
            return array[randomIndex];
        },

        async fetchFullCycleGenerates() {
            // this.itemsGenerate = await getFullCycleGenerateItems();
            // const generatedIds = new Set(this.itemsGenerate.map(item => item.generated_id));
            // let uniqueArr = this.items.filter(item => !generatedIds.has(item.report_id));
            // this.item = this.getRandomLicenseId(uniqueArr);
            this.itemsGenerate = await getFullCycleGenerateItems();
            const generatedIds = new Set(this.itemsGenerate.map(item => item.generated_id));
            this.item = this.getRandomLicenseId(this.items);
        },
        
        async fetchFullCycle() {
            this.isDataLoaded = false
            this.items = await getFullCycleItems();
            this.isDataLoaded = true
            await this.fetchFullCycleGenerates()
        },

        async fetchAllFullCycle() {
            this.records = await getAllFullCycleItems();
        }
    },


};
</script>
