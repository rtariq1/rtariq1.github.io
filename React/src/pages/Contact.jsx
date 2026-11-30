import React from 'react';
import { Link } from 'react-router-dom';

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase.js';
const empty = {name:'', email:'', country:'', club:'', message:''};
function ContactForm() {
    const [fields, setFields] = useState(empty);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState({text:'', error:false});
    function change(event) {
        setFields(previous => ({...previous, [event.target.name]:event.target.value}));
    }
    async function submit(event) {
        event.preventDefault();
        if (busy) return;
        const {name,email,country,club,message} = fields;
        if (!auth.currentUser || !name.trim() || !email.trim() || !message.trim()) {
            setStatus({text:'Please log in and complete all required fields.',error:true}); return;
        }
        setBusy(true); setStatus({text:'Sending your message...',error:false});
        try {
            await addDoc(collection(db,'contactMessages'), {name:name.trim(),email:email.trim(),favoriteCountry:country,favoriteClub:club.trim(),message:message.trim(),userId:auth.currentUser.uid,submittedAt:serverTimestamp()});
            setFields(empty); setStatus({text:'Your message was successfully submitted.',error:false});
        } catch (error) {
            setStatus({text:'Your message could not be submitted. '+error.message,error:true});
        } finally { setBusy(false); }
    }
    return (
<div className="contact-form-container">

                <h2>Send a Message</h2>

                <p>
                    Complete the fields below to share your information.
                </p>


                <form
                    id="contact-form"
                    className="contact-form" onSubmit={submit}>

                    <div className="form-group">

                        <label htmlFor="name">
                            Name
                        </label>

                        <input
                            type="text"
                            id="name" value={fields.name} onChange={change}
                            name="name"
                            placeholder="Enter your name"
                            required />

                    </div>


                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="email" value={fields.email} onChange={change}
                            name="email"
                            placeholder="Enter your email address"
                            required />

                    </div>


                    <div className="form-group">

                        <label htmlFor="country">
                            Favorite Soccer Country
                        </label>

                        <select
                            id="country" value={fields.country} onChange={change}
                            name="country">

                            <option value="">
                                Select a country
                            </option>

                            <option value="England">
                                England
                            </option>

                            <option value="Spain">
                                Spain
                            </option>

                            <option value="Germany">
                                Germany
                            </option>

                            <option value="Italy">
                                Italy
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>


                    <div className="form-group">

                        <label htmlFor="club">
                            Favorite Club
                        </label>

                        <input
                            type="text"
                            id="club" value={fields.club} onChange={change}
                            name="club"
                            placeholder="Enter your favorite club" />

                    </div>


                    <div className="form-group">

                        <label htmlFor="message">
                            Message
                        </label>

                        <textarea
                            id="message" value={fields.message} onChange={change}
                            name="message"
                            rows="6"
                            placeholder="Tell us what you think about the website"
                            required></textarea>

                    </div>


                    <button
                        id="contact-submit"
                        className="form-button"
                        type="submit" disabled={busy}>
                        {busy ? "Sending..." : "Send Message"}
                    </button>


                    <p
                        id="contact-status"
                        className={"contact-status " + (status.error ? "error-message" : "success-message")}
                        role="status"
                        aria-live="polite">{status.text}</p>

                </form>

            </div>
    );
}
function ContactInfo() { return (
<div className="contact-info">

                <p className="eyebrow">Your Opinion</p>

                <h2>Tell Us About Your Soccer Interests</h2>

                <p>
                    European Soccer Explorer was created to make learning
                    about European soccer clubs simple and organized.
                    Your feedback can help improve the website and the
                    information it provides.
                </p>

                <p>
                    You can use this form to tell us your favorite country,
                    favorite club, or anything else you would like to see
                    added to the website.
                </p>


                <div className="contact-detail">

                    <h3>Countries Featured</h3>

                    <p>
                        England, Spain, Germany, and Italy
                    </p>

                </div>


                <div className="contact-detail">

                    <h3>Clubs Featured</h3>

                    <p>
                        The website currently includes 16 soccer clubs
                        from four major European soccer countries.
                    </p>

                </div>


                <div className="contact-detail">

                    <h3>Website Purpose</h3>

                    <p>
                        Learn about club history, stadiums, achievements,
                        legendary players, and European soccer.
                    </p>

                </div>

            </div>


            
); }
export default function Contact() { return (
<main>
<section className="contact-hero">

            <p className="eyebrow">Get in Touch</p>

            <h1>Contact Us</h1>

            <p>
                Have a favorite club or want to share your thoughts about
                European soccer? Use the form below to send your information
                and feedback.
            </p>

        </section>
<section className="contact-section"><ContactInfo /><ContactForm /></section>
<section className="form-note">

            <h2>Your Feedback Matters</h2>

            <p>
                Your message will be securely submitted and stored
                so your feedback can be reviewed.
            </p>

        </section>
<section className="explore-callout">

            <h2>Keep Exploring</h2>

            <p>
                Visit the club explorer to learn more about teams from
                England, Spain, Germany, and Italy.
            </p>

            <Link className="secondary-button" to="/explore">
                Explore Soccer Clubs
            </Link>

        </section>
</main>
); }
