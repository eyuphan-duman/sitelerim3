'use client';
import { ADMIN_PATH } from '@/lib/adminPath';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Phone, Mail, X, MessageCircle } from 'lucide-react';

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.765.46 3.488 1.332 5.006L2.128 21.87l4.982-1.306A9.957 9.957 0 0012.012 22c5.532 0 10.012-4.48 10.012-10.012C22.024 6.48 17.544 2 12.012 2z" fill="#25D366"/>
    <path d="M17.472 15.654c-.26-.13-1.542-.762-1.78-.85-.238-.088-.412-.13-.586.13-.174.26-.674.85-.826 1.024-.152.174-.304.196-.564.066a7.286 7.286 0 01-2.146-1.32c-.822-.71-1.378-1.586-1.54-1.846-.162-.26-.018-.4.112-.53.118-.118.26-.304.39-.456.13-.152.174-.26.26-.434.088-.174.044-.326-.022-.456-.066-.13-.586-1.412-.804-1.934-.212-.508-.426-.438-.586-.446-.152-.008-.326-.008-.5-.008a.964.964 0 00-.694.326c-.238.26-.912.89-.912 2.172 0 1.282.934 2.52 1.064 2.694.13.174 1.836 2.802 4.444 3.896.62.26 1.106.416 1.482.532.622.194 1.188.166 1.636.1.498-.074 1.542-.63 1.76-1.24.218-.61.218-1.13.152-1.24-.066-.11-.24-.174-.5-.304z" fill="#FFF"/>
  </svg>
);

const WhatsAppGlyph = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.765.46 3.488 1.332 5.006L2.128 21.87l4.982-1.306A9.957 9.957 0 0012.012 22c5.532 0 10.012-4.48 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm5.46 13.654c-.26-.13-1.542-.762-1.78-.85-.238-.088-.412-.13-.586.13-.174.26-.674.85-.826 1.024-.152.174-.304.196-.564.066a7.286 7.286 0 01-2.146-1.32c-.822-.71-1.378-1.586-1.54-1.846-.162-.26-.018-.4.112-.53.118-.118.26-.304.39-.456.13-.152.174-.26.26-.434.088-.174.044-.326-.022-.456-.066-.13-.586-1.412-.804-1.934-.212-.508-.426-.438-.586-.446-.152-.008-.326-.008-.5-.008a.964.964 0 00-.694.326c-.238.26-.912.89-.912 2.172 0 1.282.934 2.52 1.064 2.694.13.174 1.836 2.802 4.444 3.896.62.26 1.106.416 1.482.532.622.194 1.188.166 1.636.1.498-.074 1.542-.63 1.76-1.24.218-.61.218-1.13.152-1.24-.066-.11-.24-.174-.5-.304z" />
  </svg>
);

