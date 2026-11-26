import { useState } from 'react'
import LibraryButton from './LibraryButton'
import { useNavigate } from 'react-router'

function LibraryLogin() {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [hasAccount, setHasAnAccount] = useState(true)
    const navigate = useNavigate()

    function loginCheck() {
        if (userName === 'admin' && password === '12345') {
            navigate('/main')
        } else {
            alert('Invalid username or password.')
        }
    }

    function navigateBetweenLoginAndSignUp() {
        setHasAnAccount(!hasAccount)
    }

    return (
        <>
            {hasAccount ? (
                <div style={{ border: "3px solid indigo", marginTop: "200px" }}>
                    <div><h1>Sign In</h1></div>
                    <label>UserName:</label><input type='text'
                        placeholder='Enter your username'
                        onChange={e => setUserName(e.target.value)} /><br />
                    <label>Password:</label><input type='password'
                        onChange={e => setPassword(e.target.value)} /><br />
                    <div><LibraryButton buttonLabel="LOGIN"
                        buttonAction={loginCheck} /></div>
                    <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Don't you have an account?" />
                </div>
            ) : (
                <div style={{ border: "3px solid darkBlue", marginTop: "200px" }}>
                    <div><h1>Sign Up</h1></div>
                    <label>Student ID:</label><input type='text'
                        placeholder='Enter your student ID' /><br />
                    <label>Email:</label><input type='email'
                        /><br />
                    <label>Password:</label><input type='password'
                        onChange={e => setPassword(e.target.value)} /><br />
                    <div><LibraryButton buttonLabel="Create Account"
                        buttonAction={loginCheck} /></div>
                    <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Already have an account?" />
                </div>
            )}
        </>
    );
}

export default LibraryLogin