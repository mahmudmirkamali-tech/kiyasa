import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-nav-Bzi-wFfO.js
var import_jsx_runtime = require_jsx_runtime();
function AppNav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "mb-6 flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold text-accent",
			children: "دستیار محمود"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex rounded-full border border-line bg-surface p-1 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "rounded-full px-4 py-2 text-ink",
				activeProps: { className: "rounded-full bg-accent px-4 py-2 text-accent-ink" },
				activeOptions: { exact: true },
				children: "فرم"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/tasks",
				className: "rounded-full px-4 py-2 text-ink",
				activeProps: { className: "rounded-full bg-accent px-4 py-2 text-accent-ink" },
				children: "وظایف"
			})]
		})]
	});
}
//#endregion
export { AppNav as t };
