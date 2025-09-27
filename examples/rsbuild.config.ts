import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

// 获取当前文件的目录路径
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [pluginReact()],
  source: {
    // 指定入口文件
    entry: {
      index: './src/main.tsx'
    }
  },
  output: {
    assetPrefix: './',
    // 只有在构建时才将 React 标记为外部依赖
    // 开发模式下让 RSBuild 能够解析 React
    externals: process.env.NODE_ENV === 'production' ? {
      'react': 'React',
      'react-dom': 'ReactDOM'
    } : undefined
  },
  // 添加路径解析配置
  //@ts-ignore
  resolve: {
    // 确保 TypeScript 可以找到类型定义
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json']
  },
  // 配置 TypeScript 以正确处理 JSX
  tsLoader: {
    compilerOptions: {
      jsx: 'react-jsx',
      jsxImportSource: 'react'
    }
  }
});