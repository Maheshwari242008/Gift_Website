import {useState,useMemo} from 'react';import {useSearchParams,Link} from 'react-router-dom';import {sb,configured} from '../lib/supabase.js';import {upload} from '../lib/upload.js';import {themes,blank} from '../lib/themes.js';import GiftView from '../components/GiftView.jsx';
const mv=(a,i,j)=>{const b=[...a];if(j<0||j>=b.length)return b;[b[i],b[j]]=[b[j],b[i]];return b};
function List({items,set,add,render}){return <div>{items.map((x,i)=><div className="row" key={i}>{render(x,v=>set(items.map((y,k)=>k===i?v:y)))}
<button type="button" onClick={()=>set(mv(items,i,i-1))} aria-label="up">↑</button><button type="button" onClick={()=>set(mv(items,i,i+1))} aria-label="down">↓</button><button type="button" onClick={()=>set(items.filter((_,k)=>k!==i))} aria-label="delete">✕</button></div>)}
<button type="button" className="btn sm" onClick={()=>set([...items,add])}>+ Add</button></div>}
export default function Create(){
 const [sp]=useSearchParams();const init=useMemo(()=>blank(themes[sp.get('theme')]?sp.get('theme'):'romantic'),[]);
 const [theme,setTheme]=useState(init.theme);const [d,setD]=useState(init.data);const [busy,setBusy]=useState(false);const [err,setErr]=useState('');const [link,setLink]=useState('');const [prev,setPrev]=useState(false);const [copied,setCopied]=useState(false);
 const p=(k,v)=>setD(o=>({...o,[k]:v}));const inp=k=><input value={d[k]} onChange={e=>p(k,e.target.value)}/>;
 const up=async(files,kind)=>{setErr('');try{setBusy(true);const urls=[];for(const f of files)urls.push(await upload(f,kind));
  kind==='image'?p('photos',[...d.photos,...urls.map(url=>({url,caption:'',date:''}))]):p('music',urls[0])}catch(e){setErr(e.message)}finally{setBusy(false)}};
 const gen=async()=>{if(busy)return;setErr('');if(!d.recipient.trim()||!d.sender.trim())return setErr('Recipient and sender names are required.');
  if(!configured)return setErr('Supabase is not configured. See README.');setBusy(true);
  const {data,error}=await sb.rpc('create_gift',{p_theme:theme,p_data:d});setBusy(false);
  if(error)return setErr('Could not save your gift: '+error.message+'. Please retry.');
  localStorage.setItem('edit-'+data.id,data.edit_token);setLink(`${location.origin}/gift/${data.id}`)};
 const msg=`I made something special for you! 💝 Open your surprise here: ${link}`;
 const copy=async()=>{try{await navigator.clipboard.writeText(link);setCopied(true)}catch{prompt('Copy this link:',link)}};
 if(link)return <main className="wrap center"><h1>🎉 Your gift is ready!</h1><input readOnly value={link} onFocus={e=>e.target.select()}/><br/>
  <button className="btn" onClick={copy}>{copied?'Copied ✓':'Copy Link'}</button> <a className="btn" target="_blank" rel="noreferrer" href={'https://wa.me/?text='+encodeURIComponent(msg)}>Share on WhatsApp</a>
  {navigator.share&&<button className="btn" onClick={()=>navigator.share({text:msg,url:link}).catch(()=>{})}>Share…</button>} <Link className="btn" to={new URL(link).pathname}>Preview Gift</Link> <a className="btn alt" href="/create">Create Another Gift</a>
  <p><small>Opening WhatsApp only prepares the message; you still need to press send.</small></p></main>;
 if(prev)return <><button className="btn sm fixed" onClick={()=>setPrev(false)}>← Back to editing</button><GiftView id="preview-tmp" theme={theme} data={d}/></>;
 const o=d.opening,qz=d.quiz;
 return <main className="wrap editor"><h1>Create your gift</h1>
 <h2>1. Theme</h2><div className="chips">{Object.entries(themes).map(([k,t])=><button key={k} className={'chip'+(k===theme?' on':'')} onClick={()=>setTheme(k)}>{t.emoji} {t.name}</button>)}</div>
 <h2>2. Details</h2><label>Recipient name*{inp('recipient')}</label><label>Your name*{inp('sender')}</label><label>Occasion{inp('occasion')}</label><label>Gift title (optional){inp('title')}</label><label>Greeting<textarea rows="2" value={d.greeting} onChange={e=>p('greeting',e.target.value)}/></label>
 <h2>3. Letter</h2><textarea rows="8" value={d.letter} onChange={e=>p('letter',e.target.value)} placeholder="Write from the heart…"/><button className="btn sm alt" onClick={()=>p('letter',`Dear ${d.recipient||'___'},\n\n${themes[theme].sample}\n\nWith love,\n${d.sender||'___'}`)}>Use a template</button>
 <h2>4. Photos</h2><input type="file" accept="image/*" multiple onChange={e=>up([...e.target.files],'image')}/>
 <List items={d.photos} set={v=>p('photos',v)} add={{url:'',caption:'',date:''}} render={(x,s)=><><img className="th" src={x.url} alt=""/><input placeholder="Caption" value={x.caption} onChange={e=>s({...x,caption:e.target.value})}/><input placeholder="Date" value={x.date} onChange={e=>s({...x,date:e.target.value})}/></>}/>
 <h2>5. Timeline</h2><List items={d.timeline} set={v=>p('timeline',v)} add={{title:'',date:'',text:''}} render={(x,s)=><><input placeholder="Title" value={x.title} onChange={e=>s({...x,title:e.target.value})}/><input placeholder="Date" value={x.date} onChange={e=>s({...x,date:e.target.value})}/><input placeholder="Description" value={x.text} onChange={e=>s({...x,text:e.target.value})}/></>}/>
 <h2>6. Tap-to-reveal cards</h2><List items={d.cards} set={v=>p('cards',v)} add="" render={(x,s)=><input placeholder="A reason, compliment, inside joke…" value={x} onChange={e=>s(e.target.value)}/>}/>
 <h2>7. Final quiz</h2><label>Question<input value={qz.q} onChange={e=>p('quiz',{...qz,q:e.target.value})}/></label>
 {qz.choices.map((c,i)=><div className="row" key={i}><input type="radio" name="ans" checked={+qz.answer===i} onChange={()=>p('quiz',{...qz,answer:i})} aria-label="correct"/><input placeholder={'Choice '+(i+1)} value={c} onChange={e=>p('quiz',{...qz,choices:qz.choices.map((x,k)=>k===i?e.target.value:x)})}/></div>)}
 <label>Hint for wrong answers<input value={qz.hint} onChange={e=>p('quiz',{...qz,hint:e.target.value})}/></label><label>Final message<textarea rows="2" value={qz.final} onChange={e=>p('quiz',{...qz,final:e.target.value})}/></label>
 <h2>8. Opening, music, closing</h2><label>Opening popup ({'{name}'} = recipient)<input value={o.message} onChange={e=>p('opening',{...o,message:e.target.value})}/></label>
 <label className="inl"><input type="checkbox" checked={o.countdown} onChange={e=>p('opening',{...o,countdown:e.target.checked})}/> Countdown</label><label className="inl"><input type="checkbox" checked={o.celebration} onChange={e=>p('opening',{...o,celebration:e.target.checked})}/> Celebration</label>
 <label>Music (optional)<input type="file" accept="audio/*" onChange={e=>e.target.files[0]&&up([e.target.files[0]],'audio')}/></label>{d.music&&<small>Music uploaded ✓</small>}<label>Closing message<input value={d.closing} onChange={e=>p('closing',e.target.value)}/></label>
 {err&&<p className="err" role="alert">{err}</p>}
 <div className="bar"><button className="btn alt" onClick={()=>setPrev(true)}>Preview</button><button className="btn" disabled={busy} onClick={gen}>{busy?'Working…':'Generate My Gift Link 💝'}</button></div></main>}
