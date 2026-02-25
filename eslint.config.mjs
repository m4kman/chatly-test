import config from '@antfu/eslint-config';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default config(
  {
    react: true,
    nextjs: true,
    stylistic: false,
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'node/prefer-global/process': 'off',
      'func-style': ['error', 'expression'],
      'react-refresh/only-export-components': 'off',
      'react-hooks-extra/no-direct-set-state-in-use-effect': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/incompatible-library': 'off',
    },
  }
);
