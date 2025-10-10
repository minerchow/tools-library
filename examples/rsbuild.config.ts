import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import autoprefixer from 'autoprefixer';
import path from 'path';
import postcssPxtorem from 'postcss-pxtorem';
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
    // 将输出目录设置为根目录的dist文件夹
    distPath: {
      root: '../dist'
    },
    // 只有在构建时才将 React 标记为外部依赖
    // 开发模式下让 RSBuild 能够解析 React
    externals: process.env.NODE_ENV === 'production' ? {
      'react': 'React',
      'react-dom': 'ReactDOM'
    } : undefined,
    polyfill: 'entry'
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
  },
  // 配置 PostCSS 插件 - p2xrem
  tools: {
    postcss: (config) => {
      // 确保 postcssOptions 和 plugins 存在
      if (!config.postcssOptions) {
        config.postcssOptions = { plugins: [] };
      }
      if (!config.postcssOptions.plugins) {
        config.postcssOptions.plugins = [];
      }

      // 添加 autoprefixer 插件
      config.postcssOptions.plugins.push(
        autoprefixer({
          // 使用非常旧的浏览器列表来强制生成前缀
          overrideBrowserslist: [
            'IE >= 9',
            'Android >= 2.3',
            'iOS >= 7',
            'last 5 versions'
          ],
          grid: true,
          // 强制添加前缀，即使在现代浏览器中不需要
          cascade: true
        })
      );
      
      // 添加 postcss-pxtorem 插件
      config.postcssOptions.plugins.push(
        postcssPxtorem({
          // 750px设计稿基准，通常设置为75（1rem = 100px设计稿宽度）
          rootValue: 75,
          // 匹配所有属性
          propList: ['*'],
          // 不需要转换的选择器
          selectorBlackList: [],
          // 是否替换px
          replace: true,
          // 是否在媒体查询中转换
          mediaQuery: false,
          // 最小的px值，低于此值不转换
          minPixelValue: 0
        })
      );
      return config;
    }
  }
});