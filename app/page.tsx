import { cases } from '@/lib/data'; // Φέρνουμε τα δεδομένα μας
import CaseCard from '@/components/CaseCard'; // Φέρνουμε το component της κάρτας

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Κεφαλίδα / Header */}
      <div className="max-w-7xl mx-auto mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          🌲 Daso-Manager
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Σύστημα Διαχείρισης Υποθέσεων Δασικών Χαρτών
        </p>
      </div>

      {/* Grid Layout: Εδώ "στρώνουμε" τις κάρτες */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cases.map((singleCase) => (
          <CaseCard key={singleCase.id} data={singleCase} />
        ))}
      </div>
    </main>
  );
}