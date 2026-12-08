module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        require: ['features/support/*.ts', 'features/step_definitions/*.ts'],
        requireModule: ['tsx/cjs'],
        format: ['@serenity-js/cucumber', 'json:target/cucumber-reports/cucumber.json'],
        formatOptions: { specDirectory: 'features' },
    },
};
