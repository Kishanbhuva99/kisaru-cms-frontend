import { FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PostCover({ src, className }: { src: string | null; className?: string }) {
  if (!src) {
    return (
      <div className={cn('flex items-center justify-center bg-muted text-muted-foreground', className)}>
        <FileText className="size-8" />
      </div>
    )
  }
  // alt is empty because the title sits right next to it
  return <img src={src} alt="" loading="lazy" className={cn('object-cover', className)} />
}