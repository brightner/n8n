<script lang="ts" setup>
import { Primitive } from 'reka-ui';

interface TagProps {
	text: string;
	clickable?: boolean;
	size?: 'sm' | 'md' | 'lg';
}
defineOptions({ name: 'N8nTag' });
withDefaults(defineProps<TagProps>(), {
	clickable: true,
	size: 'sm',
});
</script>

<template>
	<Primitive
		:as="clickable ? 'button' : 'span'"
		:type="clickable ? 'button' : undefined"
		:class="['n8n-tag', $style.tag, $style[size], { [$style.clickable]: clickable }]"
		v-bind="$attrs"
	>
		<slot v-if="$slots['tag']" name="tag" />
		<span v-else :class="$style.text">{{ text }}</span>
	</Primitive>
</template>

<style lang="scss" module>
@use '../../css/mixins/focus';

.tag {
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: var(--tag--min-width, max-content);
	height: var(--tag--height);
	padding: var(--tag--padding);
	max-width: var(--tag--max-width);
	line-height: var(--tag--line-height);
	color: var(--tag--color--text);
	background-color: var(--tag--color--background);
	border: 1px solid var(--tag--border-color);
	border-radius: var(--tag--radius);
	font-size: var(--tag--font-size);
	transition: background-color 0.3s ease;
	user-select: none;

	&.clickable {
		appearance: none;
		font-weight: inherit;
		cursor: pointer;

		&:hover {
			background-color: var(--tag--color--background--hover);
			border-color: var(--tag--border-color--hover);
		}

		&:focus-visible {
			@include focus.focus-ring-with-border;
			outline-offset: calc(-1 * var(--focus--border-width));
		}
	}
}

.text {
	min-width: 0;
	line-height: normal;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.sm {
	--tag--height: var(--height--2xs);
	--tag--padding: 0 var(--spacing--4xs);
	--tag--font-size: var(--font-size--2xs);
}

.md {
	--tag--height: var(--height--xs);
	--tag--padding: var(--spacing--4xs) var(--spacing--2xs);
	--tag--font-size: var(--font-size--xs);
}

.lg {
	--tag--height: var(--height--sm);
	--tag--padding: var(--spacing--4xs) var(--spacing--2xs);
	--tag--font-size: var(--font-size--xs);
}
</style>
