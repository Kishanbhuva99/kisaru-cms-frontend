import type { User } from "@/features/users/types/user.types"

export type PostStatus = 'draft' | 'pending_review' | 'published' | 'rejected'

export interface PostAuthor {
  _id: string
  username: string
  role: User['role']
}

export interface Post {
  _id: string
  title: string
  content: string
  author: PostAuthor
  coverImage: string | null
  status: PostStatus
  reviewedBy: string | null
  rejectionReason: string | null
  createdAt: string
  updatedAt: string
}

export interface PostListParams {
  page?: number
  limit?: number
  search?: string
  status?: PostStatus
  author?: string
}

export interface CreatePostPayload {
  title: string
  content: string
  coverImage?: File | null
}

export type UpdatePostPayload = Partial<CreatePostPayload>

export type ReviewDecision = 'approve' | 'reject'
export interface ReviewPostPayload {
  decision: ReviewDecision
  rejectionReason?: string
}

// post response reference
// "_id": "6a869f5d55dfgd70eb8d21vbdfb5e",
// "title": "Admin kishan test post 1",
// "content": "this is first post for test by kishan and i m tesing the image uplaoad and storage sync with cloudnary",
// "author": {
//     "_id": "6aa6a55ef7e9cd2e4b97209d",
//     "username": "admin-kishan",
//     "role": "admin"
// },
// "coverImage": "https://res.cloudinary.com/fazbmtkp/image/upload/v1789905271/kisaru_cms/posts/mee2w0anwum6wtrgavdu.jpg",
// "status": "draft",
// "reviewedBy": null,
// "rejectionReason": null,
// "createdAt": "2026-09-20T11:54:46.916Z",
// "updatedAt": "2026-09-20T11:54:46.916Z"