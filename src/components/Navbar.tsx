'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { User, LogOut, Search, Menu, X } from 'lucide-react';
import { useState, useEffect, KeyboardEvent } from 'react';

export default function Navbar() {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown as any);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown as any);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-[var(--color-mist)]/50 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-coral-dark)] rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <Search className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-serif font-bold text-black tracking-wide">
              拔草台
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {status === 'loading' ? (
              <div className="w-8 h-8 bg-[var(--color-mist)] rounded-full animate-pulse" />
            ) : session ? (
              <>
                <Link
                  href="/history"
                  className="text-sm font-medium text-[var(--color-ink-light)] hover:text-[var(--color-ink)] transition-colors relative group"
                >
                  我的查询
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-coral)] group-hover:w-full transition-all duration-300" />
                </Link>
                <div className="flex items-center gap-3 pl-4 border-l border-[var(--color-mist)]">
                  <span className="text-sm text-[var(--color-text-muted)]">
                    {session.user?.name || session.user?.email}
                  </span>
                  <div className="flex items-center gap-2">
                    {session.user?.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name || 'User'}
                        className="w-8 h-8 rounded-full ring-2 ring-[var(--color-mist)]"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-[var(--color-ink-light)] rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <button
                      onClick={() => signOut()}
                      className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-coral)] hover:bg-[var(--color-coral)]/5 rounded-lg transition-colors"
                      title="退出登录"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="px-6 py-2.5 bg-[var(--color-coral)] hover:bg-[var(--color-coral-dark)] text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                登录
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[var(--color-ink-light)] hover:text-[var(--color-ink)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[var(--color-mist)]/50">
          <div className="px-4 py-4 space-y-3">
            {session ? (
              <>
                <Link
                  href="/history"
                  className="block py-2 text-[var(--color-ink-light)] hover:text-[var(--color-ink)]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  我的查询
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 text-[var(--color-coral)]"
                >
                  退出登录
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  signIn();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-[var(--color-ink)] font-medium"
              >
                登录
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
