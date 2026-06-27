import { isExpoOrReactNative } from "./isExpoOrReactNative.js";

/** Sentinel WeakMap key when Expo GL reports a null framebuffer handle. */
const NULL_FRAMEBUFFER_KEY = { __expoGlNullFramebuffer: true };

/** @type {WeakSet<WebGLRenderer>} */
const patchedRenderers = new WeakSet();

/**
 * Expo GL can pass a null framebuffer handle to Three.js drawBuffers while renderTarget
 * is set, which throws "WeakMap key must be an Object".
 *
 * @param {import("three").WebGLRenderer} renderer
 */
export function patchExpoGlDrawBuffers(renderer) {

	if(renderer === null || !isExpoOrReactNative() || patchedRenderers.has(renderer)) {

		return;

	}

	const state = renderer.state;

	if(state === null || typeof state.drawBuffers !== "function") {

		return;

	}

	patchedRenderers.add(renderer);

	const original = state.drawBuffers.bind(state);

	state.drawBuffers = function(renderTarget, framebuffer) {

		if(renderTarget !== null && renderTarget !== undefined &&
			(framebuffer === null || framebuffer === undefined)) {

			framebuffer = NULL_FRAMEBUFFER_KEY;

		}

		return original(renderTarget, framebuffer);

	};

}
