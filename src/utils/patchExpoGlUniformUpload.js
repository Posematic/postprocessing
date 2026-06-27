const UNIFORM_FV = ["uniform1fv", "uniform2fv", "uniform3fv", "uniform4fv"];
const UNIFORM_MATRIX = ["uniformMatrix2fv", "uniformMatrix3fv", "uniformMatrix4fv"];

/** @type {WeakSet<WebGLRenderingContext | WebGL2RenderingContext>} */
const patchedContexts = new WeakSet();

/**
 * @param {unknown} data
 * @returns {Float32Array}
 */
function toFloat32Array(data) {

	if(data instanceof Float32Array) {

		return data;

	}

	if(ArrayBuffer.isView(data)) {

		return new Float32Array(data.buffer, data.byteOffset, data.length);

	}

	if(Array.isArray(data) || (typeof data === "object" && data !== null && "length" in data)) {

		return new Float32Array(Array.from(/** @type {ArrayLike<number>} */ (data)));

	}

	return new Float32Array(0);

}

/**
 * Expo GL requires TypedArrays for uniform uploads. Three.js flatten() returns a plain
 * array when the first element is numeric; native JSI bindings must not be .bind()'d.
 *
 * @param {WebGLRenderingContext | WebGL2RenderingContext} ctx
 */
export function patchExpoGlUniformUpload(ctx) {

	if(patchedContexts.has(ctx)) {

		return;

	}

	patchedContexts.add(ctx);

	for(const name of UNIFORM_FV) {

		const original = ctx[name];

		if(typeof original !== "function") {

			continue;

		}

		ctx[name] = (location, data) => original.call(ctx, location, toFloat32Array(data));

	}

	for(const name of UNIFORM_MATRIX) {

		const original = ctx[name];

		if(typeof original !== "function") {

			continue;

		}

		ctx[name] = (location, transpose, data) => original.call(ctx, location, transpose, toFloat32Array(data));

	}

}
