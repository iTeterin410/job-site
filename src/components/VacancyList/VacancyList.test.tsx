import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import vacancyReducer from '../../store/vacancySlice';
import VacancyList from './VacancyList';
import { describe, it, expect, vi } from 'vitest';
import { MantineProvider } from '@mantine/core';

// Мок данных
const mockVacancies = {
	items: [
		{ id: 1, name: 'React Dev', employer: { name: 'Company' }, alternate_url: 'url' }
	],
	pages: 1
};

// Мок fetch
global.fetch = vi.fn(() =>
	Promise.resolve({
		ok: true,
		json: () => Promise.resolve(mockVacancies)
	})
) as any;

const store = configureStore({
	reducer: { vacancy: vacancyReducer },
});

const renderWithProvider = (component: React.ReactNode) =>
	render(
		<Provider store={store}>
			<MantineProvider>
				{component}
			</MantineProvider>
		</Provider>
	);

describe('VacancyList', () => {
	it('рендерит список вакансий', async () => {
		renderWithProvider(<VacancyList />);
		// Здесь можно добавить ожидание появления данных
	});
});