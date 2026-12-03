"use client";

import { useMemo, useState } from "react";
import {
  Menu, X, Crown, Search, ChevronRight, Home, Gamepad2,
  Trophy, Gift, CircleHelp, ShieldCheck, Clock3, Sparkles,
  Flame, Star, Dice5
} from "lucide-react";

const games = [
  { name: "Neon Reels", type: "Slots", label: "POPULAR", icon: "🎰", tone: "reels", description: "A colourful slot-style free-play demo." },
  { name: "Roulette Royale", type: "Roulette", label: "CLASSIC", icon: "🎡", tone: "roulette", description: "Explore a roulette-inspired table." },
  { name: "Blackjack 21", type: "Blackjack", label: "TABLE GAME", icon: "🂡", tone: "blackjack", description: "Practice with a classic card-game format." },
  { name: "Royal Poker", type: "Poker", label: "CARD GAME", icon: "♠", tone: "poker", description: "A friendly poker-inspired experience." },
  { name: "Golden Baccarat", type: "Baccarat", label: "TABLE GAME", icon: "♦", tone: "baccarat", description: "Discover a classic card-table format." },
];

const categories = ["All Games", "Slots", "Roulette", "Blackjack", "Poker", "Baccarat"];

export default function Home() {
  const [category, setCategory] = useState("All Games");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  const visibleGames = useMemo(() => games.filter((game) => {
    const categoryMatch = category === "All Games" || game.type === category;
    const searchMatch = game.name.toLowerCase().includes(search.toLowerCase()) ||
      game.type.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [category, search]);

  function openDemo(name: string) {
    setNotice(`${name}: the free-play demo is coming soon. No deposits, wagers or cash prizes.`);
  }

  return (
    <main className="app-shell">
      <div className="notice-bar"><span className="live-dot" /> EMBER ROYALE SOCIAL CLUB <span className="notice-divider">·</span> FREE TO PLAY <span className="notice-divider">·</span> VIRTUAL CREDITS ONLY</div>
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <a className="brand" href="#"><span className="brand-icon"><Crown size={19}/></span><span>EMBER<span className="brand-accent">ROYALE</span><small>THE SOCIAL GAME LOUNGE</small></span></a>
        <div className="top-search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search games..." aria-label="Search games"/></div>
        <div className="top-actions"><span className="free-pill"><Sparkles size={14}/> FREE PLAY</span><button className="help-button" onClick={() => setNotice("Welcome to Ember Royale. All games are free-play experiences.")}><CircleHelp size={18}/></button></div>
      </header>

      <div className="layout">
        <aside className={menuOpen ? "sidebar sidebar-open" : "sidebar"}>
          <div className="side-label">MENU</div>
          <a className="side-link active" href="#"><Home size={17}/> Lobby</a>
          <a className="side-link" href="#games"><Gamepad2 size={17}/> All games</a>
          <a className="side-link" href="#featured"><Flame size={17}/> Featured</a>
          <a className="side-link" href="#about"><Trophy size={17}/> About us</a>
          <div className="side-divider"/>
          <div className="side-label">GAME CATEGORIES</div>
          {categories.slice(1).map((item) => <button key={item} className="side-link side-filter" onClick={() => {setCategory(item);setMenuOpen(false);document.getElementById("games")?.scrollIntoView({behavior:"smooth"});}}><span className="category-dot"/> {item}</button>)}
          <div className="sidebar-bottom"><ShieldCheck size={17}/><span><b>Play for fun</b><small>No real-money play</small></span></div>
        </aside>

        <div className="content">
          <section className="hero-banner" id="featured">
            <div className="hero-copy">
              <div className="eyebrow"><span className="live-dot"/> WELCOME TO EMBER ROYALE</div>
              <h1>Find your<br/><em>game night.</em></h1>
              <p>Good games. Great atmosphere. All the fun, with nothing at stake.</p>
              <a className="hero-button" href="#games">Explore the lobby <ChevronRight size={17}/></a>
              <div className="hero-meta"><span><ShieldCheck size={14}/> Free virtual play</span><span><Star size={14}/> Entertainment first</span></div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-orb orb-a"/><div className="hero-orb orb-b"/>
              <div className="floating-chip chip-a">ER</div><div className="floating-chip chip-b">✦</div>
              <div className="hero-playing-card"><small>EMBER ROYALE</small><strong>♠</strong><span>PLAY YOUR WAY</span></div>
              <div className="hero-glow"/>
            </div>
            <div className="banner-bottom"><span>THE SOCIAL GAME LOUNGE</span><span>01 — EXPLORE</span></div>
          </section>

          <section className="quick-stats">
            <div><span className="stat-icon"><Gamepad2 size={17}/></span><span><b>5</b><small>Game experiences</small></span></div>
            <div><span className="stat-icon"><Gift size={17}/></span><span><b>100%</b><small>Free to play</small></span></div>
            <div><span className="stat-icon"><ShieldCheck size={17}/></span><span><b>Just for fun</b><small>No cash prizes</small></span></div>
          </section>

          <section className="games-section" id="games">
            <div className="section-heading"><div><div className="section-kicker">PICK YOUR NEXT GAME</div><h2>Game <em>lobby</em></h2></div><a href="#games" className="view-all">Browse lobby <ChevronRight size={15}/></a></div>
            <div className="category-tabs">
              {categories.map((item) => <button key={item} className={category === item ? "category-tab selected" : "category-tab"} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div className="game-grid">
              {visibleGames.map((game) => <article className="game-card" key={game.name}>
                <div className={`game-art ${game.tone}`}><span className="game-label">{game.label}</span><span className="game-emoji">{game.icon}</span><span className="art-shine">✦</span></div>
                <div className="game-details"><div><small>{game.type.toUpperCase()}</small><h3>{game.name}</h3><p>{game.description}</p></div><button className="game-open" onClick={() => openDemo(game.name)} aria-label={`Open ${game.name} demo`}><ChevronRight size={19}/></button></div>
              </article>)}
              {visibleGames.length === 0 && <div className="empty-state">No games match that search. Try another title or category.</div>}
            </div>
            {notice && <div className="notice-message" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss message">×</button></div>}
          </section>

          <section className="about-panel" id="about"><div className="about-icon"><ShieldCheck size={23}/></div><div><div className="section-kicker">OUR SOCIAL PLAY PROMISE</div><h2>Entertainment, <em>not stakes.</em></h2><p>Ember Royale is a free-to-play social gaming concept. Virtual credits, if introduced, will have no cash value and cannot be bought, transferred, exchanged or redeemed for prizes.</p></div><div className="about-badges"><span><Clock3 size={15}/> Take breaks</span><span><Gift size={15}/> Free entertainment</span></div></section>

          <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-icon"><Crown size={17}/></span><span>EMBER<span className="brand-accent">ROYALE</span><small>THE SOCIAL GAME LOUNGE</small></span></a><div className="footer-links"><a href="#about">About</a><a href="#about">Responsible play</a><a href="mailto:support@example.com">Support</a></div><p>© 2026 Ember Royale. Free-to-play social gaming concept.</p><small className="footer-disclaimer">For entertainment only. No real-money gambling, deposits, wagering, cash prizes or withdrawals.</small></footer>
        </div>
      </div>
      <nav className="mobile-bottom"><a className="mobile-active" href="#"><Home size={18}/>Home</a><a href="#games"><Gamepad2 size={18}/>Games</a><a href="#featured"><Flame size={18}/>Featured</a><a href="#about"><ShieldCheck size={18}/>Safety</a></nav>
    </main>
  );
}
