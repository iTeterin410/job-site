import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import Skills from './Skills';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import vacancyReducer from '../../store/vacancySlice';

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

describe('Skills', () => {
	it('рендер компонента', () => {
		renderWithProvider(<Skills />);
		expect(screen.getByText('Ключевые навыки')).toBeInTheDocument();
	});

	it('добавляет новый навык через инпут', async () => {
		renderWithProvider(<Skills />);
		const user = userEvent.setup();
		
		const state = store.getState().vacancy.filters;
		expect(state.searchSkills).toEqual(['TypeScript', 'React', 'Redux']);

		const skillsInput = screen.getByTestId('skillsInput');
		await user.type(skillsInput, 'HTML');

		const addButton = screen.getByTestId('buttonAddSkills');
		await user.click(addButton);

		const newState = store.getState().vacancy.filters;
		expect(newState.searchSkills).toEqual(['TypeScript', 'React', 'Redux', 'HTML']);
	});
});