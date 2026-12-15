'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { ToggleButton } from '@/components/ui/ToggleButton'
import { User, Bell, Shield, Save, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { toast } from 'sonner'

const notificationTypes = [
  { id: 'match', label: 'Potential Matches', description: 'Get notified when AI finds potential matches for your lost items' },
  { id: 'claim', label: 'Claims on Your Items', description: 'Someone claims an item you reported as found' },
  { id: 'message', label: 'Messages', description: 'New messages from other users about your items' },
  { id: 'update', label: 'Status Updates', description: 'Updates on items you\'ve reported or claimed' },
  { id: 'system', label: 'System Announcements', description: 'Important updates about CampusFind AI' },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security'>('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [notifications, setNotifications] = useState({
    match: true,
    claim: true,
    message: true,
    update: true,
    system: true,
    email: true,
    push: true,
  })

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success('Settings saved successfully!')
    setIsSaving(false)
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <div className="min-h-screen layer-page bg-grid">
      {/* Top gradient wash - matches other pages */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-radial-top from-accent-light to-transparent pointer-events-none" aria-hidden="true" />

      <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
              <Reveal>
              <h1 className="font-display text-display-md lg:text-display-lg font-bold text-foreground mb-4 tracking-tight mixed-font-text flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground shrink-0">
                  <Shield className="h-7 w-7" />
                </div>
                <span className="font-mixed-accent">Settings</span>
              </h1>
              <p className="font-ui text-body-lg text-foreground-muted leading-relaxed text-balance ml-16 font-normal">
                Manage your <span className="text-accent font-semibold">account</span>, <span className="text-accent font-semibold">preferences</span>, and <span className="text-accent font-semibold">privacy</span>
              </p>
              </Reveal>
            </div>

          {/* Tabs Navigation - matches dashboard (moved up right after description) */}
            <Reveal delay={100} direction="fade" className="inline-flex">
            <div className="inline-flex items-center gap-2 mb-8 bg-background-elevated p-1.5 rounded-2xl border border-border/30 shadow-sm touch-target ms-auto" role="tablist" aria-label="Settings sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 rounded-xl font-ui text-body-sm font-medium transition-all duration-200 whitespace-nowrap touch-target',
                    activeTab === tab.id
                      ? 'bg-white text-foreground shadow-sm'
                      : 'text-foreground-muted hover:bg-background-alt hover:text-foreground'
                  )}
                >
                  <tab.icon className={cn('h-4 w-4 shrink-0', activeTab === tab.id ? 'text-foreground' : 'text-foreground-muted')} />
                  <span className="font-ui">
                    {tab.label === 'Profile' && <>My <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Profile</span></>}
                    {tab.label === 'Notifications' && <>My <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Notifications</span></>}
                    {tab.label === 'Security' && <span className={cn('font-semibold', activeTab === tab.id ? 'text-foreground' : 'text-foreground')}>Security</span>}
                  </span>
                </button>
              ))}
            </div>
            </Reveal>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
              <Card variant="default" key="profile" className="animate-fade-in-smooth p-4 sm:p-6">
                <CardHeader>
                  <CardTitle className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">Profile <span className="font-semibold">Information</span></CardTitle>
                  <CardDescription className="font-hook text-body-sm sm:text-body text-foreground-muted leading-relaxed">Update your personal information and how others see you</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4">
                    <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-heading-xl sm:text-display-md font-bold text-accent">AC</span>
                    </div>
                    <div className="w-full sm:w-auto">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto touch-target">Change Avatar</Button>
                      <p className="font-hook text-body-sm text-foreground-muted mt-2 text-center sm:text-left">JPG, PNG up to 2MB</p>
                    </div>
                  </div>
                  <hr className="border-border/60" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <Input label="Full Name" defaultValue="Alex Chen" variant="accent" />
                    <Input label="Email Address" type="email" defaultValue="alex.chen@university.edu" variant="accent" />
                  </div>
                  <Input label="Phone Number" placeholder="(555) 123-4567" variant="accent" />
                  <Input label="University" defaultValue="State University" variant="accent" />
                  <Input label="Student ID (Optional)" placeholder="S12345678" variant="accent" />
                  <Textarea label="Bio" placeholder="Tell the community about yourself..." rows={3} variant="accent" />
                  <div className="pt-3 border-t border-border/60">
                    <Button onClick={handleSave} isLoading={isSaving} variant="accent" shadow-glow className="w-full touch-target">
                      {isSaving ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
              <Card variant="default" key="notifications" className="animate-fade-in-smooth p-4 sm:p-6">
                <CardHeader>
                  <CardTitle className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">Notification <span className="font-semibold">Preferences</span></CardTitle>
                  <CardDescription className="font-hook text-body-sm sm:text-body text-foreground-muted leading-relaxed">Choose what notifications you want to receive and how</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <h3 className="font-inter text-heading-sm font-semibold text-foreground mb-3">Notification <span className="font-semibold">Types</span></h3>
                    <div className="space-y-2">
                      {notificationTypes.map((notif) => (
                        <div key={notif.id} className="flex items-center justify-between gap-4 p-3 sm:p-4 layer-card rounded-xl">
                          <div className="min-w-0">
                            <label htmlFor={`notif-${notif.id}`} className="block font-ui text-body-sm font-medium text-foreground cursor-pointer">
                              {notif.label}
                            </label>
                            <p className="font-hook text-body-sm text-foreground-muted leading-relaxed mt-0.5">{notif.description}</p>
                          </div>
                          <ToggleButton
                            id={`notif-${notif.id}`}
                            checked={notifications[notif.id as keyof typeof notifications]}
                            onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, [notif.id]: checked }))}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <hr className="border-border/60" />
                  <div>
                    <h3 className="font-inter text-heading-sm font-semibold text-foreground mb-3">Delivery <span className="font-semibold">Methods</span></h3>
                    <div className="space-y-2">
                      {[
                        { id: 'email', label: 'Email Notifications', description: 'Receive notifications via email' },
                        { id: 'push', label: 'Push Notifications', description: 'Receive browser push notifications' },
                      ].map((method) => (
                        <div key={method.id} className="flex items-center justify-between gap-4 p-3 sm:p-4 layer-card rounded-xl">
                          <div className="min-w-0">
                            <label htmlFor={`method-${method.id}`} className="block font-ui text-body-sm font-medium text-foreground cursor-pointer">
                              {method.label}
                            </label>
                            <p className="font-hook text-body-sm text-foreground-muted leading-relaxed mt-0.5">{method.description}</p>
                          </div>
                          <ToggleButton
                            id={`method-${method.id}`}
                            checked={notifications[method.id as keyof typeof notifications]}
                            onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, [method.id]: checked }))}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
              <Card variant="default" key="security" className="animate-fade-in-smooth p-4 sm:p-6">
                <CardHeader>
                  <CardTitle className="font-inter text-heading-lg sm:text-heading-xl font-semibold text-foreground">Security &amp; <span className="font-semibold">Privacy</span></CardTitle>
                  <CardDescription className="font-hook text-body-sm sm:text-body text-foreground-muted leading-relaxed">Manage your account security and data privacy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { title: 'Change Password', desc: 'Update your account password', action: 'Change' },
                      { title: 'Two-Factor Authentication', desc: 'Add an extra layer of security', action: 'Enable' },
                      { title: 'Active Sessions', desc: 'View and manage logged-in devices', action: 'View' },
                      { title: 'Data Export', desc: 'Download your personal data', action: 'Export' },
                      { title: 'Delete Account', desc: 'Permanently delete your account', action: 'Delete', destructive: true },
                    ].map((item) => (
                      <div key={item.title} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 layer-card rounded-xl gap-3">
                        <div className="min-w-0">
                          <p className="font-ui text-body font-semibold text-foreground">{item.title}</p>
                          <p className="font-hook text-body-sm text-foreground-muted leading-relaxed">{item.desc}</p>
                        </div>
                        {item.destructive ? (
                          <Button variant="destructive" size="sm" className="w-full sm:w-auto touch-target">
                            {item.action}
                          </Button>
                        ) : (
                          <Button variant="outline" size="sm" className="w-full sm:w-auto touch-target">
                            {item.action}
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
          )}
        </div>
      </section>
    </div>
  )
}