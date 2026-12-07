import {Routes,Route,Link} from 'react-router-dom';
import Home from './pages/Home.jsx';import Create from './pages/Create.jsx';import Gift from './pages/Gift.jsx';
export default function App(){return <>
<nav className="nav"><Link to="/">💝 Gifts</Link><span><Link to="/how-it-works">How it works</Link><Link className="btn sm" to="/create">Create</Link></span></nav>
<Routes><Route path="/" element={<Home/>}/><Route path="/create" element={<Create/>}/><Route path="/gift/:id" element={<Gift/>}/>
<Route path="/how-it-works" element={<How/>}/><Route path="*" element={<NF/>}/></Routes>
<footer className="foot">Made with 💝 · <Link to="/how-it-works">How it works</Link> · <Link to="/create">Create a gift</Link></footer></>}
const How=()=><main className="wrap"><h1>How it works</h1><ol><li>Pick a theme.</li><li>Add names, a letter, photos, memories, reveal cards and a quiz.</li><li>Press “Generate My Gift Link 💝”.</li><li>Copy it or share on WhatsApp. No account needed for the recipient.</li></ol></main>;
const NF=()=><main className="wrap center"><h1>Page not found 🫥</h1><Link className="btn" to="/">Go home</Link></main>;
