import { createRouter, createWebHistory } from 'vue-router'

import LayoutView from '@/views/layout/index.vue'
import MainView from '@/views/main/index.vue'
import IndexView from '@/views/index/index.vue'

const router = createRouter( {
    history: createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {
            path: '/index',
            name: 'index',
            component: IndexView
        },
        {
            path:'/',
            name:'',
            component:LayoutView,
            redirect:'/index',
            children: [
                {
                    path: 'main',
                    name: 'main',
                    component: MainView
                }
            ]
        }
    ]
})

export default router