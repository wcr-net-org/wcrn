import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { t as useSiteSettings } from "./site-settings-Dh6LtXyz.mjs";
import { t as EmbeddedForm } from "./embedded-form-304aTNlN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/join-reJhyfsH.js
var import_jsx_runtime = require_jsx_runtime();
function JoinPage() {
	const { joinFormUrl } = useSiteSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Join Us",
		title: "Become part of the network",
		description: "Whether you're an aspiring researcher, a student, or a community observer — there's a way in. Fill out the form below and we'll be in touch."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-wcrn py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmbeddedForm, {
			kind: "join",
			url: joinFormUrl,
			title: "WCRN application form"
		})
	})] });
}
//#endregion
export { JoinPage as component };
