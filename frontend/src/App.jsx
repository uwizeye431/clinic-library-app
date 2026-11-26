import Office from './components/Office'
import './App.css'
import LibraryLogin from './components/LibraryLogin'
import LibraryMain from './components/LibraryMain'
import { Route, Routes } from 'react-router'


function App() {
  return (
    <Routes>
      <Route path="/" element={<LibraryLogin />} />
      <Route path="/office" element={<Office />} />
      <Route path="/main" element={<LibraryMain />} />
    </Routes>
  )
}

export default App
