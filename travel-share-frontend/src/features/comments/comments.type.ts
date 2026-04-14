export type Comment<T = {}> = {
  id: number
  comment: string
  created_at: string
  travel_post_id: number
} & T
