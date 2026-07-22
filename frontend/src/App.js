import './App.css';
import Home from './screens/Home.js';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-blackbox.min.css'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login from './screens/Login.js';
import SignUp from './screens/SignUp.js';

function App(){
  return(
    <Router>
    <div> 
           <Routes>
                  <Route exact path='/' element={<Home/>}/>
                  <Route exact path='/Login' element={<Login/>}/>
                  <Route exact path='/SignUp' element={<SignUp/>}/>
                  
                  
           </Routes>
    </div>
    </Router>
  )
}

export default App;