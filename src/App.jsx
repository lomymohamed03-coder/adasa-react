import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetails from './pages/BlogDetails.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    fetch('/data.json')
      .then((res) => { if (!res.ok) throw new Error('تعذر تحميل البيانات'); return res.json(); })
      .then((data) => { setPosts(data.posts || []); setCategories((data.categories || []).map((item) => typeof item === 'string' ? item : item.name)); })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);

  if (loading) return <div className="loading-screen"><span className="loader"/><p>جاري تجهيز عالم عدسة...</p></div>;
  return <>
    <Navbar />
    <main><Routes>
      <Route path="/" element={<Home posts={posts} categories={categories} />} />
      <Route path="/blog" element={<Blog posts={posts} categories={categories} />} />
      <Route path="/blog/:slug" element={<BlogDetails posts={posts} />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main>
    <Footer />
  </>;
}
