import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dkk2ZcTV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firm-api-B432KjJK.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getPublicSettings = createServerFn({ method: "GET" }).handler(createSsrRpc("6f882896a5bcfe6cbef8e66f57183aa815d5d07fe47fc97debbfeb41b11a1f5b"));
var submitInquiry = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("69f9b5bac946a779a02f1712428aa342c64de97341036b0a40c8183dff0a08c2"));
var getDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("61a0be0619fd5fceca5deff483e7c93d61471a2342237cf16406abd6440b3494"));
var claimDesk = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("7e066f96713ce4dc4a0e0a3bc1ba69cc6d25141b7c5998e0542154f093fd7b50"));
var saveSettings = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("3847e8fa74b0f9c813515145ba9db70e4d4e5ec681a6d42abd84d798b4e0a6d8"));
var addAdmin = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((email) => email).handler(createSsrRpc("6fb92020453dc4c15ad6d560af18dbd307fd019d4cb59ec5ef3263df196cb05e"));
//#endregion
export { saveSettings as a, getPublicSettings as i, claimDesk as n, submitInquiry as o, getDesk as r, addAdmin as t };
