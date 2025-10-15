import * as React from 'react';
import { Route, Routes} from 'react-router-dom'
import LandingPage from './Pages/LandingPage';
import ResumeGenerator from './Pages/ResumeGenerator';
import PageNotFound from './Pages/PageNotFound';
import Form from './Pages/Form';
import History from './Pages/History';
import Header from './Components/Header';
import Footer from './Components/Footer';
import './App.css'

function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
         <Route path='/resume' element={<ResumeGenerator/>}/>
         <Route path='/form' element={<Form/>}/>
         <Route path='/history' element={<History/>}/>
         <Route path='/*' element={<PageNotFound/>}/>
      </Routes>

      <Footer/>
    </>
  )
}

export default App
