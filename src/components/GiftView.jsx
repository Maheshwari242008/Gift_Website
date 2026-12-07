import {useState,useRef,useEffect} from 'react';import {Link} from 'react-router-dom';import {themes} from '../lib/themes.js';
const reduce=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function Fx({set,n=24}){if(reduce())return null;return <div className="fx" aria-hidden>{Array.from({length:n}).map((_,i)=><span key={i} style={{left:(i*37)%100+'%',animationDelay:(i%8)*.4+'s',animationDuration:6+(i%5)+'s'}}>{set[i%set.length]}</span>)}</div>}
export default function GiftView({id='preview',theme,data:d}){
 const t=themes[theme]||themes.romantic;const key='opened-'+id;
 const [stage,setStage]=useState(()=>sessionStorage.getItem(key)?'open':'closed');const [c,setC]=useState(3);
 const go=()=>{setStage(d.opening.countdown&&!reduce()?'count':'popup')};
 useEffect(()=>{if(stage!=='count')return;if(c===0){setStage('popup');return}const x=setTimeout(()=>setC(c-1),900);return()=>clearTimeout(x)},[stage,c]);
 const reveal=()=>{sessionStorage.setItem(key,1);setStage('open')};
 const replay=()=>{sessionStorage.removeItem(key);setC(3);setStage('closed');scrollTo(0,0)};
 const name=d.recipient||'Friend';const msg=(d.opening.message||'').replace('{name}',name);
 const style={'--bg':t.bg,'--ink':t.ink,'--ac':t.accent,'--card':t.card,fontFamily:t.font};
 if(stage!=='open')return <div className="gift open-screen" style={style}><Fx set={t.fx}/>
  {stage==='closed'&&<div className="center"><div className="box" aria-hidden>🎁</div><button className="btn" onClick={go}>Tap to Open Your Surprise 💝</button><br/><button className="link" onClick={reveal}>Skip animation</button></div>}
  {stage==='count'&&<div className="count" key={c} role="status">{c||''}</div>}
  {stage==='popup'&&<>{d.opening.celebration&&<Fx set={['🎊','🎈','✨','💖','🎉']} n={40}/>}<div className="popup"><h2>{msg}</h2><button className="btn" onClick={reveal}>Reveal My Gift</button></div></>}</div>;
 return <div className="gift" style={style}><Fx set={t.fx} n={14}/><Body d={d} t={t} name={name} replay={replay}/></div>}
function Body({d,t,name,replay}){
 const [lb,setLb]=useState(null);const [flip,setFlip]=useState({});const [res,setRes]=useState(null);
 const [play,setPlay]=useState(false);const a=useRef();const q=d.quiz||{};const choices=(q.choices||[]).filter(Boolean);
 const toggle=async()=>{try{if(play){a.current.pause();setPlay(false)}else{await a.current.play();setPlay(true)}}catch{alert('Music is unavailable.')}};
 return <main className="wrap">
 <header className="center"><h1>{d.title||`${t.heading}, ${name} ${t.emoji}`}</h1><p className="lead">{d.greeting}</p>{d.sender&&<small>— from {d.sender}</small>}</header>
 {d.photos?.length>0&&<section><h2>Our Memories</h2><div className="gal">{d.photos.map((p,i)=><figure key={i} className="polaroid" style={{'--r':(i%2?1:-1)*(1+i%3)+'deg'}}><img loading="lazy" src={p.url} alt={p.caption||'memory'} onClick={()=>setLb(p)} onError={e=>e.target.style.display='none'}/><figcaption>{p.caption}<small>{p.date}</small></figcaption></figure>)}</div></section>}
 {d.timeline?.length>0&&<section><h2>Timeline</h2><ol className="tl">{d.timeline.map((e,i)=><li key={i}><span className="dot"/><b>{e.title}</b> <small>{e.date}</small><p>{e.text}</p></li>)}</ol></section>}
 {d.letter&&<section className="paper"><h2>A Letter for You</h2><p style={{whiteSpace:'pre-wrap'}}>{d.letter}</p></section>}
 {d.cards?.length>0&&<section><h2>Tap to Reveal 💝</h2><div className="grid sm">{d.cards.map((c,i)=><button key={i} className={'flip'+(flip[i]?' on':'')} aria-pressed={!!flip[i]} onClick={()=>setFlip({...flip,[i]:!flip[i]})}><span className="f">💖 Tap to Reveal</span><span className="b">{c}</span></button>)}</div></section>}
 {q.q&&choices.length>0&&<section className="center"><h2>One Last Surprise</h2><p>{q.q}</p>
  {q.choices.map((c,i)=>c&&<button key={i} className="btn wide alt" onClick={()=>setRes(i===+q.answer?'ok':'no')}>{c}</button>)}
  {res==='no'&&<p role="alert">{q.hint||'Try again! 😉'}</p>}{res==='ok'&&<div className="pop" role="status"><h3>🎉 Correct!</h3><p>{q.final}</p></div>}</section>}
 <section className="center"><h2>{d.closing||'With all my love 💗'}</h2><button className="btn" onClick={replay}>Replay opening 🔁</button><br/><Link className="link" to="/create">Create your own gift</Link></section>
 {d.music&&<><audio ref={a} src={d.music} loop onError={()=>setPlay(false)}/><button className="music" onClick={toggle} aria-label="Toggle music">♫ {play?'Pause':'Play'} Music</button></>}
 {lb&&<div className="lb" onClick={()=>setLb(null)} role="dialog"><img src={lb.url} alt={lb.caption||''}/></div>}</main>}
