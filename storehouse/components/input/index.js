import { componentInstall } from "@agar-ui/utils";
// 导入组件
import Input from "./src/index.vue";
// 提供按需加载的方式
export const agarInput = componentInstall(Input);
// 提供全局加载的方式
export default agarInput;



