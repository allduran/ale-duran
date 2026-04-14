import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PostsList from './pages/Postslist'
import Post from './pages/Post'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<PostsList />} />
        <Route path="/blog/:slug" element={<Post />} />
      </Routes>
    </BrowserRouter>
  )
}