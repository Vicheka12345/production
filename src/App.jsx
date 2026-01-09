
import React, { useState } from 'react';
import './App.css';
import Top from './Components/Top.jsx';
import Menu from './Components/Menu.jsx'; 
import Burger from './Components/Burger.jsx';
import GroupSlide from './Components/GroupSlide.jsx';
import FormLogin from './Components/FormLogin.jsx';

function App() {
  const [showLogin, setShowLogin] = useState(false);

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