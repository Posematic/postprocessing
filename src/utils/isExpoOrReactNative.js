export function isExpoOrReactNative() {

	if(typeof navigator !== "undefined" && navigator.product === "ReactNative") {

		return true;

	}

	if(typeof global !== "undefined") {

		const g = global;

		if(g.nativeCallSyncHook || g.__expo || g.expo) {

			return true;

		}

	}

	return false;

}
