import React from 'react';
import { Link } from 'react-router-dom';

function InfoHero() {
    return (
<section className="info-hero">

            <p className="eyebrow">Learn the Game</p>

            <h1>Understanding European Soccer</h1>

            <p>
                European soccer can be confusing if you are new to the sport.
                Learn how leagues, promotion and relegation, European
                competitions, and common soccer terms work.
            </p>

        </section>
    );
}

function LeagueOverview() {
    return (
<section className="soccer-info-section">

            <div className="info-content">

                <p className="eyebrow">League System</p>

                <h2>How Soccer Leagues Work</h2>

                <p>
                    European soccer clubs compete in domestic leagues within
                    their own countries. Unlike many American sports leagues,
                    teams normally play each opponent more than once during
                    a season and earn points based on their results.
                </p>

                <p>
                    A team receives three points for a win, one point for a
                    draw, and zero points for a loss. The points are added
                    throughout the season to create the league table.
                </p>

                <p>
                    The team with the most points at the end of the season
                    normally becomes the league champion. If teams finish
                    level on points, rules such as goal difference may be
                    used to separate them.
                </p>

            </div>

            <div className="league-grid">

                <article className="league-card">
                    <h3>England</h3>
                    <p className="league-name">Premier League</p>
                    <p>
                        The Premier League is the highest level of the
                        English soccer league system.
                    </p>
                </article>

                <article className="league-card">
                    <h3>Spain</h3>
                    <p className="league-name">La Liga</p>
                    <p>
                        La Liga is the top professional soccer division
                        in Spain.
                    </p>
                </article>

                <article className="league-card">
                    <h3>Germany</h3>
                    <p className="league-name">Bundesliga</p>
                    <p>
                        The Bundesliga is the highest level of professional
                        soccer in Germany.
                    </p>
                </article>

                <article className="league-card">
                    <h3>Italy</h3>
                    <p className="league-name">Serie A</p>
                    <p>
                        Serie A is the top level of the Italian soccer
                        league system.
                    </p>
                </article>

            </div>

        </section>
    );
}

function CompetitionProcess() {
    return (
<section className="soccer-info-section alternate-info">

            <div className="info-content">

                <p className="eyebrow">Moving Between Leagues</p>

                <h2>Promotion and Relegation</h2>

                <p>
                    One major difference between European soccer and many
                    American professional sports is promotion and relegation.
                    Clubs can move between different levels of their country's
                    soccer system depending on how well they perform.
                </p>

                <p>
                    Teams that finish near the bottom of a top league may be
                    relegated to the division below it. At the same time,
                    successful teams from the lower division can be promoted
                    to replace them.
                </p>

                <p>
                    This system makes the bottom of the league table important
                    because teams are not only competing for championships.
                    Some clubs are also fighting to remain in the highest
                    division.
                </p>

            </div>


            <div className="process-grid">

                <article className="process-card">
                    <span className="process-number">1</span>
                    <h3>Compete</h3>
                    <p>
                        Clubs compete throughout the season and collect
                        points from wins and draws.
                    </p>
                </article>

                <article className="process-card">
                    <span className="process-number">2</span>
                    <h3>League Table</h3>
                    <p>
                        The results determine where each club finishes
                        in the league standings.
                    </p>
                </article>

                <article className="process-card">
                    <span className="process-number">3</span>
                    <h3>Move Divisions</h3>
                    <p>
                        Some top teams are promoted while some bottom teams
                        are relegated.
                    </p>
                </article>

            </div>

        </section>
    );
}

