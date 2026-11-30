import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut, updatePassword } from 'firebase/auth';
import { auth } from '../firebase.js';

function LoginForm({fields, change, login, busy}) {
    return (
<form id="login-form" onSubmit={login}>

                            <label htmlFor="login-email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="login-email" value={fields["login-email"] || ""} onChange={change}
                                required
                                autoComplete="email" />

                            <label htmlFor="login-password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="login-password" value={fields["login-password"] || ""} onChange={change}
                                required
                                autoComplete="current-password" />

                            <button
                                className="primary-button"
                                type="submit" disabled={busy}>
                                Login
                            </button>

                        </form>
    );
}

function SignupForm({fields, change, signup, busy}) {
    return (
<form id="signup-form" onSubmit={signup}>

                            <label htmlFor="signup-email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="signup-email" value={fields["signup-email"] || ""} onChange={change}
                                required
                                autoComplete="email" />

                            <label htmlFor="signup-password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="signup-password" value={fields["signup-password"] || ""} onChange={change}
                                minLength="6"
                                required
                                autoComplete="new-password" />

                            <label htmlFor="signup-confirm-password">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                id="signup-confirm-password" value={fields["signup-confirm-password"] || ""} onChange={change}
                                minLength="6"
                                required
                                autoComplete="new-password" />

                            <button
                                className="primary-button"
                                type="submit" disabled={busy}>
                                Create Account
                            </button>

                        </form>
    );
}

function PasswordForm({fields, change, password, busy}) {
    return (
<form id="password-form" onSubmit={password}>

                            <label htmlFor="new-password">
                                New Password
                            </label>

                            <input
                                type="password"
                                id="new-password" value={fields["new-password"] || ""} onChange={change}
                                minLength="6"
                                required
                                autoComplete="new-password" />

                            <label htmlFor="confirm-new-password">
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                id="confirm-new-password" value={fields["confirm-new-password"] || ""} onChange={change}
                                minLength="6"
                                required
                                autoComplete="new-password" />

                            <button
                                className="primary-button"
                                type="submit" disabled={busy}>
                                Change Password
                            </button>

                        </form>
    );
}

export default function Login({user, ready}) {
    const [fields,setFields] = useState({});
    const [busy,setBusy] = useState(false);
    const [status,setStatus] = useState({text:'',error:false});
    const usesPassword = user?.providerData.some(p => p.providerId === 'password');
    const usesGoogle = user?.providerData.some(p => p.providerId === 'google.com');
    function change(event) { setFields(previous => ({...previous,[event.target.id]:event.target.value})); }
    async function run(action, loading, success) {
        if (busy) return;
        setBusy(true); setStatus({text:loading,error:false});
        try { await action(); setFields({}); setStatus({text:success,error:false}); }
        catch (error) {
            const messages = {'auth/invalid-credential':'The email or password is incorrect.','auth/email-already-in-use':'An account already exists with this email.','auth/requires-recent-login':'Please log out and log back in before changing your password.','auth/popup-closed-by-user':'Google sign-in was canceled.'};
            setStatus({text:messages[error.code] || error.message,error:true});
        } finally { setBusy(false); }
    }
    function login(event) { event.preventDefault(); run(() => signInWithEmailAndPassword(auth,fields['login-email'].trim(),fields['login-password']),'Logging in...','Login successful.'); }
    function signup(event) {
        event.preventDefault();
        if (fields['signup-password'] !== fields['signup-confirm-password']) { setStatus({text:'The passwords do not match.',error:true}); return; }
        run(() => createUserWithEmailAndPassword(auth,fields['signup-email'].trim(),fields['signup-password']),'Creating your account...','Account created successfully.');
    }
    function password(event) {
        event.preventDefault();
        if (fields['new-password'] !== fields['confirm-new-password']) { setStatus({text:'The new passwords do not match.',error:true}); return; }
        run(() => updatePassword(auth.currentUser,fields['new-password']),'Changing password...','Password changed successfully.');
    }
    function google() { run(() => signInWithPopup(auth,new GoogleAuthProvider()),'Opening Google sign-in...','Google sign-in successful.'); }
    function logout() { run(() => signOut(auth),'Logging out...','You have been logged out.'); }
    return (<main>


        <section className="introduction">

            <p className="eyebrow">Account</p>

            <h1>Login / Sign Up</h1>

            <p>
                Login or create an account to access the European
                Soccer Explorer.
            </p>

        </section>


        <section className="info-section">
{!ready && <p className="loading-message" role="status">Checking login status...</p>}

            <div id="logged-out-account" hidden={!!user || !ready}>

                <div className="auth-grid">

                    <div className="auth-card">

                        <h2>Login</h2>

                        <LoginForm fields={fields} change={change} login={login} busy={busy} />

                    </div>


                    <div className="auth-card">

                        <h2>Sign Up</h2>

                        <SignupForm fields={fields} change={change} signup={signup} busy={busy} />

                    </div>

                </div>


                <div className="google-login">

                    <p>Or continue with Google</p>

                    <button
                        id="google-login-button" onClick={google} disabled={busy}
                        className="secondary-button"
                        type="button">
                        Sign in with Google
                    </button>

                </div>

            </div>


            <div id="logged-in-account" hidden={!user || !ready}>

                <div className="auth-card">

                    <p className="eyebrow">
                        Account
                    </p>

                    <h2>You Are Logged In</h2>

                    <p>
                        Signed in as:
                        <strong id="user-email">{user?.email || "Google User"}</strong>
                    </p>

                    <p>
                        You now have access to the full website.
                    </p>


                    <div id="password-section" hidden={!usesPassword}>

                        <h3>Change Password</h3>

                        <PasswordForm fields={fields} change={change} password={password} busy={busy} />

                    </div>


                    <div id="google-password-section" hidden={!usesGoogle}>

                        <h3>Change Password</h3>

                        <p>
                            This account uses Google Sign-In. You can
                            manage your password and security settings
                            directly through your Google Account.
                        </p>

                        <a
                            className="primary-button"
                            href="https://myaccount.google.com/security"
                            target="_blank"
                            rel="noopener noreferrer">
                            Google Account Security
                        </a>

                    </div>


                    <div className="account-actions">

                        <Link className="primary-button" to="/explore">
                            Start Exploring
                        </Link>

                        <button
                            id="logout-button" onClick={logout} disabled={busy}
                            className="secondary-button"
                            type="button">
                            Logout
                        </button>

                    </div>

                </div>

            </div>


            <p
                id="auth-message"
                className={"auth-message " + (status.error ? "error-message" : "success-message")}
                role="status"
                aria-live="polite">{status.text}</p>

        </section>

    
</main>);
}
