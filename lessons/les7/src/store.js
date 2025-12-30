import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const authStore = create(persist(immer(devtools(set => {
    return {
        tokens: '',
        authFunc: (username, password) => {
            axios('https://fakestoreapi.com/auth/login', {
                username,
                password,
            })
                .then(({ data }) => {
                    set((state) => {
                        state.tokens = data
                    })
                })
        },
        getUsers: () => {
            set(state => {
                axios('https://jsonplaceholder.org/users', {
                    headers: {
                        Authorization: `Bearer ${state.tokens}`
                    }
                })
                .then(({data}) => state.usets = data)
            })
        },
    }
}))));

export default authStore
