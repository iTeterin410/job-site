import { useEffect } from 'react';
import { useTypedDispatch, useTypedSelector } from '../../hooks/redux';
import { vacancyFetch, setCurrentPage } from '../../store/vacancySlice';
import { Box, Loader, Pagination, Text } from '@mantine/core';
import CardVacancy from '../VacancyCard/VacancyCard';
import type { Vacancy } from '../../types/vacancy';
import styles from './VacancyList.module.css';

const VacancyList = () => {
	const dispatch = useTypedDispatch();
	const { items, status, error, totalPages, currentPage, filters } = useTypedSelector(
		state => state.vacancy
	);

	useEffect(() => {
		dispatch(
			vacancyFetch({
				page: currentPage - 1,
				searchText: filters.searchText,
				searchCity: filters.searchCity,
				searchSkills: filters.searchSkills,
			})
		);
	}, [dispatch, currentPage, filters.searchCity, filters.searchText, filters.searchSkills]);

	const onPageChange = (page: number) => {
		dispatch(setCurrentPage(page));
	};

	return (
		<Box className={styles.moduleVacancyList}>
			{status === 'loading' && <Loader color='cyan' size='xl' type='dots' />}
			{status === 'failed' && <Text>{error}</Text>}
			{status === 'succeeded' && items.length === 0 && <Text>Вакансии не найдены</Text>}
			{status === 'succeeded' &&
				items.map((vacancy: Vacancy) => (
					<CardVacancy key={vacancy.id} vacancy={vacancy} />
				))}
			{status === 'succeeded' && totalPages > 1 && (
				<Pagination
					total={totalPages}
					value={currentPage}
					onChange={onPageChange}
					mt='md'
					withEdges
					siblings={1}
					boundaries={1}
				/>
			)}
		</Box>
	);
};

export default VacancyList;