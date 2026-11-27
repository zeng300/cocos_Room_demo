// eslint.config.mjs (Flat Config)
// Cocos Creator + TypeScript 项目专用配置
import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export default [
  // 1. JavaScript 基础推荐规则
  js.configs.recommended,

  // 2. TypeScript 推荐规则
  ...tseslint.configs.recommended,

  // 3. 项目自定义规则（仅检查脚本文件）
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",
    },
  },

  // 4. 【关键】关闭与 Prettier 冲突的格式规则（必须放在较后位置）
  eslintConfigPrettier,

  // 5. 忽略 Cocos Creator 构建/缓存目录与无需检查的文件
  {
    ignores: [
      "library/",
      "temp/",
      "build/",
      "profiles/",
      "native/",
      "node_modules/",
      "dist/",
      "*.config.js",
      "*.config.mjs",
      "eslint.config.mjs",
    ],
  },
];
