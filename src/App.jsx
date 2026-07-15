import './App.css'
import List from './List'
import { Route, Routes } from 'react-router-dom'
import ProductPage from './ProductPage'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<List/>}/>
        <Route path='/products/:id' element={<ProductPage/>}/>
      </Routes>
    </>
  )
}

export default App
