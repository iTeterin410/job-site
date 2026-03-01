import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Vacancy, InitialStateType, VacancyFetchParams } from '../types/vacancy';


const initialState: InitialStateType = {
  items: [],
  status: 'idle',
  error: null,
  totalPages: 0,
  currentPage: 1,
  filters: {
    searchText: '',
    searchCity: '',
    searchSkills: ['TypeScript', 'React', 'Redux'],
  }
};


export const vacancyFetch = createAsyncThunk(
  'vacancy/vacancyFetch',
  async ({ searchText = '', searchCity = '', page }: VacancyFetchParams, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({
        industry: '7',
        professional_role: '96',
        page: page.toString(),
        per_page: '10',
      });

      if (searchText) params.append('text', searchText);
      if (searchCity && searchCity !== '') params.append('area', searchCity);
  

      const url = `https://api.hh.ru/vacancies?${params.toString()}`;
      const response = await fetch(url);
      
      if (!response.ok) throw new Error('Ошибка при получении данных с HH');

      const data = await response.json();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const vacancySlice = createSlice({
  name: 'vacancy',
  initialState,
  reducers: {
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.currentPage = 1; 
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(vacancyFetch.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(vacancyFetch.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalPages = action.payload.pages;
        state.status = 'succeeded';
      })
      .addCase(vacancyFetch.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка при загрузке данных';
      });
  },
});

export const { setCurrentPage, setFilters } = vacancySlice.actions;
export default vacancySlice.reducer;