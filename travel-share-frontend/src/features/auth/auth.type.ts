import type { User } from "../users/users.type"

export type LoginPayload = {
  email: string
  password: string
}

export type RegisterPayload = {
  first_name: string
  last_name: string
  email: string
  password: string
  password_confirmation: string
}

export type AuthUserResponse = {
  user: User
}

export type AuthResponse = {
  message: string
  user: User
}
