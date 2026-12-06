'use client';

import React from 'react';

interface Props {
  /** Ekran okuyucular için durum metni (görsel olarak gösterilmez). */
  text?: string;
  isDark?: boolean;
}

/**
 * Yükleme anında yalnızca düz arka plan gösterir: logo, animasyon veya
 * tam ekran karşılama yok. İçerik hazır olunca doğrudan yerini alır.
 */
export default function ForumLoadingScreen({ text = 'Yükleniyor', isDark = true }: Props) {
  return (
    <div
      role="status"
      aria-busy="true"
      style={{ minHeight: '100vh', background: isDark ? '#08111f' : '#f8fafc' }}
    >
      <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{text}</span>
    </div>
  );
}
