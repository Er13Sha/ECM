let color1 = '#f1f1f1';

export default {

    items: [
        {
            name: 'Главная',
            label: '(Новости/События)',
            code: 'home',
            icon: 'home',
            link: '/home',
            color: '#ffc4ad',
        },

        {
            name: 'База знаний',
            code: 'docs_regulation',
            icon: 'list',
            link: '/knowledge',
            color: '#54a8ff',
            expand: true,
            children: [
                {
                    name: 'Внутренние нормативные документы',
                    code: 'docs_regulation',
                    icon: 'folder',
                    link: '/knowledge',
                    color: 'indigo-5',
                },
                {
                    name: 'Доверенность',
                    code: 'docs_trust',
                    icon: 'folder',
                    link: '/docs/trust',
                    color: 'deep-purple-5',
                },
                {
                    name: 'Журнал договоров',
                    code: 'docs_contract',
                    icon: 'folder',
                    link: '/docs/contract',
                    color: 'purple-3',
                },
                {
                    name: 'Шаблоны документов',
                    code: 'docs_template',
                    icon: 'folder',
                    link: '/docs/template',
                    color: 'purple-1',
                },
                {
                    name: 'Обучающие материалы',
                    code: 'learning_materials',
                    icon: 'folder',
                    link: '/docs/learning',
                    color: 'orange-3',
                },
            ]
        },

        {
            name: 'Сотрудники',
            code: 'employees',
            icon: 'people',
            link: '/employees',
            color: color1,
        },

        {
            name: 'Новости/События',
            code: 'feeds',
            icon: 'edit_calendar',
            link: '/feed',
            color: '#d3346c',
            permission: 'create_feed',
        },

        {
            name: 'Отчет',
            label: 'к Аппаратному совещанию',
            code: 'agenda',
            icon: 'groups',
            link: '/agenda',
            color: color1,
            permission: 'read_agenda',
        },

        {
            name: 'Опросы/Голосования/Тест',
            code: 'polling',
            icon: 'poll',
            link: '/polling',
            color: color1,
        },

        {
            name: 'Фото/Видеогалерея',
            code: 'gallery',
            icon: 'image',
            link: '/gallery',
            color: color1,
        },

        {
            name: 'Service Desk',
            label: '(Заявки)',
            code: 'application',
            icon: 'mail',
            link: '/application',
            color: color1,
        },

        // {
        //     name: 'Project Kanban',
        //     code: 'kanban',
        //     icon: 'developer_board',
        //     link: '/kanban',
        //     color: color1,
        // },

        {
            name: 'Протоколы',
            label: 'Совета директоров',
            disabled: true,
            code: 'agenda_protocol',
            icon: 'description',
            link: '/agenda/protocol',
            color: color1,
            permission: 'read_agenda',
        },

        // {
        //     name: 'Почта',
        //     label: 'Корпоративная',
        //     code: 'mail',
        //     icon: 'mail',
        //     link: '/mail',
        //     color: '#54ff7f',
        //     permission: 'read_feed',
        // },


        {
            name: 'Нотариус',
            code: 'notary',
            icon: 'gavel',
            link: '/notary',
            color: color1,
            permission: 'read_notary',
        },
        {
            name: 'Полный цикл',
            code: 'full_cycle',
            icon: 'account_balance',
            link: '/full-cycle',
            color: color1,
            permission: 'read_full_cycle',
        },

        {
            name: 'Роли',
            code: 'roles',
            icon: 'lock',
            link: '/role',
            color: color1,
            permission: 'create_role',
        },

        {
            name: 'Пользователи',
            code: 'user',
            icon: 'lock',
            link: '/user',
            color: color1,
            permission: 'create_role',
        },
    ]
}
