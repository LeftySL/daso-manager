export type CaseStatus = 'PENDING' | 'IN_PROGRESS' | 'APPROVED' | 'REJECTED';

export interface ForestCase {
  id: string;
  clientName: string;      
  kaek: string;           
  area: number;           
  location: string;       
  status: CaseStatus;     
  submissionDate: string; 
  
  coordinates: {
    lat: number;
    lng: number;
  };

  evidence: {
    videoUrl: string;     
    thumbnailUrl: string; 
    documentsCount: number; 
  };
}