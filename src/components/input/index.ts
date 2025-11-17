import { ElInput } from "element-plus";
// import 'element-plus/es/components/input/style/css'
import type { App } from "vue";

ElInput.install = (app: App) => {
  app.component('ElInput', ElInput)
}

export default ElInput
