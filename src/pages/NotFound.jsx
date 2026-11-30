import { Link } from 'react-router-dom';
import { Home, Car } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
          <Car size={32} />
        </div>
        <h1 className="text-6xl font-bold text-primary mb-2">404</h1>
        <h2 className="text-xl font-semibold text-darkText dark:text-white mb-2">Looks like you've taken a wrong turn</h2>
        <p className="body-muted mb-8">The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="btn-primary">
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
