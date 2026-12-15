'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useId } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Checkbox } from '@/components/ui/Checkbox'
import { Label } from '@/components/ui/Label'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/lib/auth-context'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard'
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const id = useId()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: true,
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock user data - in real app this would come from the API response
      const mockUser = {
        id: 'user1',
        name: 'Alex Chen',
        email: data.email,
        avatar: undefined,
        role: 'student' as const,
        createdAt: new Date().toISOString(),
      }

      login(mockUser)
      toast.success('Welcome back!', {
        description: 'You have been successfully signed in.',
      })
      router.push(callbackUrl)
      router.refresh()
    } catch {
      toast.error('Sign in failed', {
        description: 'Please check your credentials and try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen layer-page bg-dots">
      <section className="section pt-2 lg:pt-4">
        <div className="container-main">
          <div className="max-w-md mx-auto">
            {/* Back Link */}
            <Link href="/" className="mb-1 inline-flex items-center gap-2 font-ui text-body-sm text-foreground-muted hover:text-foreground transition-colors touch-target">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>

            <div className="animate-fade-up w-full p-6 sm:p-8 layer-card rounded-2xl border border-border/30 mt-4 lg:mt-8" style={{ animationDelay: '100ms' }}>
              <div className="mb-10">
                <h1 className="font-ui text-heading-lg font-bold text-foreground">
                  Welcome back
                </h1>
                <p className="mt-2 font-ui text-body-sm text-foreground-muted">
                  Enter your credentials to login to your account.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-4">
                  <div className="*:not-first:mt-2">
                    <Label htmlFor={`${id}-email`} className="font-ui text-body font-semibold">Email</Label>
                    <Input
                      id={`${id}-email`}
                      placeholder="name@institute.edu"
                      required
                      type="email"
                      variant="accent"
                      {...register('email')}
                      error={errors.email?.message}
                    />
                  </div>
                  <div className="*:not-first:mt-2">
                    <Label htmlFor={`${id}-password`} className="font-ui text-body font-semibold">Password</Label>
                    <Input
                      id={`${id}-password`}
                      placeholder="Enter your password"
                      required
                      type="password"
                      variant="accent"
                      {...register('password')}
                      error={errors.password?.message}
                    />
                  </div>
                </div>
                <div className="flex justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Checkbox id={`${id}-remember`} {...register('rememberMe')} />
                    <Label
                      className="font-ui font-normal text-muted-foreground"
                      htmlFor={`${id}-remember`}
                    >
                      Remember me
                    </Label>
                  </div>
                  <Link
                    href="/auth/forgot-password"
                    className="font-ui text-sm underline hover:no-underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Button className="w-full" type="submit" isLoading={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Signing in...
                    </>
                  ) : (
                    'Sign in'
                  )}
                </Button>
              </form>

              <div className="flex items-center gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border my-6">
                <span className="text-muted-foreground text-xs font-ui">Or</span>
              </div>

              <div className="flex flex-col gap-3">
                <Button variant="outline" className="w-full" type="button" onClick={() => toast.info('Google sign-in would be implemented here')}>
                  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Login with Google
                </Button>
                <Button variant="outline" className="w-full" type="button" onClick={() => toast.info('Apple sign-in would be implemented here')}>
                  <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.71 17.29c-.59-.89-1.42-1.58-2.35-1.95-.76-.32-1.6-.48-2.53-.48-1.91 0-3.35 1.12-3.79 2.83h-1.13V7.68c.18-2.2 1.65-3.92 3.92-3.92 1.89 0 3.34 1.34 3.77 3.22.03.14.07.27.11.4.22-.69.53-1.3 1.03-1.86a3.87 3.87 0 0 1 2.93-1.33c2.4 0 4.33 1.92 4.33 4.3v11.13c0 .95-.3 1.86-.83 2.55-.53.69-1.23 1.21-2.07 1.54-.48.19-.98.31-1.49.37-.4.04-.79-.01-1.16-.11-.77-.18-1.49-.55-2.11-1.08ZM8.53 18.86c0 1.17-.65 2.05-1.75 2.05-.91 0-1.63-.7-1.72-1.75h3.47Z" />
                  </svg>
                  Login with Apple
                </Button>
              </div>
            </div>

            <p className="mt-6 text-center font-ui text-body-sm text-foreground-muted">
              Don&rsquo;t have an account?{' '}
              <Link href="/auth/register" className="font-medium text-accent hover:underline touch-target py-1">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}