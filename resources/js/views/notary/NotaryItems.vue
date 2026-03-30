<template>

  <div class="flex justify-between q-gutter-md q-pb-md">
    <q-space/>
    <notary-import :getImport="getImport"/>
    <q-btn
        color="green-5"
        icon="file_download"
        label="Экспорт"
        @click="exportToExcel"
    />
  </div>

  <div class="flex items-start ">
    <main-filter :filters="['address', 'region']" :getFilter="getFilter"/>
    <notary-generate
        v-if="item && items.length > 0"
        :id="item.id"
        :contacts="item.phone"
        :notaryName="item.title"
        :region="item.region"
        :address="item.address"
    />
  </div>
  <div style="max-height: calc(100vh - 400px); overflow-y: auto">

  <q-markup-table class="q-mt-md q-mb-md" dense flat wrap-cells id="generated_table">
    <thead>
    <tr>
      <th class="text-left">#</th>
      <th class="text-left">Дата генерации</th>
      <th class="text-left">ФИО нотариуса</th>
      <th class="text-left">Регион</th>
      <th class="text-left">Адрес</th>
      <th class="text-left">Контакты</th>
      <th class="text-left">ФИО сотрудника</th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="(item, index) in itemsGenerate" :key="index">
      <td>{{ item.id }}</td>
      <td>{{ item.generated_dt }}</td>
      <td>{{ item.notary_name }}</td>
      <td>{{ item.region }}</td>
      <td>{{ item.address }}</td>
      <td>{{ item.contacts }}</td>
      <td>{{
          item.employee ? item.employee.lastname + ' ' + item.employee.firstname + ' ' + (item.employee.middlename ? item.employee.middlename : '') : ''
        }}
      </td>
    </tr>
    </tbody>
  </q-markup-table>
  </div>


  <q-btn
      v-if="notaries.length > 0"
      class="q-mt-lg"
      color="blue-8"
      icon="list"
      label="Нотариусы"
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
          {{ item.title }}
        </td>
        <td>
          {{ item.license_id }}
        </td>
        <td>
          {{ item.license_dt ? item.license_dt : '' }}
        </td>
        <td>
          {{ item.region }}
        </td>
        <td>
          {{ item.address }}
        </td>
        <td>
          {{ item.phone }}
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
import {deleteNotary, getAllNotaryItems, getNotaryGenerateItems, getNotaryItems} from "@/services/notary";
import NotaryImport from "./NotaryImport.vue";
import NotaryGenerate from "./NotaryGenerate.vue";
import MainFilter from "@/components/MainFilter.vue";

export default {
  components: {
    MainFilter,
    NotaryImport,
    NotaryGenerate
  },

  data() {
    return {
      isGenerateDialogOpen: false,
      isDataLoaded: false,
      showNotary: false,
      params: {},
      items: [],
      notaries: [],
      itemsGenerate: [],
      generatedIds: [],
      totalPage: 1,
      notaryImportId: null,
      item: null,
      columns: ['ФИО нотариуса', 'Номер государственной лицензии', 'Дата выдачи лицензии', 'Регион', 'Адрес офиса', 'Контакты'],
      columns2: ['#', 'Номер государственной лицензии', 'Дата выдачи лицензии', 'Регион', 'Адрес офиса', 'Контакты']

    };
  },
  mounted() {
    this.$emitter.on('NOTARY_UPDATE_EVENT', () => {
      this.fetchNotaries();
      this.fetchAllNotaries()
    })
    this.fetchAllNotaries()
    this.fetchNotaries()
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

    getFilter(params) {
      this.params = params
      this.fetchNotaries()
    },

    getImport(data) {
      if (data) {
        this.notaryImportId = data.id
        this.fetchNotaries()
        this.isGenerateDialogOpen = true
      }
    },

    async deleteItem(id) {
      try {
        this.items = await deleteNotary(id)
        await this.fetchNotaries()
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

    async fetchNotaryGenerates() {
      this.itemsGenerate = await getNotaryGenerateItems();
      const generatedIds = new Set(this.itemsGenerate.map(item => item.generated_id));
      let uniqueArr = this.items.filter(item => !generatedIds.has(item.license_id));
      this.item = this.getRandomLicenseId(uniqueArr);
    },


    async fetchNotaries() {
      this.isDataLoaded = false
      this.params.notary_import_id = this.notaryImportId
      this.items = await getNotaryItems({params: this.params});
      this.isDataLoaded = true
      await this.fetchNotaryGenerates()
    },

    async fetchAllNotaries() {
      this.notaries = await getAllNotaryItems();
    }
  },


};
</script>
