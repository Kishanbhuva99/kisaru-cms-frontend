import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import type { Post } from '../types/post.types'
import { getExcerpt } from '../utils/postText'
import { PostCover } from './PostCover'
import { PostMeta } from './PostMeta'

export function FeaturedPostCard({ post }: { post: Post }) {
  return (
    <Link to={`/posts/${post._id}`} className="group block">
      <article className="grid overflow-hidden rounded-2xl border bg-card transition-shadow group-hover:shadow-lg md:grid-cols-2">
        <PostCover src={post.coverImage} className="aspect-video w-full md:aspect-auto md:h-full md:min-h-72" />
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <Badge variant="secondary" className="w-fit">
            Featured
          </Badge>
          <h2 className="line-clamp-3 text-2xl font-bold leading-tight tracking-tight md:text-3xl">{post.title}</h2>
          <p className="line-clamp-4 text-muted-foreground">{getExcerpt(post.content, 260)}</p>
          <PostMeta post={post} />
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Read story
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </Link>
  )
}