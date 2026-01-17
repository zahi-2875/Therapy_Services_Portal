export default {
	name: "QUnit test suite for the UI5 Application: com.therapy.portal",
	defaults: {
		page: "ui5://test-resources/com/therapy/portal/Test.qunit.html?testsuite={suite}&test={name}",
		qunit: {
			version: 2
		},
		sinon: {
			version: 4
		},
		ui5: {
			language: "EN",
			theme: "sap_horizon"
		},
		coverage: {
			only: "com/therapy/portal/",
			never: "test-resources/com/therapy/portal/"
		},
		loader: {
			paths: {
				"com/therapy/portal": "../"
			}
		}
	},
	tests: {
		"unit/unitTests": {
			title: "Unit tests for com.therapy.portal"
		},
		"integration/opaTests": {
			title: "Integration tests for com.therapy.portal"
		}
	}
};
