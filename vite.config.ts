import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { visualizer } from 'rollup-plugin-visualizer'
import { resolve } from 'path'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    dts({
      // rollupTypes: true,
      tsconfigPath: 'tsconfig.app.json',
      // insertTypesEntry: true
    }),
    // 自动按导入 Element Plus + 样式
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'css', // 自动引入对应组件的 css
        })
      ],
      dts: false, // 组件库不需要自动生成组件类型，这里关闭
    }),
    visualizer({
      open: true,
      filename: 'visualizer.html',
      gzipSize: true,
      brotliSize: true,
      emitFile: false
    })
  ],
  build: {
    lib: {
      // entry: './src/index.ts',
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'AprchellComponents',
      fileName: (format) => `aprchell-component.${format}.js`
    },
    rollupOptions: {
      external: ['vue', 'element-plus'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus'
        }
      }
    }
  }
})
