import Link from 'next/link';
import { ForestCase } from '@/types';

interface Props {
  data: ForestCase;
}

export default function CaseCard({ data }: Props) {
  
  // Συνάρτηση για τα χρώματα των Status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'bg-green-100 text-green-800 border-green-200';
      case 'REJECTED': return 'bg-red-100 text-red-800 border-red-200';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 overflow-hidden flex flex-col h-full">
      {/* Εικόνα / Thumbnail */}
      <div className="h-48 w-full relative bg-gray-200">
        <img 
          src={data.evidence.thumbnailUrl} 
          alt={data.clientName}
          className="w-full h-full object-cover"
        />
        {/* Ετικέτα Status */}
        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(data.status)}`}>
          {data.status}
        </span>
      </div>

      {/* Πληροφορίες */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
            <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="font-bold text-gray-900 text-lg line-clamp-1">{data.clientName}</h3>
                <p className="text-sm text-gray-500">ΚΑΕΚ: {data.kaek}</p>
            </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
                <span>📍 {data.location}</span>
            </div>
            <div className="flex items-center gap-2">
                <span>📐 {data.area.toLocaleString()} τ.μ.</span>
            </div>
            </div>
        </div>

        <Link 
          href={`/case/${data.id}`}
          className="mt-6 block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-sm"
        >
          Διαχείριση
        </Link>
      </div>
    </div>
  );
}