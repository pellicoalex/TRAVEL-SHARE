import { create} from 'zustand'
import type { User } from '../users/users.type';

export const userAuthUser = create((set) => ({
    user: undefined,
    token: "",
    login: (user: User, token: string) => set({user, token})
}));