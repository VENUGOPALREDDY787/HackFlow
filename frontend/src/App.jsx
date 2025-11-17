import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Home from './Homepage/home';
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import Hakathons from './Hackthons/Hackthons';
import Navebar from './Navbar';
import Footer from './Footer';
import NotFound from './Notfound';
import Signup from './Signup/Signup';
import Collaborate from './Collaborate/Collaborate';
import HostHackathon from './Host/HostHackathon';
import CreateHakathon from './Host/CreateHakathon';
function App() {

  return (
    <> 
    <div className="app-container">
<BrowserRouter>
<Navebar/>
<Routes>
  <Route path='/' element={<Home />}/>
  <Route path='/Hakathons' element={<Hakathons />}/>
  <Route path='/signup' element={<Signup />}/>
  <Route path='/collaborate' element={< Collaborate/>}/>
  <Route path='/HostHackathon' element={<HostHackathon />}/>
  <Route path='*' element={<NotFound />}/>

</Routes>
<Footer/>
</BrowserRouter>
     
     </div>
    </>
  )
}

export default App
