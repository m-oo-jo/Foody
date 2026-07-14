import './App.css';
import Home from './screens/Home.js';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import '../node_modules/bootstrap/dist/js/bootstrap.min'
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-blackbox.min.css'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login from './screens/Login.js';

function App(){
  return(
    <Router>
    <div> 
           <Routes>
                  <Route exact path='/' element={<Home/>}/>
                  <Route exact path='/Login' element={<Login/>}/>
                  
           </Routes>
    </div>
    </Router>
  )
}

export default App;