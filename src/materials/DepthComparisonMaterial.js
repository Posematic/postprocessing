import {
	NoBlending,
	PerspectiveCamera,
	RawShaderMaterial,
	RGBADepthPacking,
	Uniform,
} from "three";

import expoFragmentShader from "./glsl/depth-comparison-expo.frag";
import expoVertexShader from "./glsl/depth-comparison-expo.vert";

/**
 * A depth comparison shader material (RawShaderMaterial for Expo GL / WebGL2 compat).
 */

export class DepthComparisonMaterial extends RawShaderMaterial {

	/**
	 * Constructs a new depth comparison material.
	 *
	 * @param {Texture} [depthTexture=null] - A depth texture.
	 * @param {PerspectiveCamera} [camera] - A camera.
	 */

	constructor(depthTexture = null, camera) {

		super({
			name: "DepthComparisonMaterial",
			defines: {
				DEPTH_PACKING: "0",
			},
			uniforms: {
				depthBuffer: new Uniform(null),
				cameraNear: new Uniform(0.3),
				cameraFar: new Uniform(1000),
			},
			blending: NoBlending,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: expoFragmentShader,
			vertexShader: expoVertexShader,
		});

		this.depthBuffer = depthTexture;
		this.depthPacking = RGBADepthPacking;
		this.copyCameraSettings(camera);

	}

	set depthBuffer(value) {

		this.uniforms.depthBuffer.value = value;

	}

	set depthPacking(value) {

		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;

	}

	setDepthBuffer(buffer, depthPacking = RGBADepthPacking) {

		this.depthBuffer = buffer;
		this.depthPacking = depthPacking;

	}

	adoptCameraSettings(camera) {

		this.copyCameraSettings(camera);

	}

	copyCameraSettings(camera) {

		if(camera) {

			this.uniforms.cameraNear.value = camera.near;
			this.uniforms.cameraFar.value = camera.far;

			if(camera instanceof PerspectiveCamera) {

				this.defines.PERSPECTIVE_CAMERA = "1";

			} else {

				delete this.defines.PERSPECTIVE_CAMERA;

			}

			this.needsUpdate = true;

		}

	}

}
