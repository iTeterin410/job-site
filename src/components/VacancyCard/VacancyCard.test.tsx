import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MantineProvider } from '@mantine/core';
import VacancyCard from './VacancyCard';

const renderWithMantine = (component: React.ReactNode) =>
	render(<MantineProvider>{component}</MantineProvider>);

const mockVacancy = {
	id: 1,
	name: 'React Developer',
	salary: '70000 - 150000 RUR',
	experience: 'Без опыта',
	employer: { name: 'Girby' },
	work_format: [{ id: 'REMOTE', name: 'Удалённо' }],
	area: { name: 'Москва' },
	alternate_url: 'https://hh.ru/vacancy/123',
};

describe('VacancyCard', () => {
	it('рендер вакансии, зп и компании', () => {
		renderWithMantine(<VacancyCard vacancy={mockVacancy} />);
		expect(screen.getByText(/React Developer/i)).toBeInTheDocument();
		expect(screen.getByText(/70000 - 150000/i)).toBeInTheDocument();
		expect(screen.getByText(/Girby/i)).toBeInTheDocument();
	});

	it('рендер формата работы', () => {
		renderWithMantine(<VacancyCard vacancy={mockVacancy} />);
		expect(screen.getByText(/удалённо/i)).toBeInTheDocument();
	});

	it('кнопка откликнуться ведёт на hh.ru', () => {
		renderWithMantine(<VacancyCard vacancy={mockVacancy} />);
		expect(screen.getByRole('link', { name: /откликнуться/i })).toHaveAttribute(
			'href',
			mockVacancy.alternate_url
		);
	});
});