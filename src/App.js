import './App.css';
import {Route,Routes,NavLink} from "react-router-dom";
// import {Link} from "react-router-dom";
import Home from './components/Home';
import About from './components/About';
import Support from './components/Support';
import Content from './components/Content';
import NotFound from './components/NotFound'; 
import MainHeader from './components/MainHeader';
function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/support">Support</NavLink></li>
          <li><NavLink to="/content">Content</NavLink></li>
          {/* <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li><Link to="/content">Content</Link></li> */}
        </ul>
      </nav>
      <Routes>

        <Route path = "/" element ={<MainHeader/>}>
        <Route index element ={<Home/>} />
        <Route path = "/support" element ={<Support/>} />
        <Route path = "/about" element ={<About/>} />
        <Route path = "/content" element ={<Content/>} />
        <Route path = "*" element ={<NotFound/>} />
        </Route>
      </Routes> 
    </div>
  );
}

export default App;
