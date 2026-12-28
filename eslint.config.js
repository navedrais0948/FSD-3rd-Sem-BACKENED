/**
 * Root ESLint Flat Config (ESLint v9+) for FSD MERN Stack Practicals.
 * Keeps rules beginner-friendly while catching real bugs (unused vars,
 * undefined identifiers, accidental globals, etc.).
 */

module.exports = [
  {
    ignores: [
      "**/node_modules/**",
      "**/package-lock.json",
      "Experiment-02-File-System/sandbox/**",
      "**/*.mongosh.js",
      "Experiment-08-MongoDB-CRUD/mongosh-commands.js",
    ],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        console: "readonly",
        process: "readonly",
        module: "readonly",
        require: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        Buffer: "readonly",
        URL: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        setInterval: "readonly",
        clearInterval: "readonly",
        setImmediate: "readonly",
        fetch: "readonly",
      },
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_|^next$" }],
      "no-undef": "error",
      "no-redeclare": "error",
      "no-constant-condition": "warn",
      eqeqeq: ["warn", "always"],
    },
  },
];
