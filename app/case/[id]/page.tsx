import { cases } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MapWrapper from '@/components/MapWrapper'; // Φέρνουμε τον "Μεσάζοντα" κανονικά

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function CasePage({ params }: Props) {
  
  const { id } = await params;
  const currentCase = cases.find((c) => c.id === id);

  if (!currentCase) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto mb-6">
        <Link 
          href="/" 
          className="text-emerald-600 font-medium hover:underline flex items-center gap-2"
        >
          ← Επιστροφή στις Υποθέσεις
        </Link>
      </div>

      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {currentCase.clientName}
          </h1>
          <p className="text-gray-500 mt-1">
            ΚΑΕΚ: {currentCase.kaek} • {currentCase.location}
          </p>

          <p className="mt-4 text-gray-700 text-lg bg-emerald-50 p-4 rounded-lg border border-emerald-100">
            📝 <strong>Περιγραφή:</strong> {currentCase.description}
          </p>
        </div>
        <span className="px-4 py-2 rounded-lg bg-white border shadow-sm font-semibold text-gray-700">
          Κατάσταση: {currentCase.status}
        </span>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Αριστερά: Χάρτης (Μέσω του Wrapper) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h2 className="text-xl font-bold mb-4">📍 Γεωγραφικός Εντοπισμός</h2>
            
            <div className="h-80 w-full rounded-lg overflow-hidden border border-gray-200 shadow-inner relative z-0">
               {/* Χρησιμοποιούμε το MapWrapper αντί για CaseMap */}
               <MapWrapper lat={currentCase.coordinates.lat} lng={currentCase.coordinates.lng} />
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
               <div className="bg-gray-50 p-3 rounded-lg">
                 <span className="text-gray-500 text-sm block">Εμβαδόν</span>
                 <span className="font-semibold text-gray-800">{currentCase.area.toLocaleString()} τ.μ.</span>
               </div>
               <div className="bg-gray-50 p-3 rounded-lg">
                 <span className="text-gray-500 text-sm block">Ημερομηνία</span>
                 <span className="font-semibold text-gray-800">{currentCase.submissionDate}</span>
               </div>
            </div>
        </div>

        {/* Δεξιά: Video Player */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h2 className="text-xl font-bold mb-4">🎥 Αποδεικτικό Υλικό (Drone)</h2>
            <div className="bg-black rounded-lg h-80 w-full overflow-hidden shadow-inner">
               <video 
                 controls 
                 className="w-full h-full object-cover"
                 poster={currentCase.evidence.thumbnailUrl}
               >
                 <source src={currentCase.evidence.videoUrl} type="video/mp4" />
                 Ο browser σας δεν υποστηρίζει βίντεο.
               </video>
            </div>
            <p className="mt-4 text-sm text-gray-500 italic">
              * Το βίντεο αποτελεί αποδεικτικό στοιχείο της βλάστησης κατά την ημερομηνία αυτοψίας.
            </p>
        </div>

      </div>
    </div>
  );
}