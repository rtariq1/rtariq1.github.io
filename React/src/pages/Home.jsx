import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
<section className="hero">

            <div className="hero-content">

                <p className="eyebrow">
                    Explore European Soccer
                </p>

                <h1>
                    European Soccer Club Explorer
                </h1>

                <p className="hero-text">
                    Discover some of Europe's most well known soccer clubs.
                    Explore teams from England, Spain, Germany, and Italy while
                    learning about their history, stadiums, and achievements.
                </p>

                <Link className="primary-button"
                   to="/login">
                    Login to Start Exploring
                </Link>

            </div>


            <div className="hero-image">

                <img
                    src="img/soccer-stadium.jpg"
                    alt="A soccer stadium filled with fans" />

            </div>

        </section>
    );
}

function Introduction() {
    return (
<section className="introduction">

            <p className="eyebrow">
                About the Website
            </p>

            <h2>
                Explore the Game
            </h2>

            <p>
                European soccer has some of the most famous clubs and
                passionate supporters in the world. Soccer Explorer makes it
                easy to choose a country, select a club, and learn more about
                that team's background and accomplishments.
            </p>

        </section>
    );
}

function DiscoverFeatures() {
    return (
<section className="discover">

            <div className="section-heading">

                <p className="eyebrow">
                    Learn More
                </p>

                <h2>
                    What You Can Discover
                </h2>

            </div>


            <div className="feature-grid">

                <article className="feature-card">

                    <span
                        className="feature-icon"
                        aria-hidden="true">
                    </span>

                    <h3>
                        Club Histories
                    </h3>

                    <p>
                        Learn about the history and background of each
                        soccer club.
                    </p>

                </article>


                <article className="feature-card">

                    <span
                        className="feature-icon"
                        aria-hidden="true">
                    </span>

                    <h3>
                        Stadiums
                    </h3>

                    <p>
                        Discover the stadiums where these famous clubs play.
                    </p>

                </article>


                <article className="feature-card">

                    <span
                        className="feature-icon"
                        aria-hidden="true">
                    </span>

                    <h3>
                        Achievements
                    </h3>

                    <p>
                        Explore major accomplishments and important moments
                        from each club.
                    </p>

                </article>


                <article className="feature-card">

                    <span
                        className="feature-icon"
                        aria-hidden="true">
                    </span>

                    <h3>
                        Club Details
                    </h3>

                    <p>
                        Find information such as the club's city, founding
                        year, colors, and other facts.
                    </p>

                </article>

            </div>

        </section>
    );
}

function ExploreCallout() {
    return (
<section className="explore-callout">

            <h2>
                Ready to Find a Club?
            </h2>

            <p>
                Login or create an account to access the European Soccer
                Explorer.
            </p>

            <Link className="secondary-button"
               to="/login">
                Login / Sign Up
            </Link>

        </section>
    );
}

export default function Home() {
    return (
        <main>
            <Hero />
            <Introduction />
            <DiscoverFeatures />
            <ExploreCallout />
        </main>
    );
}
