import MyButton from './Mybutton.vue'
import type { App } from 'vue'

// 单组件按需安装的 install
MyButton.install = (app: App) => {
  app.component('MyButton', MyButton)
}

export default MyButton
