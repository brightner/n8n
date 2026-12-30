import userEvent from '@testing-library/user-event';

import N8nTags from './Tags.vue';
import { createComponentRenderer } from '../../__tests__/render';

const renderComponent = createComponentRenderer(N8nTags);

const tags = ['alpha', 'beta', 'gamma', 'delta', 'epsilon'].map((name) => ({ id: name, name }));

describe('N8nTags', () => {
	it('activates clickable tags with Enter, Space and a mouse click in tab order', async () => {
		const user = userEvent.setup();
		const categories = [
			{ id: '1', name: 'Marketing' },
			{ id: '2', name: 'Sales' },
			{ id: '3', name: 'Productivity' },
		];
		const { getByRole, emitted } = renderComponent({ props: { tags: categories } });

		await user.tab();
		expect(getByRole('button', { name: 'Marketing' })).toHaveFocus();
		await user.keyboard('{Enter}');
		await user.tab();
		expect(getByRole('button', { name: 'Sales' })).toHaveFocus();
		await user.keyboard(' ');
		await user.tab();
		const last = getByRole('button', { name: 'Productivity' });
		expect(last).toHaveFocus();
		await user.click(last);

		expect(emitted('click:tag')).toEqual([
			['1', expect.any(PointerEvent)],
			['2', expect.any(PointerEvent)],
			['3', expect.any(PointerEvent)],
		]);
	});

	it('keeps non-clickable tags out of the tab order', async () => {
		const user = userEvent.setup();
		const { getByText, queryByRole } = renderComponent({ props: { tags, clickable: false } });

		await user.tab();

		expect(getByText('alpha')).toBeVisible();
		expect(queryByRole('button')).not.toBeInTheDocument();
		expect(document.body).toHaveFocus();
	});

	it('shows all tags when truncate is off', () => {
		const { getByText, queryByText } = renderComponent({ props: { tags, truncateAt: 2 } });

		expect(getByText('epsilon')).toBeInTheDocument();
		expect(queryByText(/more$/)).not.toBeInTheDocument();
	});

	it('shows the number of hidden tags and all tags after a click on it', async () => {
		const { getByText, queryByText, emitted } = renderComponent({
			props: { tags, truncate: true, truncateAt: 2 },
		});

		expect(queryByText('gamma')).not.toBeInTheDocument();

		await userEvent.click(getByText('+3 more'));

		expect(getByText('epsilon')).toBeInTheDocument();
		expect(queryByText('+3 more')).not.toBeInTheDocument();
		expect(emitted('expand')).toEqual([[true]]);
	});
});
