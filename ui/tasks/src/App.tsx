import { Route, Routes } from 'react-router-dom'
import './App.css'
import Tasks from './Pages/Tasks'

function App() {

  return (
    <Routes>
      <Route path="/*" element={<Tasks />} />
    </Routes>
  )
}

export default App
