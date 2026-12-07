import {Link} from 'react-router-dom';import {themes} from '../lib/themes.js';
export default function Home(){return <main>
<section className="hero"><h1>Make Someone Feel Special 💝</h1><p>Create a personalized digital gift filled with memories, heartfelt words, photos, and surprises.</p><Link className="btn" to="/create">Create Your Gift</Link></section>
<section className="wrap"><h2>Themes</h2><div className="grid">{Object.entries(themes).map(([k,t])=>
<Link key={k} to={`/create?theme=${k}`} className="tcard" style={{background:t.bg,color:t.ink,fontFamily:t.font}}><b style={{fontSize:40}}>{t.emoji}</b><h3>{t.name}</h3><small>{t.sample}</small></Link>)}</div></section></main>}
