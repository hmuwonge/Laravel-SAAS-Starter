'use client'

export default function TwoFactorChallengePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Two-Factor Authentication</h1>
        <p className="text-center text-muted-foreground">
          Enter your authentication code.
        </p>
      </div>
    </div>
  )
}
