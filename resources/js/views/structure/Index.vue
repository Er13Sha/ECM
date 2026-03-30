<template>
    <div class="row items-center justify-between">
        <div>Схема организационной структуры  «App»</div>
        <div class="flex items-center q-gutter-sm">
            <q-btn color="primary" icon="people" label="Сотрудники" rounded size="12px" to="employees" />
        </div>
    </div>

    <div class="org-container">
        <!-- Верхний уровень -->
        <div class="services-wrapper">
            <div class="services">
                <div class="service-wrapper">
                    <div
                        v-for="s in servicesLeft"
                        :key="s.key"
                        class="service"
                        :ref="el => setRef(s.key, el)"
                        @click="s.onClick()"
                    >
                        {{ s.title }}
                    </div>
                </div>

                <div
                    class="top-head"
                    :ref="el => setRef('topHead1', el)"
                >
                    Совет директоров
                </div>

                <div class="service-wrapper">
                    <div
                        class="service"
                        :ref="el => setRef('sov3', el)"
                        @click="showEmployee(67)"
                    >
                        Корпоративный секретарь
                    </div>
                </div>
            </div>

            <div class="services">
                <div class="service-wrapper">
                    <div
                        class="service"
                        :ref="el => setRef('srv1', el)"
                        @click="getDepartmentEmployee(34)"
                    >
                        Служба информационной безопасности
                    </div>
                </div>

                <div
                    class="top-head"
                    :ref="el => setRef('topHead2', el)"
                    @click="showEmployee(124)"
                >
                    Председатель Правления
                </div>

                <div class="service-wrapper">
                    <div
                        class="service"
                        :ref="el => setRef('srv2', el)"
                        @click="getDepartmentEmployee(12)"
                    >
                        Служба безопасности
                    </div>
                </div>
            </div>
        </div>

        <!-- Основная структура (колонки генерируются из конфигурации) -->
        <div class="structure">
            <div
                v-for="col in columns"
                :key="col.key"
                class="column head-block"
                :ref="el => setRef(col.key, el)"
            >
                <div
                    v-for="(block, idx) in col.blocks"
                    :key="block.key"
                    :class="block.type === 'head' ? 'head' : 'department'"
                    :ref="el => setRef(block.key, el)"
                    @click="block.onClick && block.onClick()"
                >
                    <span v-html="block.title" />
                    <template v-if="block.type==='department'">
                        <br />
                        <b v-if="departments[block.depId]?.first">
                            {{ departments[block.depId].first.shortname }}
                        </b>
                    </template>
                </div>
            </div>
        </div>
    </div>

    <!-- Диалоги -->
    <q-dialog v-model="dialog">
        <q-card style="width: 600px; max-width: 80vw;">
            <q-card-section class="row items-center q-pb-none">
                <div class="text-h6">Сотрудники</div>
                <q-space />
                <q-btn v-close-popup dense flat icon="close" round />
            </q-card-section>

            <q-card-section>
                <div v-if="loading" class="q-pa-md flex items-center justify-center">
                    <q-spinner size="28px" />
                </div>

                <div v-else class="q-gutter-sm">
                    <div
                        v-for="(item, idx) in employees"
                        :key="item.id"
                        :class="['bg-grey-3 q-pa-xs cursor-pointer', { 'bg-grey-4': idx === 0 }]"
                        style="width:100%; text-align:center; font-size:16px"
                        @click="showEmployee(item.id)"
                    >
                        {{ item.fullname }}
                        <br />
                        <span v-if="item.profession" class="text-overline">{{ item.profession.name }}</span>
                    </div>
                </div>
            </q-card-section>
        </q-card>
    </q-dialog>

    <q-dialog v-model="dialog1">
        <employee-form :id="employeeId" type="show" />
    </q-dialog>
</template>

