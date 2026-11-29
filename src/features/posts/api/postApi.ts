import { api } from "@/lib/axios";
import type { ApiResponse } from '@/types/ApiResponse'
import type { Post, PostListParams, CreatePostPayload, UpdatePostPayload, ReviewPostPayload } from "../types/post.types";

const toFormData = (payload: CreatePostPayload | UpdatePostPayload): FormData => {
  const formData = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return 
    formData.append(key, value)
  })
  return formData
}

export const getPublishedPostsApi = async (params: PostListParams): Promise<ApiResponse<Post[]>> => {
  const { data } = await api.get<ApiResponse<Post[]>>("/posts/published", {params});
  return data;
};

export const getAllPostsApi = async (params: PostListParams): Promise<ApiResponse<Post[]>> => {
  const { data } = await api.get<ApiResponse<Post[]>>("/posts", {params});
  return data;
};

export const getMyPostsApi = async (params: PostListParams): Promise<ApiResponse<Post[]>> => {
  const { data } = await api.get<ApiResponse<Post[]>>("/posts/mine", {params});
  return data;
};

export const getReviewQueueApi = async (params: PostListParams): Promise<ApiResponse<Post[]>> => {
  const { data } = await api.get<ApiResponse<Post[]>>("/posts/queue", {params});
  return data;
};

export const getPostApi = async (id: string): Promise<ApiResponse<Post>> => {
  const { data } = await api.get<ApiResponse<Post>>(`/posts/${id}`);
  return data;
};

export const createPostApi = async (payload: CreatePostPayload): Promise<ApiResponse<Post>> => {
  const { data } = await api.post<ApiResponse<Post>>(`/posts` , toFormData(payload));
  return data;
};

export const updatePostApi = async (id: string,payload : UpdatePostPayload): Promise<ApiResponse<Post>> => {
  const { data } = await api.patch<ApiResponse<Post>>(`/posts/${id}`, toFormData(payload));
  return data;
};

export const deletePostApi = async (id: string): Promise<ApiResponse<null>> => {
  const { data } = await api.delete<ApiResponse<null>>(`/posts/${id}`);
  return data;
};

export const submitForReviewApi = async (id: string): Promise<ApiResponse<Post>> => {
  const { data } = await api.patch<ApiResponse<Post>>(`/posts/submit-for-review/${id}`);
  return data;
};

export const reviewPostApi = async (id: string,{ decision , rejectionReason}:ReviewPostPayload): Promise<ApiResponse<Post>> => {
  const { data } = await api.patch<ApiResponse<Post>>(`/posts/review/${id}`, { decision, rejectionReason });
  return data;
};
