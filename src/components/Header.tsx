import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Plus, User, Menu, Coins, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">건</span>
          </div>
          <span className="text-xl font-bold text-foreground">건설 마켓</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">
            홈
          </Link>
          <Link to="/materials" className="text-sm font-medium transition-colors hover:text-primary">
            자재
          </Link>
          <Link to="/create-listing" className="text-sm font-medium transition-colors hover:text-primary">
            판매하기
          </Link>
          <Link to="/my-page" className="text-sm font-medium transition-colors hover:text-primary">
            마이페이지
          </Link>
          <Link to="/chat" className="text-sm font-medium transition-colors hover:text-primary">
            채팅
          </Link>
          <Link to="/token-market">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer">
              <Coins className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">50,000</span>
              <span className="text-xs text-muted-foreground">토큰</span>
            </div>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/token-market">
            <div className="flex md:hidden items-center gap-1.5 px-2 py-1 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/20 transition-colors">
              <Coins className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-foreground">50,000</span>
            </div>
          </Link>
          <Link to="/create-listing" className="hidden md:block">
            <Button variant="hero" size="default">
              <Plus className="mr-2 h-4 w-4" />
              자재 등록
            </Button>
          </Link>
          <Link to="/auth">
            <Button variant="outline" size="icon">
              <User className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-card md:hidden">
          <nav className="container mx-auto flex flex-col gap-2 p-4">
            <Link
              to="/"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              홈
            </Link>
            <Link
              to="/materials"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              자재
            </Link>
            <Link
              to="/create-listing"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              판매하기
            </Link>
            <Link
              to="/my-page"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              마이페이지
            </Link>
            <Link
              to="/chat"
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              채팅
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
