
import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';  
import Top from './Components/Top.jsx';
import Menu from './Components/Menu.jsx'; 
import Burger from './Components/Burger.jsx';
import GroupSlide from './Components/GroupSlide.jsx';
import FormLogin from './Components/FormLogin.jsx';

function App() {
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    AOS.init();
  }, []);
  
  return (
    <div>
       <div className="sticky-header">
         <Top />
         <Menu onSignupClick={() => setShowLogin(true)} />
       </div>
       <Burger />
       <GroupSlide />
       {showLogin && <FormLogin onClose={() => setShowLogin(false)} />}
    </div>
  );
}
export default App;