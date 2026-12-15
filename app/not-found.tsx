'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Search, Home, RotateCcw, AlertTriangle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-muted/30">
      <div className="text-center max-w-md">
        <Card variant="elevated" className="animate-fade-up p-12">
          <CardContent className="space-y-6">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100">
              <AlertTriangle className="h-10 w-10 text-amber-600" />
            </div>

            <div>
              <h1 className="text-display-md font-bold text-foreground mb-2">404</h1>
              <h2 className="text-heading-lg font-semibold text-foreground mb-2">Page Not Found</h2>
              <p className="text-body text-muted-foreground">
                Sorry, we couldn&rsquo;t find the page you&rsquo;re looking for. It might have been moved or doesn&rsquo;t exist.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/">
                <Button size="lg">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Button>
              </Link>
              <Link href="/browse-found">
                <Button variant="outline" size="lg">
                  <Search className="h-4 w-4 mr-2" />
                  Browse Items
                </Button>
              </Link>
            </div>

            <Button variant="ghost" onClick={() => window.history.back()}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}