import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-lg">
        <p className="eyebrow mb-4">404</p>
        <h1 className="font-display text-5xl font-semibold mb-4">Page not found.</h1>
        <p className="text-muted-foreground mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button asChild className="rounded-none bg-foreground text-background hover:bg-foreground/90">
          <Link to="/">Return Home</Link>
        </Button>
      </div>
    </div>
  );
}
