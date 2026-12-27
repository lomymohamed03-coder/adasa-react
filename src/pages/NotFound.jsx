import { Link } from 'react-router-dom';
import { Camera, ArrowRight } from 'lucide-react';
export default function NotFound(){return <section className="not-found"><div className="not-found-icon"><Camera size={34}/></div><span className="eyebrow">يبدو أننا فقدنا التركيز</span><h1>4<span>0</span>4</h1><h2>هذه الصفحة خارج إطار الصورة</h2><p>الرابط الذي تحاول الوصول إليه غير موجود، ربما تغيّر مكانه أو لم يعد متاحاً.</p><Link className="btn-primary" to="/">العودة للرئيسية <ArrowRight size={17}/></Link></section>}
