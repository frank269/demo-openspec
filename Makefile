.PHONY: setup test spec verify
setup:
	npm install --no-audit --no-fund
test:
	npm test
spec:
	npm run spec:validate
verify: test spec
