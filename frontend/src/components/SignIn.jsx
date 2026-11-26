import { useState } from 'react'

function SignIn({ onSignIn }) {
  const [isCreatingAccount, setIsCreatingAccount] = useState(false)
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [studentId, setStudentId] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (isCreatingAccount) {
      setMessage('Account creation is not connected to a backend yet.')
      setIsCreatingAccount(false)
      setPassword('')
      return
    }

    onSignIn()
  }

  return (
    <main className="auth-page">
      <h1>{isCreatingAccount ? 'Sign Up' : 'Sign In'}</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        {isCreatingAccount ? (
          <>
            <label className="auth-form-row" htmlFor="sign-up-student-id">
              <span>Student ID:</span>
              <input
                id="sign-up-student-id"
                type="text"
                placeholder="Enter your student ID"
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                required
              />
            </label>
            <label className="auth-form-row" htmlFor="sign-up-email">
              <span>Email:</span>
              <input
                id="sign-up-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
          </>
        ) : (
          <label className="auth-form-row" htmlFor="sign-in-username">
            <span>UserName:</span>
            <input
              id="sign-in-username"
              type="text"
              placeholder="Enter your username"
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              required
            />
          </label>
        )}
        <label className="auth-form-row" htmlFor="sign-in-password">
          <span>Password:</span>
          <input
            id="sign-in-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <button type="submit">{isCreatingAccount ? 'CREATE ACCOUNT' : 'LOGIN'}</button>
      </form>
      <button
        className="auth-toggle"
        type="button"
        onClick={() => {
          setMessage('')
          setIsCreatingAccount((current) => !current)
        }}
      >
        {isCreatingAccount ? 'Already have an account?' : "Don't you have an account?"}
      </button>
      {message && <p className="auth-message" role="status">{message}</p>}
    </main>
  )
}

export default SignIn
