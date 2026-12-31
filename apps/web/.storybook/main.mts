import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/nextjs-vite';

// Written by `storybook init` for monorepos: pnpm doesn't hoist, so addons are passed as absolute
// paths. This file is .mts because import.meta fails type-checking in this package's CommonJS-format .ts.
function getAbsolutePath(value: string) {
	return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

const config: StorybookConfig = {
	stories: [
		{ directory: '../../../packages/ui/stories', titlePrefix: 'UI' },
		{ directory: '../stories/web', titlePrefix: 'Web' },
	],
	addons: [
		getAbsolutePath('@storybook/addon-vitest'),
		getAbsolutePath('@storybook/addon-a11y'),
		getAbsolutePath('@storybook/addon-docs'),
		getAbsolutePath('@storybook/addon-mcp'),
	],
	framework: getAbsolutePath('@storybook/nextjs-vite'),
	staticDirs: ['../public'],
};

export default config;