export default function QuickContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Mobilde ana sayfa ve iletişimde kullanıcı aşağı kaydırınca; diğer sayfalarda doğrudan göster
  useEffect(() => {
    const hasTopHeroButtons = pathname === '/' || pathname === '/iletisim';
    const onScroll = () => {
      if (!hasTopHeroButtons) {
        setShowMobileBar(true);
      } else {
        setShowMobileBar(window.scrollY > 180);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isExcludedRoute =
    Boolean(pathname?.startsWith('/forum')) ||
    Boolean(pathname?.startsWith('/bildirimler')) ||
    Boolean(pathname?.startsWith(ADMIN_PATH)) ||
    (typeof window !== 'undefined' && (
      window.location.pathname.startsWith('/forum') ||
      window.location.pathname.startsWith('/bildirimler') ||
      window.location.pathname.startsWith(ADMIN_PATH)
    ));

  if (isExcludedRoute) {
    return null;
  }

  const rawPhoneNumber = '5078751503';
  const whatsappUrl = `https://wa.me/90${rawPhoneNumber}?text=Merhaba%20Furkan%20Bey%2C%2015%20dakikal%C4%B1k%20%C3%BCcretsiz%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme%20ve%20psikoterapi%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`;
  const callUrl = `tel:+90${rawPhoneNumber}`;

  return (
    <>
      <style jsx global>{`
        .quick-contact-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 999999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-family: 'Inter', sans-serif;
        }
        .quick-contact-menu {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 16px;
          opacity: 0;
          transform: translateY(20px);
          pointer-events: none;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
          will-change: transform, opacity;
        }
        .quick-contact-menu.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .quick-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          outline: none;
          text-decoration: none;
        }
        .quick-contact-label {
          background: #091221;
          color: #f4f7fb;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 8px 14px;
          border-radius: 3px;
          border: 1px solid rgba(142, 180, 219, 0.35);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transform: translateX(10px);
          transition: transform 0.25s ease, opacity 0.25s ease;
          will-change: transform, opacity;
          white-space: nowrap;
          pointer-events: none;
        }
        .quick-contact-item:hover .quick-contact-label {
          opacity: 1;
          transform: translateX(0);
        }
        .quick-contact-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
          transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          will-change: transform;
          color: white;
        }
        .quick-contact-btn:hover {
          transform: scale(1.1);
        }
        .quick-contact-main-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #091221;
          color: #f4f7fb;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid rgba(158, 192, 230, 0.45);
          cursor: pointer;
          box-shadow: 0 10px 28px rgba(9, 18, 33, 0.35);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.25s ease;
          will-change: transform;
          position: relative;
        }
        .quick-contact-main-btn:hover {
          transform: scale(1.06);
          border-color: #9ec0e6;
        }
        .quick-contact-main-pulse {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          border-radius: 50%;
          border: 1.5px solid rgba(142, 180, 219, 0.55);
          animation: quick-contact-pulse 2.2s infinite;
          pointer-events: none;
          opacity: 0.5;
          z-index: -1;
        }
        @keyframes quick-contact-pulse {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        /* Mobil Sabit Alt Bar (Sticky Bottom Bar) */
        .mobile-sticky-cta {
          display: none;
        }

        @media (max-width: 900px) {
          .quick-contact-container {
            display: none !important;
          }

          .mobile-sticky-cta {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 999999;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
            padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
            background: rgba(9, 18, 33, 0.96);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border-top: 1px solid rgba(158, 192, 230, 0.24);
            box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.34);
            transform: translateY(110%);
            opacity: 0;
            pointer-events: none;
            transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease;
          }

          .mobile-sticky-cta.is-visible {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }

          .mobile-sticky-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 46px;
            padding: 10px 12px;
            border-radius: 4px;
            font-family: 'Inter', sans-serif;
            font-size: 0.88rem;
            font-weight: 700;
            letter-spacing: 0.01em;
            text-decoration: none;
            white-space: nowrap;
          }

          .mobile-sticky-btn.is-call {
            background: #f4f7fb;
            color: #091221;
            border: 1px solid #f4f7fb;
          }

          .mobile-sticky-btn.is-whatsapp {
            background: #25d366;
            color: #062111;
            border: 1px solid #25d366;
          }

          body {
            padding-bottom: 66px;
          }
        }
      `}</style>

      {/* Masaüstü Hızlı İletişim Menüsü */}
      <div className="quick-contact-container" ref={containerRef}>
        <div className={`quick-contact-menu ${isOpen ? 'open' : ''}`}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track-source="desktop_fab_whatsapp"
            className="quick-contact-item"
            onClick={() => setIsOpen(false)}
            aria-label="WhatsApp İle İletişime Geçin"
          >
            <span className="quick-contact-label">WhatsApp&apos;tan Yazın</span>
            <div className="quick-contact-btn" style={{ background: 'white' }}>
              <WhatsAppIcon />
            </div>
          </a>

          <a
            href={callUrl}
            data-track-source="desktop_fab_call"
            className="quick-contact-item"
            onClick={() => setIsOpen(false)}
            aria-label="Telefonla Arayın"
          >
            <span className="quick-contact-label">Hemen Arayın</span>
            <div className="quick-contact-btn" style={{ background: '#0070f3' }}>
              <Phone size={18} />
            </div>
          </a>

          <button
            type="button"
            className="quick-contact-item"
            onClick={() => {
              router.push('/iletisim');
              setIsOpen(false);
            }}
            aria-label="İletişim Formuna Git"
          >
            <span className="quick-contact-label">Mesaj Gönderin</span>
            <div className="quick-contact-btn" style={{ background: 'var(--navy)', border: '1px solid rgba(201,169,110,0.4)' }}>
              <Mail size={18} color="var(--gold)" />
            </div>
          </button>
        </div>

        <button
          type="button"
          className="quick-contact-main-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Hızlı İletişim Menüsü"
          aria-expanded={isOpen}
        >
          {!isOpen && <div className="quick-contact-main-pulse" />}
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>

      {/* Mobil Sabit Alt Bar (Ara + 15 Dk Ön Görüşme) */}
      <nav
        className={`mobile-sticky-cta ${showMobileBar ? 'is-visible' : ''}`}
        aria-label="Hızlı Randevu ve İletişim Çubuğu"
      >
        <a
          href={callUrl}
          data-track-source="mobile_sticky_call"
          className="mobile-sticky-btn is-call"
        >
          <Phone size={16} strokeWidth={2.2} />
          <span>Ara</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track-source="mobile_sticky_whatsapp"
          className="mobile-sticky-btn is-whatsapp"
        >
          <WhatsAppGlyph />
          <span>15 Dk Ön Görüşme</span>
        </a>
      </nav>
    </>
  );
}
