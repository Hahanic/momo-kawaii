import { makeInstaller } from "@momo-kawaii/utils";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import components from "./components";
import "@momo-kawaii/theme/index.css";

library.add(fas);
const installer = makeInstaller(components);

// 方便用户按需导入组件
export * from "@momo-kawaii/components";
// 方便用户导入全部组件
export default installer;
