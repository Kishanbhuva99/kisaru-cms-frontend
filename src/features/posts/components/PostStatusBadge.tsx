import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { PostStatus } from '../types/post.types'

// Record<PostStatus, ...> forces every status to be covered. Add a status and TypeScript complains here.
// Status colors are the one place we use raw colors; they carry meaning.
const STATUS_STYLES: Record<PostStatus, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-muted text-muted-foreground' },
  pending_review: { label: 'Pending review', className: 'bg-amber-500/15 text-amber-700 dark:text-amber-400' },
  published: { label: 'Published', className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' },
  rejected: { label: 'Rejected', className: 'bg-destructive/10 text-destructive' },
}

export function PostStatusBadge({ status }: { status: PostStatus }) {
  const { label, className } = STATUS_STYLES[status]
  return (
    <Badge variant="outline" className={cn('border-transparent', className)}>
      {label}
    </Badge>
  )
}