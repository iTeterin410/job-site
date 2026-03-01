import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CitySelect from './CitySelect';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MantineProvider } from '@mantine/core';
import vacancyReducer from '../../store/vacancySlice';
import userEvent from '@testing-library/user-event';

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

describe('CitySelect component', () => {
	it('рендер компонента со списком', () => {
		renderWithProvider(<CitySelect />);
		expect(screen.getByPlaceholderText(/Выберете вариант/i)).toBeInTheDocument();
		expect(screen.getByText(/Все города/i)).toBeInTheDocument();
		expect(screen.getByText(/Москва/i)).toBeInTheDocument();
		expect(screen.getByText(/Санкт-Петербург/i)).toBeInTheDocument();
	});

	it('изменение searchCity в store при выборе города', async () => {
		renderWithProvider(<CitySelect />);

		const user = userEvent.setup();

		const selectInput = screen.getByTestId('citySelectInput');
		expect(selectInput).toHaveValue('Все города');

		const cityMoscow = screen.getByText('Москва');
		await user.click(cityMoscow);
		expect(selectInput).toHaveValue('Москва');
		
		const state = store.getState().vacancy.filters;
		expect(state.searchCity).toBe('1');
	});
});