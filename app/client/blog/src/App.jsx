import './style.css'
import { useState } from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
// import {BrowserRou} from 'react-dom'
import Home from './components/Home'
import About from './components/About'
import Blog from './components/Blog'
import BlogList from './components/BlogList'
import CreateArticle from './components/CreateArticle'
import Article from './components/Article'

function App() {
  return (
    
    <BrowserRouter>
    
    <div className="container">

      <Link to={'/'}> Главная </Link>
      <Link to={'/about'}> О нас</Link>
      <Link to={'/blog'}>Блог</Link>


    </div>

    
{/* Куда будут перенаправлять наши ссылки */}
    <Routes>

      <Route path='/' element={<Home/>}/>

      <Route path='/about' element={<About />}/>

      <Route path='/blog' element={<Blog/>}>

        <Route index element={<BlogList/>}/>

        <Route path='/blog/:id' element={<Article/>}/>

      </Route>

      <Route path='/blog/create' element={<CreateArticle/>} />

    </Routes>

    </BrowserRouter>
  )
}

export default App
