import type { App } from "vue";
import * as components from './components/index'

export * from './components/index'

export default {
  install(app: App) {
    for (const key in components) {
      const component: any = (components as any)[key]
      if (component?.install) {
        app.use(component)
      }
    }

  }
}
