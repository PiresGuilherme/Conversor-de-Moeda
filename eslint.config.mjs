import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'

export default tseslint.config(
  // Configuração base do ESLint para JavaScript
  eslint.configs.recommended,
  // Configurações recomendadas para TypeScript
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      // Define que estamos em um ambiente Node.js
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // Aqui você pode customizar suas regras:
      'no-console': 'warn', // Avisa se houver console.log (comum em produção)
      '@typescript-eslint/no-explicit-any': 'warn', // Evita o uso excessivo de 'any'
      'quotes': ['error', 'single'], // Força o uso de aspas simples
      'semi': ['error', 'never'], // Opcional: Remove a obrigatoriedade de ponto e vírgula
    },
  },
  {
    // Ignora pastas que não precisam de linting
    ignores: ['dist/', 'node_modules/'],
  }
)
