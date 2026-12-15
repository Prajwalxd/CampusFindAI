'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useId } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

const codeSchema = z.object({
  code: z.string().length(6, 'Please enter the 6-digit code'),
})

const passwordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type EmailFormData = z.infer<typeof emailSchema>
type CodeFormData = z.infer<typeof codeSchema>
type PasswordFormData = z.infer<typeof passwordSchema>

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<'email' | 'verify' | 'reset' | 'success'>('email')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const id = useId()

  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    mode: 'onChange',
  })

  const codeForm = useForm<CodeFormData>({
    resolver: zodResolver(codeSchema),
    mode: 'onChange',
  })

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
  })

  const password = passwordForm.watch('password')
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
  const strength = getPasswordStrength(password || '')
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = ['text-destructive', 'text-warning', 'text-amber-600', 'text-success', 'text-success']

  const handleEmailSubmit = async (data: EmailFormData) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setEmail(data.email)
      setStep('verify')
      toast.success('Verification code sent!', {
        description: `Check your email at ${data.email} for a 6-digit code.`,
      })
    } catch {
      toast.error('Failed to send code')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCodeSubmit = async (data: CodeFormData) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (data.code === '123456') {
        setStep('reset')
        toast.success('Code verified!')
      } else {
        toast.error('Invalid code. Try 123456 for demo.')
      }
    } catch {
      toast.error('Verification failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (data: PasswordFormData) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStep('success')
      toast.success('Password reset successful!')
    } catch {
      toast.error('Failed to reset password')
    } finally {
      setIsLoading(false)
    }
  }

  const resendCode = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('New code sent!')
    } catch {
      toast.error('Failed to resend')
    } finally {
      setIsLoading(false)
    }
  }

  const stepTitles = {
    email: { title: 'Forgot Password?', desc: 'Enter your email and we\'ll send you a reset code' },
    verify: { title: 'Check Your Email', desc: 'We sent a 6-digit code to' },
    reset: { title: 'Create New Password', desc: 'Your new password must be different from previous ones' },
    success: { title: 'Password Reset!', desc: 'Your password has been updated successfully' },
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
              <div className="text-center mb-8">
                <h1 className="font-ui text-heading-lg font-bold text-foreground">
                  {stepTitles[step].title}
                </h1>
                <p className="mt-2 font-ui text-body-sm text-foreground-muted">
                  {step === 'verify' && <strong className="text-foreground">{email}</strong>}
                  {step !== 'verify' && stepTitles[step].desc}
                </p>
              </div>

              {/* Success State */}
              {step === 'success' && (
                <div className="space-y-4">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                    <svg className="h-6 w-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-ui text-body-sm text-foreground-muted">
                    You can now sign in with your new password.
                  </p>
                  <Link href="/auth/login">
                    <Button className="w-full" size="md" variant="accent" shadow-glow>
                      Sign In
                    </Button>
                  </Link>
                </div>
              )}

              {/* Step Forms */}
              {step !== 'success' && (
                <>
                  {/* Step 1: Email */}
                  {step === 'email' && (
                    <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor={`${id}-email`} className="font-ui text-body font-semibold">Email Address</Label>
                        <Input
                          id={`${id}-email`}
                          placeholder="you@university.edu"
                          required
                          type="email"
                          variant="accent"
                          {...emailForm.register('email')}
                          error={emailForm.formState.errors.email?.message}
                          autoComplete="email"
                          autoFocus
                        />
                      </div>
                      <Button className="w-full" type="submit" isLoading={isLoading} variant="accent" shadow-glow>
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Sending code...
                          </>
                        ) : (
                          'Send Reset Code'
                        )}
                      </Button>
                    </form>
                  )}

                  {/* Step 2: Verify Code */}
                  {step === 'verify' && (
                    <form onSubmit={codeForm.handleSubmit(handleCodeSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor={`${id}-code`} className="font-ui text-body font-semibold">Verification Code</Label>
                        <Input
                          id={`${id}-code`}
                          placeholder="123456"
                          required
                          type="text"
                          variant="accent"
                          {...codeForm.register('code')}
                          error={codeForm.formState.errors.code?.message}
                          autoComplete="one-time-code"
                          maxLength={6}
                          className="text-center font-inter text-heading-md sm:text-heading-lg tracking-widest"
                        />
                      </div>
                      <Button className="w-full" type="submit" size="md" isLoading={isLoading} variant="accent" shadow-glow>
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Verifying...
                          </>
                        ) : (
                          'Verify Code'
                        )}
                      </Button>
                      <div className="text-center font-ui text-body-sm text-foreground-muted">
                        Didn&rsquo;t receive a code?{' '}
                        <button onClick={resendCode} disabled={isLoading} className="font-medium text-accent hover:underline touch-target py-1">
                          Resend
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 3: New Password */}
                  {step === 'reset' && (
                    <form onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor={`${id}-password`} className="font-ui text-body font-semibold">New Password</Label>
                        <Input
                          id={`${id}-password`}
                          placeholder="Create a new password"
                          required
                          type="password"
                          variant="accent"
                          {...passwordForm.register('password')}
                          error={passwordForm.formState.errors.password?.message}
                          autoComplete="new-password"
                        />
                      </div>

                      {password && (
                        <div className="space-y-1.5">
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full transition-all duration-300"
                              style={{
                                width: `${(strength / 5) * 100}%`,
                                backgroundColor: strengthColors[strength - 1] || 'transparent',
                              }}
                            />
                          </div>
                          <p className={cn('font-ui text-caption', strengthColors[strength - 1])}>
                            Password strength: {strengthLabels[strength - 1] || 'Very Weak'}
                          </p>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor={`${id}-confirm`} className="font-ui text-body font-semibold">Confirm New Password</Label>
                        <Input
                          id={`${id}-confirm`}
                          placeholder="Confirm your new password"
                          required
                          type="password"
                          variant="accent"
                          {...passwordForm.register('confirmPassword')}
                          error={passwordForm.formState.errors.confirmPassword?.message}
                          autoComplete="new-password"
                        />
                      </div>

                      <Button className="w-full" type="submit" size="md" isLoading={isLoading} variant="accent" shadow-glow>
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Resetting...
                          </>
                        ) : (
                          'Reset Password'
                        )}
                      </Button>
                    </form>
                  )}
                </>
              )}

              {/* Divider & Login Link */}
              {step !== 'success' && (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                    <span className="text-muted-foreground text-xs font-ui">Or</span>
                  </div>
                  <Link href="/auth/login" className="text-center font-ui text-body-sm text-foreground-muted touch-target py-1 block">
                    Remember your password? <span className="font-medium text-accent hover:underline touch-target py-1">Sign in</span>
                  </Link>
                </div>
              )}
            </div>

            <p className="mt-6 text-center font-ui text-body-sm text-foreground-muted">
              Don&apos;t have an account?{' '}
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