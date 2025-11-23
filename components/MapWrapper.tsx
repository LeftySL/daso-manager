"use client"; // ΑΥΤΟ ΕΙΝΑΙ ΤΟ ΚΛΕΙΔΙ

import dynamic from 'next/dynamic';

// Εδώ κάνουμε το import με ssr: false, γιατί εδώ ΕΠΙΤΡΕΠΕΤΑΙ (είμαστε σε Client Component)
const CaseMap = dynamic(() => import('./CaseMap'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-gray-100 flex items-center justify-center">Φόρτωση Χάρτη...</div>
});

interface Props {
  lat: number;
  lng: number;
}

export default function MapWrapper({ lat, lng }: Props) {
  return <CaseMap lat={lat} lng={lng} />;
}