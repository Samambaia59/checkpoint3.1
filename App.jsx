import React, { useState, useEffect } from "react";

const db = [
  { id: 1, t: "MONOCHROMATIC", a: "$uicideboy$", c: "⛓️" },
  { id: 2, t: "Goosebumps", a: "Travis Scott", c: "🦇" },
  { id: 3, t: "Bones", a: "Imagine Dragons", c: "💀" },
  { id: 4, t: "Redrum", a: "21 Savage", c: "🔪" },
];

export default function App() {
  const [view, setView] = useState("home");
  const [pls, setPls] = useState([]);
  const [likes, setLikes] = useState(new Set());
  const [search, setSearch] = useState("");
  const [curr, setCurr] = useState(null);
  const [play, setPlay] = useState(false);
  const [prog, setProg] = useState(0);
  const [newPl, setNewPl] = useState("");

  useEffect(() => {
    let tm;
    if (play && curr) {
      tm = setInterval(() => setProg((p) => (p >= 100 ? 0 : p + 0.5)), 100);
    }
    return () => clearInterval(tm);
  }, [play, curr]);

  const toggleLike = (id) => {
    const n = new Set(likes);
    n.has(id) ? n.delete(id) : n.add(id);
    setLikes(n);
  };

  const addPl = () => {
    if (newPl) {
      setPls([...pls, newPl]);
      setNewPl("");
    }
  };

  const playMusic = (m) => {
    if (curr?.id === m.id) setPlay(!play);
    else {
      setCurr(m);
      setPlay(true);
      setProg(0);
    }
  };

  const getList = () => {
    let list = view === "liked" ? db.filter((m) => likes.has(m.id)) : db;
    return list.filter((m) => m.t.toLowerCase().includes(search.toLowerCase()));
  };

  return (
    <div className="app">
      <style>{`
        :root { --red: #ff0000; --dark-red: #8a0000; --bg: #050505; --bg-sec: #111; --text-muted: #666; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Arial Black', Impact, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        body { background: var(--bg); color: #fff; overflow: hidden; }
        .app { display: flex; height: 100vh; flex-direction: column; }
        .main-wrapper { display: flex; flex: 1; overflow: hidden; padding-bottom: 100px; }
        .side { width: 240px; background: var(--bg-sec); padding: 25px; display: flex; flex-direction: column; gap: 20px; border-right: 3px solid var(--red); }
        .brand { color: var(--red); font-size: 24px; text-shadow: 0 0 10px var(--dark-red); margin-bottom: 20px; letter-spacing: 3px; }
        .nav-btn { background: none; color: var(--text-muted); text-align: left; font-size: 14px; font-weight: bold; padding: 12px; cursor: pointer; transition: 0.3s; border: 1px solid transparent; }
        .nav-btn:hover, .nav-btn.active { color: var(--red); border-color: var(--red); background: rgba(255,0,0,0.05); box-shadow: inset 0 0 10px rgba(255,0,0,0.2); }
        .nav-btn.liked-btn.active { color: var(--red); } 
        .pl-section-title { color: var(--red); font-size: 12px; margin-top: 10px; border-bottom: 2px solid var(--dark-red); padding-bottom: 5px; }
        .pl-add { display: flex; gap: 0; margin-top: 10px; border: 1px solid var(--red); }
        input[type="text"] { background: #000; border: none; padding: 10px; color: var(--red); outline: none; width: 100%; font-size: 12px; }
        input[type="text"]::placeholder { color: var(--dark-red); }
        .btn-plus { background: var(--red); color: #000; font-weight: bold; width: 40px; border:none; cursor:pointer; font-size: 18px; transition: 0.2s; }
        .btn-plus:hover { background: #fff; color: var(--red); }
        .pl-list { list-style: none; overflow-y: auto; flex: 1; margin-top: 15px; }
        .pl-list li { padding: 10px 0; color: var(--text-muted); cursor: pointer; font-size: 13px; border-bottom: 1px solid #222; transition: 0.2s; }
        .pl-list li:hover { color: var(--red); padding-left: 5px; }
        .content { flex: 1; background: linear-gradient(180deg, #220000 0%, var(--bg) 80%); padding: 30px; overflow-y: auto; }
        .head { margin-bottom: 30px; }
        .search { width: 100%; max-width: 400px; background: #000; color: var(--red); border: 2px solid var(--red); padding: 12px 20px; font-size: 14px; }
        .section-title { color: #fff; font-size: 22px; margin-bottom: 25px; border-left: 8px solid var(--red); padding-left: 15px; text-shadow: 0 0 5px var(--red); }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 25px; }
        .card { background: var(--bg-sec); padding: 15px; border: 2px solid #222; transition: 0.3s; cursor: pointer; position: relative; overflow: hidden; }
        .card:hover { border-color: var(--red); box-shadow: 0 0 20px rgba(255,0,0,0.4); transform: translateY(-5px); }
        .card.active { border-color: var(--red); background: #1a0000; }
        .art { height: 150px; background: #000; display: flex; align-items: center; justify-content: center; font-size: 60px; margin-bottom: 15px; color: var(--red); border-bottom: 2px solid var(--red); }
        .card strong { display: block; margin-bottom: 5px; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .card p { font-size: 11px; color: var(--text-muted); }
        .act { display: flex; justify-content: space-between; align-items: center; margin-top: 15px; }
        .btn-icon { background: none; border: none; font-size: 22px; cursor: pointer; color: var(--text-muted); transition: 0.2s; }
        .btn-icon:hover { color: #fff; }
        .btn-icon.liked { color: var(--red); text-shadow: 0 0 10px var(--red); }
        .btn-play-card { width: 45px; height: 45px; background: var(--red); color: #000; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 20px; transition: 0.2s; clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%); }
        .btn-play-card:hover { background: #fff; color: var(--red); }
        .player { position: fixed; bottom: 0; left: 0; width: 100%; height: 100px; background: #000; border-top: 4px solid var(--red); display: flex; align-items: center; justify-content: space-between; padding: 0 30px; z-index: 100; box-shadow: 0 -5px 20px rgba(255,0,0,0.2); }
        .p-info { width: 250px; display: flex; align-items: center; gap: 15px; } 
        .p-info .mini-art { font-size: 30px; background: var(--red); color: #000; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
        .p-text strong { color: var(--red); letter-spacing: 2px; }
        .p-ctrl { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .ctrl-btns { display: flex; align-items: center; gap: 25px; }
        .btn-main { background: var(--red); border: 2px solid var(--red); color: #000; width: 50px; height: 50px; display: flex; align-items: center; justify-content: center; font-size: 24px; cursor: pointer; transition: 0.2s; }
        .btn-main:hover { background: #fff; color: var(--red); border-color: #fff; box-shadow: 0 0 15px var(--red); }
        .btn-sec { background: none; border: none; color: var(--text-muted); font-size: 24px; cursor: pointer; transition: 0.2s; }
        .btn-sec:hover { color: var(--red); }
        .prog-container { width: 100%; max-width: 600px; display: flex; align-items: center; gap: 15px; font-size: 12px; color: var(--text-muted); font-weight: bold; }
        .range-input { -webkit-appearance: none; width: 100%; height: 6px; background: #333; outline: none; cursor: pointer; border: 1px solid #444; }
        .range-input::-webkit-slider-thumb { -webkit-appearance: none; width: 0; height: 100%; background: var(--red); cursor: pointer; transition: 0.2s; box-shadow: 0 0 10px var(--red); }
        .range-input:hover::-webkit-slider-thumb { width: 15px; height: 15px; background: #fff; border: 2px solid var(--red); margin-top: -5px; }
      `}</style>

      <div className="main-wrapper">
        <aside className="side">
          <h3 className="brand">Spotyfilho</h3>
          <button
            className={`nav-btn ${view === "home" ? "active" : ""}`}
            onClick={() => setView("home")}
          >
            💀 INÍCIO
          </button>
          <button
            className={`nav-btn liked-btn ${view === "liked" ? "active" : ""}`}
            onClick={() => setView("liked")}
          >
            🖤 CURTIDAS
          </button>

          <div className="pl-section-title">PLAYLISTS // GANG</div>
          <div className="pl-add">
            <input
              type="text"
              value={newPl}
              onChange={(e) => setNewPl(e.target.value)}
              placeholder="CRIAR NOVA..."
            />
            <button className="btn-plus" onClick={addPl}>
              +
            </button>
          </div>
          <ul className="pl-list">
            {pls.map((p, i) => (
              <li key={i}>⛓️ {p}</li>
            ))}
          </ul>
        </aside>

        <main className="content">
          <header className="head">
            <input
              className="search"
              placeholder="BUSCAR FAIXA..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </header>

          <h2 className="section-title">
            {view === "liked"
              ? "FAIXAS CURTIDAS"
              : "RECOMENDAÇÕES // UNDERGROUND"}
          </h2>

          <div className="grid">
            {getList().length > 0 ? (
              getList().map((m) => (
                <div
                  key={m.id}
                  className={`card ${curr?.id === m.id ? "active" : ""}`}
                >
                  <div className="art" onClick={() => playMusic(m)}>
                    {m.c}
                  </div>
                  <strong onClick={() => playMusic(m)}>{m.t}</strong>
                  <p>{m.a}</p>
                  <div className="act">
                    <button
                      onClick={() => toggleLike(m.id)}
                      className={`btn-icon ${likes.has(m.id) ? "liked" : ""}`}
                    >
                      {likes.has(m.id) ? "🖤" : "♡"}
                    </button>
                    <button
                      className="btn-play-card"
                      onClick={() => playMusic(m)}
                    >
                      {curr?.id === m.id && play ? "⏸" : "▶"}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: "var(--text-muted)" }}>NADA ENCONTRADO.</p>
            )}
          </div>
        </main>
      </div>

      {curr && (
        <footer className="player">
          <div className="p-info">
            <div className="mini-art">{curr.c}</div>
            <div className="p-text">
              <strong style={{ fontSize: 14 }}>{curr.t}</strong>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {curr.a}
              </div>
            </div>
            <button
              onClick={() => toggleLike(curr.id)}
              className={`btn-icon ${likes.has(curr.id) ? "liked" : ""}`}
              style={{ fontSize: 18, marginLeft: 10 }}
            >
              {likes.has(curr.id) ? "🖤" : "♡"}
            </button>
          </div>

          <div className="p-ctrl">
            <div className="ctrl-btns">
              <button className="btn-sec">⏮</button>
              <button className="btn-main" onClick={() => setPlay(!play)}>
                {play ? "⏸" : "▶"}
              </button>
              <button className="btn-sec">⏭</button>
            </div>

            <div className="prog-container">
              <span>0:{(prog * 0.03).toFixed(0).padStart(2, "0")}</span>
              <input
                type="range"
                className="range-input"
                min="0"
                max="100"
                value={prog}
                onChange={(e) => setProg(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--red) ${prog}%, #333 ${prog}%)`,
                }}
              />
              <span>3:00</span>
            </div>
          </div>

          <div
            style={{
              width: 250,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 15,
              color: "var(--red)",
            }}
          >
            <span>🔊</span>
            <input
              type="range"
              className="range-input"
              style={{
                width: 80,
                background: `linear-gradient(to right, var(--red) 50%, #333 50%)`,
              }}
            />
          </div>
        </footer>
      )}
    </div>
  );
}
