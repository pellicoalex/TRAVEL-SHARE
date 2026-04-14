export type ToggleLikePayload = {
  travel_post_id: number
}

export type ToggleLikeResponse = {
  message: string
  liked: boolean
  likes_count: number
}
