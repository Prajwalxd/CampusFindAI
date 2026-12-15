'use client'

import { forwardRef, HTMLAttributes, ReactNode, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { cva } from 'class-variance-authority'
import { X } from 'lucide-react'
import { Button } from './Button'
import { Dialog } from '@base-ui/react/dialog'

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  showCloseButton?: boolean
  className?: string
}

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl',
}

const contentVariants = cva(
  'relative w-full layer-modal rounded-2xl',
  {
    variants: {
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        full: 'max-w-4xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ className, isOpen, onClose, title, description, children, size = 'md', closeOnOverlayClick = true, showCloseButton = true, ...props }, ref) => {
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose()
      }

      if (isOpen) {
        document.addEventListener('keydown', handleEscape)
        document.body.style.overflow = 'hidden'
      }

      return () => {
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = 'unset'
      }
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
      <Dialog.Root open={isOpen} onOpenChange={onClose}>
        <Dialog.Backdrop
          className="fixed inset-0 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 transition-opacity duration-200 overscroll-contain"
          onClick={closeOnOverlayClick ? onClose : undefined}
          aria-hidden="true"
          style={{ overscrollBehavior: 'contain' }}
        />
        <Dialog.Popup
          ref={ref}
          className={cn(contentVariants({ size }), className)}
          style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))', overscrollBehavior: 'contain' }}
          {...props}
        >
          {(title || showCloseButton) && (
            <div className="flex items-start justify-between p-6 border-b border-border/30">
              <div>
                {title && (
                  <Dialog.Title id="modal-title" className="font-display text-heading-lg font-semibold text-foreground">
                    {title}
                  </Dialog.Title>
                )}
                {description && (
                  <Dialog.Description id="modal-description" className="font-ui text-body-sm text-foreground-muted mt-1">
                    {description}
                  </Dialog.Description>
                )}
              </div>
              {showCloseButton && (
                <Dialog.Close>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="h-8 w-8 p-0 hover:bg-accent/10 hover:text-accent active:scale-[0.95] text-foreground-muted"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              )}
            </div>
          )}
          <div className="p-6">{children}</div>
        </Dialog.Popup>
      </Dialog.Root>
    )
  }
)

Modal.displayName = 'Modal'

interface AlertDialogProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  variant?: 'destructive' | 'primary' | 'accent'
  isLoading?: boolean
}

export const AlertDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'destructive',
  isLoading,
  ...props
}: AlertDialogProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} description={description} size="sm" className="border-accent/20" {...props}>
      <div className="flex justify-end gap-3 pt-4">
        <Button variant="ghost" onClick={onClose} disabled={isLoading}>
          {cancelText}
        </Button>
        <Button variant={variant} onClick={onConfirm} isLoading={isLoading}>
          {confirmText}
        </Button>
      </div>
    </Modal>
  )
}