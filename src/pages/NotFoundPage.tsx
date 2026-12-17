import { Link } from 'react-router-dom';
import { EditorialCallout } from '../components/brand/EditorialCallout';

export function NotFoundPage() {
  return (
    <section className="section surface-canvas">
      <div className="container stack-5" style={{ maxWidth: '640px' }}>
        <EditorialCallout label="خطای ۴۰۴" code="PAGE NOT FOUND" tone="orange" />
        <h1 className="type-h1">صفحه موردنظر پیدا نشد</h1>
        <p className="type-body">
          نشانی واردشده در ساختار وب‌سایت باشگاه امید وجود ندارد یا جابه‌جا شده است.
        </p>
        <div className="cluster">
          <Link to="/" className="btn btn--primary">
            بازگشت به صفحه نخست
          </Link>
          <Link to="/programs" className="btn btn--secondary">
            مشاهده دوره‌ها
          </Link>
        </div>
      </div>
    </section>
  );
}
