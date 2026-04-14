import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PostsList from './pages/Postslist'
import Post from './pages/Post'
import AboutMe from './pages/AboutMe'

export default function App() {
  return (
    <BrowserRouter basename="/ale-duran">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<PostsList />} />
        <Route path="/blog/:slug" element={<Post />} />
        <Route path="/sobre-mi" element={<AboutMe />} />
      </Routes>
    </BrowserRouter>
  )
}