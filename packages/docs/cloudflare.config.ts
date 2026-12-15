import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'ghostsui',
		compatibilityDate: '2026-01-04',
		compatibilityFlags: ['nodejs_als'],
		workersDev: false,
		previewUrls: true,
		domains: ['ui.ghostdev.xyz'],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
