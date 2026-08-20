import React from 'react'
import { BrowserRouter} from 'react-router-dom';
import './App.css';
import Rutas from './componentes/Rutas/Rutas';


function App() {

  return (
    <div className="App">
        <BrowserRouter>
          <Rutas />
        </BrowserRouter>
    </div>
    
  );
}

export default App;
