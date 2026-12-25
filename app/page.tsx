"use client";
import { useState } from "react";
const events = [
  { name: "Concerts & Music", icon: "🎵", description: "Discover live music and concerts worldwide." },
  { name: "Football", icon: "⚽", description: "Find tickets for football matches." },
  { name: "Basketball", icon: "🏀", description: "Experience basketball live." },
  { name: "Festivals", icon: "🎉", description: "Explore festivals and special events." },
  { name: "Entertainment", icon: "🎭", description: "Discover unforgettable entertainment." },
  { name: "Other Sports", icon: "🏆", description: "Find tickets for sporting events." },
];
export default function Home() {
  const [search, setSearch] = useState("");
  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">WELCOME TO GLOBAL TICKET HUB</p>
        <h1>Your Gateway to <span>Every Experience.</span></h1>
        <p className="hero-text">
          Discover events, secure your tickets, and experience unforgettable
          moments anywhere in the world.
        </p>
        <a href="#events" className="gold-button">Explore Events</a>
      </section>
      <section className="events" id="events">
        <p className="eyebrow">EXPLORE THE WORLD</p>
        <h2>Find Your Next Experience</h2>
        <p className="section-text">
          From live concerts to major sporting events, find an experience
          worth remembering.
        </p>
        <input
          className="search"
          type="search"
          placeholder="Search event categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="event-grid">
          {filteredEvents.map((event) => (
            <article className="event-card" key={event.name}>
              <div className="event-icon">{event.icon}</div>
              <h3>{event.name}</h3>
              <p>{event.description}</p>
              <a href="#seller">Explore category →</a>
            </article>
          ))}
        </div>
        {filteredEvents.length === 0 && (
          <p>No matching categories found. Try another search.</p>
        )}
      </section>
      <section className="seller" id="seller">
        <p className="eyebrow">FOR EVENT ORGANIZERS & AUTHORIZED SELLERS</p>
        <h2>List Your Events on Global Ticket Hub</h2>
        <p>
          Reach customers around the world. Seller accounts are subject to
          identity and authorization verification.
        </p>
        <a href="mailto:hello@globaltickethub.com" className="gold-button">
          Contact Our Team
        </a>
      </section>
      <section className="trust">
        <h2>Tickets You Can Trust</h2>
        <p>
          We aim to provide a secure marketplace featuring verified event
          organizers and authorized ticket sellers.
        </p>
      </section>
    </main>
  );
}
