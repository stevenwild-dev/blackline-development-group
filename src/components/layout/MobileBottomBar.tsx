import { Link } from 'react-router-dom';
import { Phone, Mail, FileText } from 'lucide-react';
import { COMPANY } from '@/lib/company';

export function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40 safe-area-bottom">
      <div className="grid grid-cols-3">
        <a href={`tel:${COMPANY.phoneTel}`} className="flex flex-col items-center justify-center py-3 text-foreground">
          <Phone className="h-5 w-5 mb-1" />
          <span className="text-xs font-medium uppercase tracking-wide">Call</span>
        </a>
        <a href={`mailto:${COMPANY.email}`} className="flex flex-col items-center justify-center py-3 border-x border-border text-foreground">
          <Mail className="h-5 w-5 mb-1" />
          <span className="text-xs font-medium uppercase tracking-wide">Email</span>
        </a>
        <Link to="/contact" className="flex flex-col items-center justify-center py-3 bg-foreground text-background">
          <FileText className="h-5 w-5 mb-1" />
          <span className="text-xs font-medium uppercase tracking-wide">Contact</span>
        </Link>
      </div>
    </div>
  );
}
