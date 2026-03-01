
export type WorkFormat = {
  id: string | number;
  name: string;
}


export type Vacancy = {
  id: string | number;
  name: string;                          
  salary: string | {                      
    from?: number;
    to?: number;
    currency?: string;
  } | null;
  experience: string | { name: string } | null;  
  employer?: { name: string; } | null;           
  work_format?: WorkFormat[];              
  area?: { name: string; } | null;         
  alternate_url: string;                   
}


export type CardVacancyProps = {
  vacancy: Vacancy;
}


export type VacancyFetchParams = {
  searchText?: string;
  searchCity?: string;
  searchSkills?: string[];
  page: number;
}


export type InitialStateType = {
  items: Vacancy[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  totalPages: number;
  currentPage: number;
  filters: {
    searchText: string;
    searchCity: string;
    searchSkills: string[];
  }
}