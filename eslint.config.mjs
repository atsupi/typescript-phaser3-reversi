import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
  // 1. 除外対象（AWS CDKの生成物やビルド出力）
  {
    ignores: ['node_modules/**', 'dist/**', 'cdk.out/**', '**/*.js', '**/*.d.ts'],
  },
  // 2. 推奨ルールの適用
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  // 3. Node.js環境設定とルールの調整
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // 既存コードの導入初期は any を警告に留める（必要に応じて 'error' に変更）
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  }
);
