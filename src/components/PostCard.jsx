import { Link } from 'react-router-dom';
import { ArrowUpLeft, Clock3 } from 'lucide-react';
export default function PostCard({post, list=false}) { return <article className={`post-card ${list?'list-card':''}`}>
  <Link to={`/blog/${post.slug}`} className="post-image"><img src={post.image} alt={post.title} loading="lazy"/><span className="image-arrow"><ArrowUpLeft size={18}/></span></Link>
  <div className="post-info"><span className="category-label">{post.category}</span><h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p><div className="post-meta"><span>{post.author?.name}</span><i>•</i><span>{post.date}</span><i>•</i><span className="read-time"><Clock3 size={13}/>{post.readTime}</span></div></div>
</article> }
