
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  type: string;
  location: string;
  image: string;
  status: 'Completed' | 'Ongoing';
}
