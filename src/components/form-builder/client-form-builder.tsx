"use client"

import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'

const FormBuilder = dynamic(() => import('./form-builder').then(mod => ({ default: mod.FormBuilder })), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen bg-background">
      {/* Sidebar Skeleton */}
      <div className="w-80 border-r bg-card p-6 space-y-4">
        <Skeleton className="h-6 w-20" />
        <div className="space-y-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>

      {/* Main Area Skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar Skeleton */}
        <div className="border-b bg-card p-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-7 w-40" />
            <div className="flex gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-24" />
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Skeleton */}
        <div className="flex-1 p-6">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg h-full flex items-center justify-center">
            <div className="text-center space-y-2">
              <Skeleton className="h-6 w-48 mx-auto" />
              <Skeleton className="h-4 w-64 mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

export default FormBuilder
