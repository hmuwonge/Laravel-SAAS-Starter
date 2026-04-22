import { router } from '@inertiajs/react'
import { Select, Input } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'
const { TextArea } = Input

interface Props {
  stats: { totalUsers: number; totalTenants: number }
}

const EMAIL_TEMPLATES = [
  { label: 'Custom (blank)', value: 'custom' },
  { label: 'Test - Plain text', value: 'test-plain' },
  { label: 'Test - HTML styled', value: 'test-html' },
  { label: 'OTP simulation', value: 'otp' },
  { label: 'Invite simulation', value: 'invite' },
]

function getTemplateContent(template: string, appName: string): { subject: string; html: string; text: string } {
  switch (template) {
    case 'test-plain':
      return {
        subject: `Test Email from ${appName}`,
        html: '',
        text: `This is a test email from ${appName} system admin panel.\n\nIf you received this, your email configuration is working correctly.\n\nSent at: ${new Date().toISOString()}`,
      }
    case 'test-html':
      return {
        subject: `Test Email from ${appName}`,
        text: '',
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 32px 24px; text-align: center; border-radius: 12px 12px 0 0;">
    <h1 style="color: #ffffff; font-size: 24px; font-weight: 700; margin: 0;">${appName}</h1>
  </div>
  <div style="padding: 40px 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #1e293b; font-size: 20px; margin: 0 0 16px 0;">Email Configuration Test</h2>
    <p style="color: #64748b; font-size: 15px; margin: 0 0 24px 0;">
      This is a test email sent from the system admin panel. If you&apos;re reading this, your email configuration is working correctly.
    </p>
    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
      <p style="color: #166534; font-size: 14px; margin: 0; font-weight: 600;">Status: Email delivered successfully</p>
    </div>
    <p style="color: #94a3b8; font-size: 13px; margin: 0;">
      Sent at: ${new Date().toISOString()}
    </p>
  </div>
</div>`,
      }
    case 'otp':
      return {
        subject: `12345 is your verification code - ${appName}`,
        text: `Your verification code is: 12345\n\nThis code expires in 10 minutes.\n\nThis is a TEST - not a real OTP.`,
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 32px 24px; text-align: center; border-radius: 12px 12px 0 0;">
    <h1 style="color: #ffffff; font-size: 24px; font-weight: 700; margin: 0;">${appName}</h1>
  </div>
  <div style="padding: 40px 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
    <p style="color: #334155; font-size: 16px; margin: 0 0 8px 0;">Hi there,</p>
    <p style="color: #64748b; font-size: 15px; margin: 0 0 28px 0;">This is a <strong>TEST</strong> OTP email. Not a real verification code.</p>
    <div style="text-align: center; margin-bottom: 28px;">
      <span style="display: inline-block; background: #fef3c7; color: #92400e; font-size: 13px; font-weight: 600; padding: 6px 16px; border-radius: 20px;">Expires in 10 minutes</span>
    </div>
    <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 12px; text-align: center;">
      <p style="color: #991b1b; font-size: 13px; margin: 0; font-weight: 600;">TEST EMAIL - This is not a real verification code</p>
    </div>
  </div>
</div>`,
      }
    case 'invite':
      return {
        subject: `You've been invited to join Test Company - ${appName}`,
        text: `Hi there,\n\nAdmin has invited you to join Test Company as a manager on ${appName}.\n\nThis is a TEST invite email.`,
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 32px 24px; text-align: center; border-radius: 12px 12px 0 0;">
    <h1 style="color: #ffffff; font-size: 24px; font-weight: 700; margin: 0;">${appName}</h1>
  </div>
  <div style="padding: 40px 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
    <p style="color: #334155; font-size: 16px; margin: 0 0 8px 0;">Hi there,</p>
    <p style="color: #64748b; font-size: 15px; margin: 0 0 24px 0;"><strong>Admin</strong> has invited you to join <strong>Test Company</strong> as a <strong>Manager</strong>.</p>
    <div style="text-align: center; margin-bottom: 28px;">
      <a href="#" style="display: inline-block; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: #ffffff; font-size: 15px; font-weight: 600; padding: 14px 36px; border-radius: 10px; text-decoration: none;">Accept Invitation</a>
    </div>
    <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 12px; text-align: center;">
      <p style="color: #991b1b; font-size: 13px; margin: 0; font-weight: 600;">TEST EMAIL - This is not a real invitation</p>
    </div>
  </div>
</div>`,
      }
    default:
      return { subject: '', html: '', text: '' }
  }
}

export default function SendEmailPage({ stats }: Props) {
  const appName = 'Retail Smart POS'
  const [to, setTo] = useState('')
  const [subject, setSubject] = useState('')
  const [contentMode, setContentMode] = useState<'html' | 'text'>('html')
  const [html, setHtml] = useState('')
  const [text, setText] = useState('')
  const [template, setTemplate] = useState('custom')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<{ success: boolean; dev?: boolean; messageId?: string; error?: string } | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleTemplateChange = (value: string) => {
    setTemplate(value)

    if (value === 'custom') {
return
}

    const content = getTemplateContent(value, appName)
    setSubject(content.subject)

    if (content.html) {
      setContentMode('html')
      setHtml(content.html)
      setText(content.text)
    } else {
      setContentMode('text')
      setText(content.text)
      setHtml('')
    }
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()

    if (!to || !subject || (!html && !text)) {
return
}

    setSending(true)
    setResult(null)

    router.post('/admin/send-email', {
      to,
      subject,
      html: contentMode === 'html' ? html : undefined,
      text: contentMode === 'text' ? text : undefined,
    }, {
      onSuccess: (response: any) => {
        setResult({ success: true, messageId: response?.messageId })
        setSending(false)
      },
      onError: (errors: any) => {
        setResult({ success: false, error: Object.values(errors)[0] as string || 'Failed to send' })
        setSending(false)
      },
    })
  }

  const canSend = to && subject && (html || text)

  return (
    <AdminLayout title="Send Email" currentPage="send-email">
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Send Test Email</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Test system email delivery.
            Emails are sent from <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-sm">noreply@retailsmart.com</code>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 shadow-sm">
            <form onSubmit={handleSend} className="p-6 space-y-4">
              {/* Template selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Template</label>
                <Select
                  value={template}
                  onChange={handleTemplateChange}
                  options={EMAIL_TEMPLATES.map((t) => ({ value: t.value, label: t.label }))}
                  className="w-full sys-control-select"
                />
              </div>

              {/* To */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To</label>
                <Input
                  type="email"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="recipient@example.com"
                  className="sys-control-input"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                <Input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Email subject"
                  className="sys-control-input"
                />
              </div>

              {/* Content mode toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content</label>
                <div className="flex gap-1 mb-2 bg-gray-100 dark:bg-gray-700 rounded p-1 w-fit">
                  <button
                    type="button"
                    onClick={() => setContentMode('html')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      contentMode === 'html' ? 'bg-white dark:bg-gray-800 shadow text-gray-900 dark:text-white font-medium' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    HTML
                  </button>
                  <button
                    type="button"
                    onClick={() => setContentMode('text')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      contentMode === 'text' ? 'bg-white dark:bg-gray-800 shadow text-gray-900 dark:text-white font-medium' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    Plain Text
                  </button>
                </div>

                {contentMode === 'html' ? (
                  <TextArea
                    value={html}
                    onChange={(e) => setHtml(e.target.value)}
                    placeholder="<h1>Hello</h1><p>Your email content here...</p>"
                    rows={12}
                    className="sys-control-textarea"
                  />
                ) : (
                  <TextArea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Plain text email content..."
                    rows={12}
                    className="sys-control-textarea"
                  />
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={!canSend || sending}
                  className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {sending ? 'Sending...' : 'Send Email'}
                </button>
                {contentMode === 'html' && html && (
                  <button
                    type="button"
                    onClick={() => setShowPreview(!showPreview)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {showPreview ? 'Hide Preview' : 'Preview'}
                  </button>
                )}
              </div>

              {/* Result */}
              {result && (
                <div className={`p-4 rounded border ${
                  result.success
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                }`}>
                  {result.success ? (
                    <div>
                      <p className="text-green-800 dark:text-green-300 font-medium text-sm">Email sent successfully</p>
                      {result.messageId && (
                        <p className="text-green-600 dark:text-green-400 text-xs mt-1">Message ID: {result.messageId}</p>
                      )}
                      {result.dev && (
                        <p className="text-yellow-700 dark:text-yellow-400 text-xs mt-1">Dev mode: logged to console (no email provider configured)</p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <p className="text-red-800 dark:text-red-300 font-medium text-sm">Failed to send</p>
                      <p className="text-red-600 dark:text-red-400 text-xs mt-1">{result.error}</p>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Preview panel */}
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Preview</h2>
            </div>
            <div className="p-4">
              {showPreview && contentMode === 'html' && html ? (
                <div className="border border-gray-200 dark:border-gray-700 rounded overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-700 px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">From: {appName} &lt;noreply@retailsmart.com&gt;</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">To: {to || '(not set)'}</p>
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{subject || '(no subject)'}</p>
                  </div>
                  <iframe
                    srcDoc={html}
                    className="w-full border-0"
                    style={{ height: '500px' }}
                    sandbox=""
                    title="Email preview"
                  />
                </div>
              ) : contentMode === 'text' && text ? (
                <div className="border border-gray-200 dark:border-gray-700 rounded overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-700 px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">From: {appName} &lt;noreply@retailsmart.com&gt;</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">To: {to || '(not set)'}</p>
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{subject || '(no subject)'}</p>
                  </div>
                  <pre className="p-4 text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-sans">{text}</pre>
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
                  Select a template or write content to preview
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
