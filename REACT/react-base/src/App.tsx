import { Menu } from './containers/Menu' 
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Contato } from './containers/Contato'
import { Suporte } from './containers/Suporte'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Menu />} />
      </Routes>
      <Routes>
          <Route path='/contato' element={<Contato />} />
      </Routes>
      <Routes>
          <Route path='/suporte' element={<Suporte />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
