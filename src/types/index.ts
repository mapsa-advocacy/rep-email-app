export interface Representative {
  name: string;
  party: string | null;
  email: string | null;
}

export interface School {
  id: string;
  schoolName: string;
  senator: Representative;
  representative: Representative;
}
