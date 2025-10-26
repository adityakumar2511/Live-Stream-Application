import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import HomePage from './Pages/Home/home'
import RoomPage from './Pages/Room/room'
function App() {
  

  return (
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/room/:roomId' element={<RoomPage/>}/>
    </Routes>
  )
}

export default App
