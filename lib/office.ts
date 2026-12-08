// Yüz yüze görüşmelerin yapıldığı ofisin konum bilgileri (tek kaynak).
export const OFFICE_NAME = 'Kiron Psikolojik Danışmanlık Merkezi';
export const OFFICE_STREET = 'Öğretmenler Cd. Kardelen Apartmanı D:5/5';
export const OFFICE_DISTRICT = 'Çukurambar';
export const OFFICE_POSTAL_CODE = '06530';
export const OFFICE_ADDRESS =
  'Çukurambar, Öğretmenler Cd. Kardelen Apartmanı D:5/5, 06530 Çankaya/Ankara';

const MAPS_QUERY = encodeURIComponent(`${OFFICE_NAME}, ${OFFICE_ADDRESS}`);

/** Google Haritalar'da işletme kaydını açar (yol tarifi buradan alınır). */
export const OFFICE_MAPS_URL = `https://www.google.com/maps?q=${MAPS_QUERY}&ftid=0x14d349919836161f:0xea43fc570e2774f4`;

/** Sayfaya gömülü harita (API anahtarı gerektirmez). */
export const OFFICE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=16&output=embed`;
