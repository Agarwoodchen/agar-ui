import { componentInstall } from "@agar-ui/utils"

// 导入 Accordion 组件
import Accordion from "./src/index.vue"

// 提供按需加载的方式
export const agarAccordion = componentInstall(Accordion)

// 提供全局加载的方式
export default agarAccordion
