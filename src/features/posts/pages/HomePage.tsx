import { useEffect, useState, type ReactNode } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PaginationControls } from '@/components/common/PaginationControls'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/hooks/useDebounce'
import { FeaturedPostCard } from '../components/FeaturedPostCard'
import { HomeHero } from '../components/HomeHero'
import { PostCard } from '../components/PostCard'
import { PostCardSkeleton } from '../components/PostCardSkeleton'
import { usePublishedPostsQuery } from '../hooks/usePostHooks'

const PAGE_SIZE = 9
const gridClass = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const urlSearch = searchParams.get('search') ?? ''

  // The input shows what you type instantly. The URL (and the API call) only update
  // 400 ms after you stop typing.
  const [searchInput, setSearchInput] = useState(urlSearch)
  const debouncedSearch = useDebounce(searchInput.trim(), 400)

  useEffect(() => {
    if (debouncedSearch === urlSearch) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (debouncedSearch) next.set('search', debouncedSearch)
        else next.delete('search')
        next.delete('page') // a new search starts at page 1
        return next
      },
      { replace: true } // typing shouldn't fill the Back button with entries
    )
  }, [debouncedSearch, urlSearch, setSearchParams])

  const { data, isPending, isError, refetch, isPlaceholderData } = usePublishedPostsQuery({
    page,
    limit: PAGE_SIZE,
    search: urlSearch || undefined,
  })

  const goToPage = (next: number) =>
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev)
      params.set('page', String(next))
      return params
    })

  let content: ReactNode
  if (isPending) {
    content = (
      <div className={gridClass}>
        {Array.from({ length: 6 }, (_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    )
  } else if (isError) {
    content = <ErrorState title="Could not load posts" onRetry={() => refetch()} />
  } else if (data.data.length === 0) {
    content = urlSearch ? (
      <EmptyState
        title={`No results for “${urlSearch}”`}
        description="Try different keywords."
        action={
          <Button variant="outline" onClick={() => setSearchInput('')}>
            Clear search
          </Button>
        }
      />
    ) : (
      <EmptyState
        title={page > 1 ? 'No more posts' : 'No posts yet'}
        description={page > 1 ? undefined : 'Check back soon for new stories.'}
        action={page > 1 ? <Button variant="outline" onClick={() => goToPage(1)}>Back to first page</Button> : undefined}
      />
    )
  } else {
    const posts = data.data
    // the first post gets the big card, but only on a plain first page (not searching, not page 2+)
    const featured = page === 1 && !urlSearch && posts.length > 1 ? posts[0] : undefined
    const gridPosts = featured ? posts.slice(1) : posts

    content = (
      <div className={`space-y-8 transition-opacity ${isPlaceholderData ? 'opacity-60' : ''}`}>
        {featured && <FeaturedPostCard post={featured} />}
        <div className={gridClass}>
          {gridPosts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
        <PaginationControls
          page={page}
          totalPages={data.pagination?.totalPages ?? 1}
          onPageChange={goToPage}
          disabled={isPlaceholderData}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <HomeHero />

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            {urlSearch ? `Results for “${urlSearch}”` : 'Latest posts'}
          </h2>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search posts"
              aria-label="Search posts"
              className="pl-9"
            />
          </div>
        </div>
        {content}
      </section>
    </div>
  )
}