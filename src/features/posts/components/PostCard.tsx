import { Link } from 'react-router-dom'
import type { Post } from '../types/post.types'
import { getExcerpt } from '../utils/postText'
import { PostCover } from './PostCover'
import { PostMeta } from './PostMeta'

export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/posts/${post._id}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-all group-hover:-translate-y-0.5 group-hover:shadow-md motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <PostCover src={post.coverImage} className="aspect-video w-full" />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h2 className="line-clamp-2 text-lg font-semibold leading-snug group-hover:text-primary">{post.title}</h2>
          <p className="line-clamp-3 text-sm text-muted-foreground">{getExcerpt(post.content)}</p>
          <PostMeta post={post} className="mt-auto pt-3 text-xs" />
        </div>
      </article>
    </Link>
  )
}