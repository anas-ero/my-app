import './css/App.css'
import Favorite from './pages/favorite';
import Home from './pages/home';
import {Routes, Route } from "react-router-dom";
import NavBar from './components/navBar';
import {MovieProvider} from './contexts/movieContext'
function App() { 
  return (
    
    
    <MovieProvider>
      <NavBar/>
    <main className='main-content'>
      <Routes>

        <Route path='/' element={<Home/>}></Route>
        <Route path='/favorite' element={<Favorite/>}></Route>

      </Routes>
    </main>
    </MovieProvider>
   
  )
}



export default App;
