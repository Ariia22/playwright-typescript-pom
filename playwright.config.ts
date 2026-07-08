/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: false,

    workers: 1,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    timeout: 90000,

    reporter: [
        ['html', {
            open: 'never'
        }]
    ],

    outputDir: 'test-results',

    use: {

        headless: false,

        actionTimeout: 15000,

        navigationTimeout: 30000,

        screenshot: 'off',

        video: 'off',

        trace: 'retain-on-failure',

        viewport: {
            width: 1600,
            height: 900
        }

    },

    projects: [

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        }

    ]

});