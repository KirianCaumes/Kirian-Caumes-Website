/**
 * {@link https://github.com/okonet/lint-staged#configuration} Documentation
 * @type {import('lint-staged').Config}
 */
module.exports = {
    '*': ['cspell --no-progress --dot --gitignore --no-must-find-files .'],
    '*.{ts,tsx,mts}': [
        "bash -c 'tsc --noEmit'",
        'oxfmt --check --no-error-on-unmatched-pattern',
        'oxlint --no-error-on-unmatched-pattern',
        'cspell --no-progress --dot --gitignore --no-must-find-files .',
    ],
    '*.{js,jsx,mjs}': [
        'oxfmt --check --no-error-on-unmatched-pattern',
        'oxlint --no-error-on-unmatched-pattern',
        'cspell --no-progress --dot --gitignore --no-must-find-files .',
    ],
    '*.{css,scss,sass}': [
        'oxfmt --check --no-error-on-unmatched-pattern',
        'stylelint --max-warnings 0',
        'cspell --no-progress --dot --gitignore --no-must-find-files .',
    ],
    '*.{html,json,svg,yml,xml}': [
        'oxfmt --check --no-error-on-unmatched-pattern',
        'cspell --no-progress --dot --gitignore --no-must-find-files .',
    ],
}
