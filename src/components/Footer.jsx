import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon">
              📷
            </span>

            <span>
              عَدَسَة<span className="brand-dot">.</span>
              <small>عالم التصوير الفوتوغرافي</small>
            </span>
          </Link>

          <p>
            مساحة لكل من يرى العالم من خلال عدسته.
            إلهام، معرفة، وحكايات تُروى بالصورة.
          </p>
        </div>

        <div>
          <h4>روابط سريعة</h4>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">كل المقالات</Link>
        </div>

        <div>
          <h4>تابعنا</h4>

          <div className="socials">

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              ◎
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Youtube"
            >
              ▶
            </a>

            <a
              href="mailto:hello@adasa.blog"
              aria-label="Email"
            >
              ✉
            </a>

          </div>
        </div>

      </div>

      <div className="container copyright">
        <span>© 2026 عدسة. جميع الحقوق محفوظة.</span>

        <span>
          صُنع بشغف لعشاق التصوير <b>✦</b>
        </span>
      </div>

    </footer>
  );
}