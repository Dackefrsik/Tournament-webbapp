import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Body from './MainSections/Boddy';
import Admin from './Admin/Admin'

function App() {

  //Returnerar Bodykomponenten
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Body/>} />
        <Route path='/admin' element={<Admin />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App  
