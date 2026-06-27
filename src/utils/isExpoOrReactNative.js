/** True when running under React Native / Expo (no DOM, or navigator.product). */
export function isExpoOrReactNative() {

	return (typeof document === "undefined") ||
		(typeof navigator !== "undefined" && navigator.product === "ReactNative");

}
