import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import dts from 'rollup-plugin-dts';
import terser from '@rollup/plugin-terser';

export default [
  {
    input: 'src/index.ts',
    output: [
      {
        file: 'build/index.js',
        format: 'cjs',
        sourcemap: false,
      },
      {
        file: 'build/index.esm.js',
        format: 'esm',
        sourcemap: false,
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        declaration: true,
        declarationDir: 'build',
      }),
      terser(), // 添加代码压缩插件
    ],
  },
  {
    input: 'src/index.ts',
    output: [{
      file: 'build/index.d.ts',
      format: 'esm'
    }],
    plugins: [dts()],
  },
];