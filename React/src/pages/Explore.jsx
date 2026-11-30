import React, { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase.js';

function CountryGrid({countries, select}) {
    return <div className="country-grid">{countries.map(country => (
        <button key={country.name} type="button" className="country-card" aria-label={'Explore soccer clubs from '+country.name} style={{backgroundImage:`linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url('${country.flag}')`}} onClick={() => select(country)}>
            <span className="country-name">{country.name}</span>
            <span className="country-description">{country.description}</span>
            <span className="country-view-text">Explore {country.name} →</span>
        </button>
    ))}</div>;
}
function ClubGrid({country, select}) {
    return <div className="club-grid">{country.clubs.map(club => (
        <button key={club.name} type="button" className="club-card" aria-label={'View information about '+club.name} onClick={() => select(club)}>
            <img src={club.badge} alt={club.name+' badge'} />
            <span className="club-title" style={{fontWeight: "bold"}}>{club.name}</span>
            <span className="club-view-text">View Club →</span>
        </button>
    ))}</div>;
}
function StoryRow({label, story, reverse}) {
    return <div className={'story-row'+(reverse?' story-row-reverse':'')}>
        <div className="story-text"><p className="eyebrow">{label}</p><h2>{story.heading}</h2>{story.paragraphs.map((paragraph,i) => <p key={i}>{paragraph}</p>)}</div>
        <div className="story-image"><img src={story.image} alt={story.imageAlt} /></div>
    </div>;
}
function SectionHeading({eyebrow,title}) {
    return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>;
}
function Facts({facts}) {
    return <section className="club-information"><SectionHeading eyebrow="Club Details" title="Club Information" />
        <div className="facts-grid">{facts.map((fact,i) => <article className="fact-card" key={i}><h3>{fact.label}</h3><p>{fact.value}</p></article>)}</div>
    </section>;
}
function AchievementBlock({block}) {
    if (block.type === 'subheading') return <h3>{block.text}</h3>;
    if (block.type === 'paragraph') return <p>{block.text}</p>;
    if (block.type === 'list') return <ul>{block.items.map((item,i) => <li key={i}>{item.label ? <><strong>{item.label}:</strong> {item.value}</> : item.text}</li>)}</ul>;
    return null;
}
function Achievement({achievement}) {
    return <section className="achievements-section"><SectionHeading eyebrow={achievement.eyebrow} title={achievement.title} />
        <div className="achievements-card">{achievement.blocks.map((block,i) => <AchievementBlock key={i} block={block} />)}</div>
    </section>;
}
function ClubProfile({club}) {
    return <div className="dynamic-club-page">
        <section className="club-story"><StoryRow label="Introduction" story={club.introduction} /><StoryRow label="About the Club" story={club.about} reverse /></section>
        <Facts facts={club.facts} />
        {club.achievements.map((achievement,i) => <Achievement key={i} achievement={achievement} />)}
    </div>;
}
export default function Explore() {
    const [data,setData] = useState(null);
    const [error,setError] = useState('');
    const [country,setCountry] = useState(null);
    const [club,setClub] = useState(null);
    useEffect(() => {
        let active = true;
        getDoc(doc(db,'soccerData','main')).then(snapshot => {
            if (!snapshot.exists()) throw new Error('Soccer data was not found in Firebase.');
            const result = snapshot.data();
            if (!Array.isArray(result.countries)) throw new Error('Invalid soccer data.');
            if (active) setData(result);
        }).catch(err => { if (active) setError('The soccer information could not be loaded from Firebase. '+err.message); });
        return () => { active = false; };
    }, []);
    function selectCountry(value) { setCountry(value); setClub(null); window.scrollTo({top:0,behavior:'smooth'}); }
    function selectClub(value) { setClub(value); window.scrollTo({top:0,behavior:'smooth'}); }
    const title = error ? 'Soccer Data Error' : club ? club.name : country ? 'Choose a '+country.name+' Club' : 'Choose a Country';
    const description = error ? 'There was a problem loading the soccer information.' : club ? 'Discover the history, stadium, legendary players, major trophies, records, and interesting facts about '+club.name+'.' : country ? 'You selected '+country.name+'. Choose one of the four clubs below to learn about its history, stadium, club information, and major achievements.' : 'Start exploring European soccer by choosing a country. Your selection will show you four clubs from that country.';
    return <main>
        <section className="choice-section">
            <div className="choice-heading"><p className="eyebrow" id="step-label">{error?'Error':club?'Club Profile':country?'Step 2 of 2':'Step 1 of 2'}</p><h1 id="explore-title">{title}</h1><p id="explore-description">{description}</p></div>
            <div id="explore-content" aria-live="polite">
                {error ? <div className="error-message"><h2>Unable to Load Soccer Data</h2><p>{error}</p></div> : !data ? <p className="loading-message" role="status">Loading soccer data...</p> : club ? <ClubProfile club={club} /> : country ? <ClubGrid country={country} select={selectClub} /> : <CountryGrid countries={data.countries} select={selectCountry} />}
            </div>
            <div className="dynamic-navigation">
                {country && !error && <button id="back-button" className="back-button" type="button" onClick={() => club?selectClub(null):selectCountry(null)}>{club?'← Back to '+country.name+' Clubs':'← Back'}</button>}
                {club && !error && <button id="restart-button" className="back-button" type="button" onClick={() => selectCountry(null)}>Choose Another Country</button>}
            </div>
        </section>
        {!club && !error && <section className="navigation-help" id="navigation-help"><h2>How It Works</h2><p>First, choose a country. Next, choose one of the four clubs from that country. The final selection will display information about the club, including its history, stadium, achievements, top scorer, and other facts.</p></section>}
    </main>;
}
