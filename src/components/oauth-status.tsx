'use client'

export function OAuthStatus() {
  const githubClientId = process.env.GITHUB_CLIENT_ID
  const googleClientId = process.env.GOOGLE_CLIENT_ID

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
      <h3 className="font-semibold text-blue-800 mb-2">OAuth Configuration Status</h3>
      <div className="text-sm text-blue-700 space-y-2">
        <div className="flex items-center justify-between">
          <span>GitHub OAuth:</span>
          <span className={`px-2 py-1 rounded text-xs ${
            githubClientId && githubClientId !== 'your_github_client_id' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {githubClientId && githubClientId !== 'your_github_client_id' ? '✅ Configured' : '⚠️ Not Configured'}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Google OAuth:</span>
          <span className={`px-2 py-1 rounded text-xs ${
            googleClientId && googleClientId !== 'your_google_client_id' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {googleClientId && googleClientId !== 'your_google_client_id' ? '✅ Configured' : '⚠️ Not Configured'}
          </span>
        </div>
        {githubClientId && githubClientId !== 'your_github_client_id' && (
          <div className="mt-2 p-2 bg-green-50 rounded text-xs">
            <p><strong>GitHub Client ID:</strong> {githubClientId}</p>
            <p className="text-green-600 mt-1">
              ✅ Don't forget to configure these credentials in your Supabase dashboard!
            </p>
          </div>
        )}
        {(!githubClientId || githubClientId === 'your_github_client_id') && (
          <div className="mt-2 p-2 bg-yellow-50 rounded text-xs">
            <p className="text-yellow-700">
              Follow the GITHUB_OAUTH_SETUP.md guide to configure GitHub OAuth.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}