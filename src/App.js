import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';
import Alert from './components/Alert';
import React,{ useState} from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";

function App(){
  const[mode, setMode] = useState(`light`);
  const toggleMode= ()=>{
    if(mode==='light'){
    setMode ('dark');
    document.body.style.background ='grey';
    }
    else{
      setMode('light');
      document.body.style.background ='white';
    }
     showAlert(`Switched to ${mode === "light" ? "dark" : "light"} mode`, "success");
  }

  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
  setAlert({
    msg: message,
    type: type
  });
  setTimeout(() => {
    setAlert(null);
  }, 2000);
};

 
  return (
    <>
      <Router>
      <Navbar mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className='cointainer1'>
      <Routes>
         <Route exact path="/about" element={<About mode={mode}/>} />
         <Route exact path="/"element={<Textform showAlert={showAlert} heading="Enter the Text"  mode={mode}/>}/>
      </Routes>
      </div>
      </Router>
    </>
  );
}

export default App;







