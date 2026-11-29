import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatDate, getInitials } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Post } from '../types/post.types'
import { getReadingTime } from '../utils/postText'

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground', className)}>
      <Avatar className="size-6">
        <AvatarFallback className="text-[10px]">{getInitials(post.author.username)}</AvatarFallback>
      </Avatar>
      <span className="font-medium text-foreground">{post.author.username}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
      <span aria-hidden>·</span>
      <span>{getReadingTime(post.content)} min read</span>
    </div>
  )
}