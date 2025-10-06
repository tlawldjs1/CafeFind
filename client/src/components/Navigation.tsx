import { Button } from "@/components/ui/button";
import { Coffee, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavigationProps {
  onAdminClick?: () => void;
}

export default function Navigation({ onAdminClick }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <Coffee className="w-6 h-6 text-primary" />
            <span className="text-2xl font-bold text-primary">카파인드</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('search')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-search"
            >
              검색
            </button>
            <button
              onClick={() => scrollToSection('ranking')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-ranking"
            >
              랭킹
            </button>
            <button
              onClick={() => scrollToSection('submit')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-submit"
            >
              제보하기
            </button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onAdminClick}
              data-testid="button-admin"
            >
              관리자
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            <button
              onClick={() => scrollToSection('search')}
              className="block w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-colors"
            >
              검색
            </button>
            <button
              onClick={() => scrollToSection('ranking')}
              className="block w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-colors"
            >
              랭킹
            </button>
            <button
              onClick={() => scrollToSection('submit')}
              className="block w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-colors"
            >
              제보하기
            </button>
            <button
              onClick={() => {
                if (onAdminClick) onAdminClick();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 hover:bg-muted rounded-md transition-colors"
            >
              관리자
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