function EuropeanCompetitions() {
    return (
<section className="soccer-info-section">

            <div className="info-content">

                <p className="eyebrow">Beyond Domestic Soccer</p>

                <h2>European Competitions</h2>

                <p>
                    Clubs can also qualify for competitions that include
                    teams from different European countries. Qualification
                    usually depends on a club's performance in its domestic
                    league or cup competitions.
                </p>

                <p>
                    These tournaments allow clubs from countries such as
                    England, Spain, Germany, and Italy to compete against
                    one another during the same season.
                </p>

            </div>


            <div className="competition-grid">

                <article className="competition-card">
                    <span className="competition-icon" aria-hidden="true"></span>

                    <h3>UEFA Champions League</h3>

                    <p>
                        The Champions League is Europe's most prestigious
                        club competition and features many of the continent's
                        strongest teams.
                    </p>
                </article>


                <article className="competition-card">
                    <span className="competition-icon" aria-hidden="true"></span>

                    <h3>UEFA Europa League</h3>

                    <p>
                        The Europa League is another major European tournament
                        that gives clubs from across Europe an opportunity
                        to compete for an international trophy.
                    </p>
                </article>


                <article className="competition-card">
                    <span className="competition-icon" aria-hidden="true"></span>

                    <h3>UEFA Conference League</h3>

                    <p>
                        The Conference League provides another European
                        competition for clubs that qualify through their
                        domestic competitions.
                    </p>
                </article>

            </div>

        </section>
    );
}

function SoccerAchievements() {
    return (
<section className="soccer-info-section alternate-info">

            <div className="info-content">

                <p className="eyebrow">Cup Competitions</p>

                <h2>Domestic Cups</h2>

                <p>
                    League competitions are not the only trophies available
                    to European clubs. Countries also organize domestic cup
                    competitions that are separate from the regular league
                    season.
                </p>

                <p>
                    Cup tournaments normally use knockout matches. A club
                    that loses can be eliminated from the competition, while
                    the winner advances toward the final.
                </p>

            </div>


            <div className="league-grid">

                <article className="league-card">
                    <h3>FA Cup</h3>
                    <p className="league-name">England</p>
                    <p>
                        One of the oldest and most famous domestic cup
                        competitions in soccer.
                    </p>
                </article>

                <article className="league-card">
                    <h3>Copa del Rey</h3>
                    <p className="league-name">Spain</p>
                    <p>
                        Spain's major domestic knockout cup competition.
                    </p>
                </article>

                <article className="league-card">
                    <h3>DFB-Pokal</h3>
                    <p className="league-name">Germany</p>
                    <p>
                        Germany's major national knockout cup tournament.
                    </p>
                </article>

                <article className="league-card">
                    <h3>Coppa Italia</h3>
                    <p className="league-name">Italy</p>
                    <p>
                        Italy's main domestic knockout cup competition.
                    </p>
                </article>

            </div>

        </section>
    );
}

function SoccerTerms() {
    return (
<section className="soccer-info-section">

            <div className="info-content">

                <p className="eyebrow">Soccer Vocabulary</p>

                <h2>Common Soccer Terms</h2>

                <p>
                    Knowing a few common terms makes European soccer easier
                    to understand. These words are regularly used when
                    discussing clubs, leagues, and competitions.
                </p>

            </div>


            <div className="terms-grid">

                <article className="term-card">
                    <h3>League</h3>
                    <p>
                        A season-long competition where clubs earn points
                        based on match results.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Table</h3>
                    <p>
                        The standings that show each team's position,
                        points, wins, draws, and losses.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Derby</h3>
                    <p>
                        A match between clubs with a strong local or
                        regional rivalry.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Goal Difference</h3>
                    <p>
                        The difference between the number of goals a team
                        scores and the number it allows.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Clean Sheet</h3>
                    <p>
                        A match in which a team does not allow its opponent
                        to score a goal.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Hat-Trick</h3>
                    <p>
                        When one player scores three goals in the same match.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Transfer</h3>
                    <p>
                        The process of a player moving from one soccer club
                        to another.
                    </p>
                </article>

                <article className="term-card">
                    <h3>Extra Time</h3>
                    <p>
                        Additional playing time used in some knockout matches
                        when the score is tied after regulation.
                    </p>
                </article>

            </div>

        </section>
    );
}

function ExploreCallout() {
    return (
<section className="explore-callout">

            <h2>Ready to Explore the Clubs?</h2>

            <p>
                Choose a country and discover clubs from England,
                Spain, Germany, and Italy.
            </p>

            <Link className="secondary-button" to="/explore">
                Explore Soccer Clubs
            </Link>

        </section>
    );
}

export default function Info() {
    return (
        <main>
            <InfoHero />
            <LeagueOverview />
            <CompetitionProcess />
            <EuropeanCompetitions />
            <SoccerAchievements />
            <SoccerTerms />
            <ExploreCallout />
        </main>
    );
}