<script>
import { defineComponent, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import LeaderLine from 'leader-line-vue'
import Api from '@/utils/api'
import EmployeeForm from '@/views/employee/EmployeeForm.vue'

// простейший raf-троттлер
const rafThrottle = (fn) => {
    let ticking = false
    return (...args) => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                fn(...args)
                ticking = false
            })
            ticking = true
        }
    }
}

export default defineComponent({
    name: 'OrgStructure',
    components: { EmployeeForm },

    setup () {
        // централизованная регистрация DOM-узлов
        const elRefs = reactive({})
        const setRef = (key, el) => { if (el) elRefs[key] = el }

        // диалоги/данные
        const dialog = ref(false)
        const dialog1 = ref(false)
        const employeeId = ref(null)
        const loading = ref(false)

        const employees = reactive([])
        const departments = reactive({})

        const sortByProfession = (arr) =>
            [...arr].sort((a, b) => (a.profession?.position ?? 0) - (b.profession?.position ?? 0))

        const getDepartmentEmployee = async (depId) => {
            dialog.value = true
            loading.value = true
            try {
                const { data } = await Api.post(`department/${depId}/employee`)
                employees.splice(0, employees.length, ...sortByProfession(data))
            } catch (e) {
                // при ошибке просто очищаем список
                employees.splice(0, employees.length)
                console.error('Не удалось загрузить сотрудников отдела', depId, e)
            } finally {
                loading.value = false
            }
        }

        const prefetchDepartmentHead = async (depId) => {
            try {
                const { data } = await Api.post(`department/${depId}/employee`)
                const sorted = sortByProfession(data)

                // приоритет выбора: 1 → 11, без fallback на первого
                let chief = sorted.find(e => e.profession?.id === 1)
                if (!chief) {
                    chief = sorted.find(e => e.profession?.id === 11)
                    if (!chief) {
                        chief = sorted.find(e => e.profession?.id === 20)
                    }
                }

                departments[depId] = {
                    employees: sorted,
                    first: chief || null
                }
            } catch (e) {
                departments[depId] = { employees: [], first: null }
            }
        }

        const showEmployee = (id) => {
            employeeId.value = id
            dialog1.value = true
        }

        // ----- Конфигурация структуры (DRY) -----
        const servicesLeft = [
            { key: 'sov1', title: 'Служба комплаенс', onClick: () => getDepartmentEmployee(24) },
            { key: 'sov2', title: 'Служба внутреннего аудита', onClick: () => getDepartmentEmployee(11) }
        ]

        const columns = [
            {
                key: 'h1',
                blocks: [
                    { key: 'col1_head_1', type: 'head', title: 'Заместитель Председателя Правления, член Правления', onClick: () => showEmployee(278) },
                    { key: 'col1_head_2', type: 'head', title: 'Управляющий директор', onClick: () => showEmployee(280) },
                    { key: 'col1_dep_1', type: 'department', depId: 5,  title: 'Департамент управления человеческими ресурсами',  onClick: () => getDepartmentEmployee(5) },
                    { key: 'col1_dep_2', type: 'department', depId: 25, title: 'Департамент административно-хозяйственной работы', onClick: () => getDepartmentEmployee(25) },
                    { key: 'col1_dep_3', type: 'department', depId: 19, title: 'Департамент инвестиционных проектов',           onClick: () => getDepartmentEmployee(19) },
                    { key: 'col1_dep_4', type: 'department', depId: 14, title: 'Департамент регулирования приёма утилизационных платежей', onClick: () => getDepartmentEmployee(14) }
                ]
            },
            {
                key: 'h2',
                blocks: [
                    { key: 'col2_head_1', type: 'head', title: 'Заместитель Председателя Правления, член Правления', onClick: () => showEmployee(19) },
                    { key: 'col2_dep_1', type: 'department', depId: 20, title: 'Департамент по управлению историческими отходами', onClick: () => getDepartmentEmployee(20) },
                    { key: 'col2_dep_2', type: 'department', depId: 21, title: 'Департамент по организации обращения с отходами', onClick: () => getDepartmentEmployee(21) },
                    { key: 'col2_dep_3', type: 'department', depId: 35, title: 'Служба по связям с общественностью', onClick: () => getDepartmentEmployee(35) }
                ]
            },
            {
                key: 'h3',
                blocks: [
                    { key: 'col3_head_1', type: 'head', title: 'Заместитель Председателя Правления, член Правления', onClick: () => showEmployee(210) },
                    { key: 'col3_dep_1', type: 'department', depId: 1,  title: 'Департамент бухгалтерского учёта, финансовой и налоговой отчётности', onClick: () => getDepartmentEmployee(1) },
                    { key: 'col3_dep_2', type: 'department', depId: 26, title: 'Департамент бюджетного планирования', onClick: () => getDepartmentEmployee(26) },
                    { key: 'col3_dep_3', type: 'department', depId: 8,  title: 'Департамент информационных технологий', onClick: () => getDepartmentEmployee(8) },
                    { key: 'col3_dep_4', type: 'department', depId: 17, title: 'Служба корпоративных финансов и казначейства', onClick: () => getDepartmentEmployee(17) }
                ]
            },
            {
                key: 'h4',
                blocks: [
                    { key: 'col4_head_1', type: 'head', title: 'Заместитель Председателя Правления, член Правления', onClick: () => showEmployee(20) },
                    { key: 'col4_dep_1', type: 'department', depId: 4,  title: 'Департамент стратегического планирования и сводно-аналитической работы', onClick: () => getDepartmentEmployee(4) },
                    { key: 'col4_dep_2', type: 'department', depId: 18, title: 'Юридический департамент', onClick: () => getDepartmentEmployee(18) },
                    { key: 'col4_dep_3', type: 'department', depId: 2,  title: 'Департамент претензионно-исковой работы', onClick: () => getDepartmentEmployee(2) },
                    { key: 'col4_dep_4', type: 'department', depId: 31, title: 'Служба управления рисками и внутреннего контроля', onClick: () => getDepartmentEmployee(31) }
                ]
            },
            {
                key: 'h5',
                blocks: [
                    { key: 'col5_head_1', type: 'head', title: 'Управляющий директор', onClick: () => showEmployee(90) },
                    { key: 'col5_dep_1', type: 'department', depId: 22, title: 'Департамент секторальных компетенций 1', onClick: () => getDepartmentEmployee(22) },
                    { key: 'col5_dep_2', type: 'department', depId: 23, title: 'Департамент системы торговли выбросами', onClick: () => getDepartmentEmployee(23) },
                    { key: 'col5_dep_3', type: 'department', depId: 15, title: 'Департамент моделирования, анализа и прогнозирования', onClick: () => getDepartmentEmployee(15) },
                    { key: 'col5_dep_4', type: 'department', depId: 36, title: 'Департамент секторальных компетенций 2', onClick: () => getDepartmentEmployee(36) }
                ]
            },
            {
                key: 'h6',
                blocks: [
                    { key: 'col6_head_1', type: 'head', title: 'Управляющий директор', onClick: () => showEmployee(131) },
                    { key: 'col6_dep_1', type: 'department', depId: 27, title: 'Департамент контроля за утилизационными платежами', onClick: () => getDepartmentEmployee(27) },
                    { key: 'col6_dep_2', type: 'department', depId: 3,  title: 'Служба закупок', onClick: () => getDepartmentEmployee(3) }
                ]
            },
            {
                key: 'h7',
                blocks: [
                    { key: 'col7_head_1', type: 'head', title: 'Управляющий директор', onClick: () => showEmployee(310) },
                    { key: 'col7_dep_1', type: 'department', depId: 6, title: 'Департамент по организации обращения с ВЭТС и ВЭССХТ', onClick: () => getDepartmentEmployee(6) },
                ]
            }
        ]

        const prefetchDepIds = Array.from(
            new Set(
                columns.flatMap(col =>
                    col.blocks
                        .filter(b => b.type === 'department' && Number.isFinite(b.depId))
                        .map(b => b.depId)
                )
            )
        )

        // ----- линии -----
        const lines = []
        const lineConfigs = [
            // верхние связи
            { start: 'topHead1', end: 'topHead2', opts: { path: 'grid', startSocket: 'bottom', endSocket: 'top', size: 2 } },
            { start: 'topHead1', end: 'sov1',     opts: { path: 'grid', startSocket: 'left',   endSocket: 'right', size: 2 } },
            { start: 'topHead1', end: 'sov2',     opts: { path: 'grid', startSocket: 'left',   endSocket: 'right', size: 2 } },
            { start: 'topHead1', end: 'sov3',     opts: { path: 'grid', startSocket: 'right',  endSocket: 'left',  size: 2 } },
            { start: 'topHead2', end: 'srv1',     opts: { path: 'grid', startSocket: 'left',   endSocket: 'right', size: 2 } },
            { start: 'topHead2', end: 'srv2',     opts: { path: 'grid', startSocket: 'right',  endSocket: 'left',  size: 2 } },
            // колонки
            ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'].map(k => ({
                start: 'topHead2', end: k, opts: { path: 'grid', startSocket: 'bottom', endSocket: 'top', size: 2 }
            }))
        ]

        const createLines = () => {
            lines.forEach(l => l.remove())
            lines.length = 0

            lineConfigs.forEach(cfg => {
                const startEl = elRefs[cfg.start]
                const endEl   = elRefs[cfg.end]
                if (!startEl || !endEl) return
                lines.push(
                    LeaderLine.setLine(startEl, endEl, {
                        ...cfg.opts,
                        startSocketGravity: [0, 0],
                        endSocketGravity: [0, 0],
                        color: '#000000'
                    })
                )
            })
        }

        const onResize = rafThrottle(() => LeaderLine.position())

        onMounted(async () => {
            // префетчим «первых» сотрудников для всех отделов из конфигурации
            await Promise.all(prefetchDepIds.map(prefetchDepartmentHead))
            createLines()
            window.addEventListener('resize', onResize)
        })

        onBeforeUnmount(() => {
            window.removeEventListener('resize', onResize)
            lines.forEach(l => l.remove())
        })

        return {
            // template bindings
            servicesLeft,
            columns,
            dialog,
            dialog1,
            employeeId,
            employees,
            departments,
            loading,
            // methods
            setRef,
            getDepartmentEmployee,
            showEmployee
        }
    }
})
</script>

