export type Category = '要闻' | '学习' | '基层' | '简报'

export interface News {
  id: number
  title: string
  summary: string
  content: string
  category: Category
  author: string
  date: string
  views: number
  cover?: string
  top?: boolean
  showcase?: boolean
}

export interface User {
  username: string
  password: string
  name: string
  role: string
  branch: string
  joinDate: string
  studyHours: number
  completedCount: number
}
