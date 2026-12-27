import { Link, NavLink } from 'react-router-dom';
import { Camera } from 'lucide-react';
export default function Navbar() {
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand"><span className="brand-icon"><Camera size={22}/></span><span>عَدَسَة<span className="brand-dot">.</span><small>عالم التصوير الفوتوغرافي</small></span></Link>
    <nav><NavLink to="/" end>الرئيسية</NavLink><NavLink to="/blog">المدونة</NavLink></nav>
    <Link to="/blog" className="nav-cta">اكتشف المقالات <span>←</span></Link>
  </div></header>;
}
