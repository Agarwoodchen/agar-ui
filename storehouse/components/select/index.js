import { componentInstall } from "@agar-ui/utils";

// 导入 Select 组件
import Select from "./src/index.vue";

// 提供按需加载的方式
export const agarSelect = componentInstall(Select);

// 提供全局加载的方式
export default agarSelect;
