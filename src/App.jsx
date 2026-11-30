import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import MakeupAcademy from './pages/MakeupAcademy.jsx';
import MakeupCourses from './pages/MakeupCourses.jsx';
import OnlineCourse from './pages/OnlineCourse.jsx';
import Packages from './pages/Packages.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import NotFound from './pages/NotFound.jsx';
import ArtistConsultation from './pages/ArtistConsultation.jsx';
import BeautyTools from './pages/BeautyTools.jsx';
import ToolPage from './pages/ToolPage.jsx';
import CityPage from './pages/CityPage.jsx';
import { CITIES } from './data/cities.js';
import { TOOLS, toolPath } from './data/tools.js';
import { POSTS, blogPath } from './data/blog.js';

// Same URLs as the live blushwithajita.com, plus /blog.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/makeup-academy" element={<MakeupAcademy />} />
        <Route path="/makeup-courses" element={<MakeupCourses />} />
        <Route path="/online-makeup-course" element={<OnlineCourse />} />
        <Route path="/makeup-packages" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/makeup-artist-consultation" element={<ArtistConsultation />} />
        {CITIES.map((c) => (
          <Route key={c.slug} path={c.path} element={<CityPage city={c} />} />
        ))}
        <Route path="/beauty-tools" element={<BeautyTools />} />
        {TOOLS.map((t) => (
          <Route key={t.slug} path={toolPath(t.slug)} element={<ToolPage tool={t} />} />
        ))}
        <Route path="/blog" element={<Blog />} />
        {POSTS.map((p) => (
          <Route key={p.slug} path={blogPath(p.slug)} element={<BlogPost post={p} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
