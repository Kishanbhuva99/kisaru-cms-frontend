import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext/useAuth";
import type { PostListParams, UpdatePostPayload , ReviewPostPayload } from "../types/post.types";
import {
  getAllPostsApi,
  getMyPostsApi,
  getPostApi,
  getPublishedPostsApi,
  getReviewQueueApi,
  createPostApi,
  updatePostApi,
  deletePostApi,
  submitForReviewApi,
  reviewPostApi
} from "../api/postApi";

export const postKeys = {
  all: ['posts'] as const,
  lists: () => [...postKeys.all, 'list'] as const,
  list: (params: PostListParams) => [...postKeys.lists(), 'all', params] as const,
  publishedList: (params: PostListParams) => [...postKeys.lists(), 'published', params] as const,
  myList: (params: PostListParams) => [...postKeys.lists(), 'mine', params] as const,
  queueList: (params: PostListParams) => [...postKeys.lists(), 'queue', params] as const,
  details: () => [...postKeys.all, 'detail'] as const,
  detail: (id: string) => [...postKeys.details(), id] as const,
}

export function usePublishedPostsQuery(params:PostListParams) {
  return useQuery({
    queryKey: postKeys.publishedList(params),
    queryFn: () => getPublishedPostsApi(params),
  })
}

export function useAllPostsQuery(params:PostListParams) {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => getAllPostsApi(params),
  })
}

export function useMyPostsQuery(params:PostListParams) {
  return useQuery({
    queryKey: postKeys.myList(params),
    queryFn:() => getMyPostsApi(params),
  })
}

export function useReviewQueueQuery(params:PostListParams) {
  return useQuery({
    queryKey: postKeys.queueList(params),
    queryFn:() => getReviewQueueApi(params),
  })
}

export function usePostByIdQuery(id: string) {
  const {isInitializing} = useAuth();
  return useQuery({
    queryKey: postKeys.detail(id),
    queryFn: () => getPostApi(id),
    enabled: id !== '' && !isInitializing,
  })
}

export function useCreatePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPostApi,
    meta: { successMessage: 'Post saved as draft' },
    onSuccess() {
        queryClient.invalidateQueries({queryKey: postKeys.lists()})
      },
  })
}

export function useUpdatePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdatePostPayload }) =>
      updatePostApi(id, payload),
     meta: { successMessage: 'Post updated Succefully' },
    onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: postKeys.lists() });
    queryClient.invalidateQueries({ queryKey: postKeys.details() });
      },
  })
}

export function useDeletePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePostApi,
    meta: { successMessage: 'Post deleted Succefully' },
    onSuccess() {
        queryClient.invalidateQueries({queryKey: postKeys.lists()})
      },
  })
}


export function useSubmitForReviewMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitForReviewApi,
    meta: { successMessage: 'Post submitted for review' },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
        queryClient.invalidateQueries({ queryKey: postKeys.details() });
      },
  })
}


export function useReviewPostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn:({ id, payload }: { id: string; payload: ReviewPostPayload }) =>
      reviewPostApi(id, payload),
    meta: { successMessage: 'Post reviewed Succefully' },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
        queryClient.invalidateQueries({ queryKey: postKeys.details() });
      },
  })
}
