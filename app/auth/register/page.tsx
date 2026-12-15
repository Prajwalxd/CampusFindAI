'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  SelectRoot,
  SelectTrigger,
  SelectPortal,
  SelectPositioner,
  SelectContent,
  SelectItem,
  SelectGroup,
} from '@/components/ui/Select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Checkbox } from '@/components/ui/Checkbox'
import { Label } from '@/components/ui/Label'
import { Mail, Lock, User, Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth-context'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  university: z.string().min(1, 'Please select your university'),
  agreeTerms: z.boolean().refine(val => val === true, 'You must agree to the terms'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

const universities = [
  'State University',
  'City College',
  'Tech Institute',
  'Community College',
  'Other',
]

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      agreeTerms: false,
    },
  })

  const password = watch('password')

  const getPasswordStrength = (pwd: string | undefined) => {
    if (!pwd) return 0
    let strength = 0
    if (pwd.length >= 8) strength++
    if (/[A-Z]/.test(pwd)) strength++
    if (/[a-z]/.test(pwd)) strength++
    if (/[0-9]/.test(pwd)) strength++
    if (/[^A-Za-z0-9]/.test(pwd)) strength++
    return strength
  }

  const strength = getPasswordStrength(password)
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = ['text-red-600', 'text-orange-600', 'text-amber-600', 'text-emerald-600', 'text-emerald-600']

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock user data - in real app this would come from the API response
      const mockUser = {
        id: `user${Date.now()}`,
        name: data.name,
        email: data.email,
        avatar: undefined,
        role: 'student' as const,
        createdAt: new Date().toISOString(),
      }

      login(mockUser)
      toast.success('Account created!', {
        description: 'Welcome to CampusFind AI.',
      })
      router.push('/dashboard')
    } catch {
      toast.error('Registration failed', {
        description: 'Please try again or contact support.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen layer-page bg-dots">
      <section className="section">
        <div className="container-main">
          <div className="max-w-md mx-auto">
            <Link href="/" className="mb-4 sm:mb-6 inline-flex items-center gap-2 font-ui text-body-sm text-foreground-muted hover:text-foreground transition-colors touch-target">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>

            <Card variant="elevated" className="animate-fade-up w-full p-4 sm:p-6" style={{ animationDelay: '100ms' }}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-3 sm:mb-4 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-accent">
                <svg className="h-5 w-5 sm:h-6 sm:w-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <CardTitle className="font-inter text-heading-md sm:text-heading-lg font-semibold text-foreground">Create Account</CardTitle>
              <CardDescription className="font-hook text-body-sm sm:text-body text-foreground-muted">Join CampusFind AI to find your lost items</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
                <Input
                  label="Full Name"
                  placeholder="Alex Chen"
                  {...register('name')}
                  error={errors.name?.message}
                  autoComplete="name"
                  autoFocus
                  variant="accent"
                  className="touch-target"
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@university.edu"
                  {...register('email')}
                  error={errors.email?.message}
                  autoComplete="email"
                  variant="accent"
                  className="touch-target"
                />

                <SelectRoot
                  value={watch('university')}
                  onValueChange={(value) => value && setValue('university', value)}
                  className="touch-target"
                >
                  <SelectTrigger
                    placeholder="Select your university"
                    aria-label="University"
                    state={errors.university ? 'error' : 'default'}
                    variant="accent"
                  >
                    <User className="h-4 w-4 mr-2 text-foreground-muted" />
                    University
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectPositioner>
                      <SelectContent>
                        <SelectGroup>
                          {universities.map((uni) => (
                            <SelectItem key={uni} value={uni}>
                              {uni}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </SelectPositioner>
                  </SelectPortal>
                </SelectRoot>

                <div className="relative">
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    {...register('password')}
                    error={errors.password?.message}
                    autoComplete="new-password"
                    variant="accent"
                    className="touch-target"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 sm:right-4 top-[36px] sm:top-[38px] text-foreground-muted hover:text-foreground transition-colors touch-target p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                {password && (
                  <div className="space-y-2">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${(strength / 5) * 100}%`,
                          backgroundColor: strengthColors[strength - 1] || 'transparent',
                        }}
                      />
                    </div>
                    <p className={cn('font-hook text-caption', strengthColors[strength - 1])}>
                      Password strength: {strengthLabels[strength - 1] || 'Very Weak'}
                    </p>
                  </div>
                )}

                <div className="relative">
                  <Input
                    label="Confirm Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    {...register('confirmPassword')}
                    error={errors.confirmPassword?.message}
                    autoComplete="new-password"
                    variant="accent"
                    className="touch-target"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 sm:right-4 top-[36px] sm:top-[38px] text-foreground-muted hover:text-foreground transition-colors touch-target p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                <div className="space-y-3">
                  <Label className="flex items-start gap-3 cursor-pointer touch-target py-1">
                    <Checkbox {...register('agreeTerms')} className="mt-1" />
                    <div className="font-hook text-body-sm text-foreground-muted leading-relaxed">
                      I agree to the{' '}
                      <Link href="#terms" className="text-accent hover:underline touch-target">Terms of Service</Link>
                      {' '}and{' '}
                      <Link href="#privacy" className="text-accent hover:underline touch-target">Privacy Policy</Link>
                    </div>
                  </Label>

                  <Label className="flex items-start gap-3 cursor-pointer touch-target py-1">
                    <Checkbox className="mt-1" />
                    <div className="font-hook text-body-sm text-foreground-muted leading-relaxed">
                      Send me updates about CampusFind AI features and tips
                    </div>
                  </Label>
                </div>

                <Button type="submit" className="w-full touch-target" size="lg" isLoading={isLoading} variant="accent" shadow-glow>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Creating account...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/50" />
                </div>
                <div className="relative flex justify-center font-ui text-body-sm">
                  <span className="bg-card px-2 text-foreground-muted">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" type="button" className="w-full touch-target" onClick={() => toast.info('Google sign-up would be implemented here')}>
                  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" type="button" className="w-full touch-target" onClick={() => toast.info('Apple sign-up would be implemented here')}>
                  <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.71 17.29c-.59-.89-1.42-1.58-2.35-1.95-.76-.32-1.6-.48-2.53-.48-1.91 0-3.35 1.12-3.79 2.83h-1.13V7.68c.18-2.2 1.65-3.92 3.92-3.92 1.89 0 3.34 1.34 3.77 3.22.03.14.07.27.11.4.22-.69.53-1.3 1.03-1.86a3.87 3.87 0 0 1 2.93-1.33c2.4 0 4.33 1.92 4.33 4.3v11.13c0 .95-.3 1.86-.83 2.55-.53.69-1.23 1.21-2.07 1.54-.48.19-.98.31-1.49.37-.4.04-.79-.01-1.16-.11-.77-.18-1.49-.55-2.11-1.08ZM8.53 18.86c0 1.17-.65 2.05-1.75 2.05-.91 0-1.63-.7-1.72-1.75h3.47Z" />
                  </svg>
                  Apple
                </Button>
              </div>

              <p className="text-center font-ui text-body-sm text-foreground-muted">
                Already have an account?{' '}
                <Link href="/auth/login" className="font-medium text-primary hover:underline touch-target py-1">
                  Sign in
                </Link>
              </p>
            </CardContent>
          </Card>
          </div>
        </div>
      </section>
    </div>
  )
}