<style scoped>
.org-container { padding: 20px; max-width: 1600px; position: relative; }
.top-head { background:#fff; color:#1a237e; padding:16px 0; text-align:center; font-weight:bold; border:1px solid #6c8ebf; border-radius:4px; width:220px; }
.services { display:flex; justify-content:space-between; padding:0; align-items:center; width:80%; margin:0 auto 30px; }
.service { border:1px solid #000; padding:6px 0; text-align:center; font-size:12px; background:#fff; margin:5px 0; }
.service-wrapper { width:320px; }

.structure { display:flex; gap:30px; overflow-x:auto; padding:0 10px; border-radius:8px; }
.column { flex:1; background:#fff; border:2px solid #2e7d32; border-radius:6px; padding:0 5px; min-width:0; margin-top:50px; }
.head { background:#e8f5e9; color:#1b5e20; padding:4px; font-weight:bold; text-align:center; border-bottom:2px solid #c8e6c9; font-size:14px; left:-5px; position:relative; width:calc(100% + 10px); }
.department { margin:5px 0; padding:5px; border:1px solid #aaa; border-radius:4px; background:#f9f9f9; font-size:12px; line-height:1.2; width:calc(100% - 5px); }
.department b { display:block; margin-top:2px; font-weight:bold; color:#333; font-size:12px; }

.top-head,.service,.head,.department { cursor:pointer; transition: background-color .2s ease, box-shadow .2s ease; }
.top-head:hover,.service:hover,.head:hover,.department:hover { background-color:#f3feff; box-shadow:0 2px 8px rgba(0,0,0,.15); }
</style>
