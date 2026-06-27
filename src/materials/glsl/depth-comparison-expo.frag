precision highp float;

uniform sampler2D depthBuffer;
uniform float cameraNear;
uniform float cameraFar;

varying float vViewZ;
varying vec4 vProjTexCoord;

float perspectiveDepthToViewZ(const in float depth, const in float near, const in float far) {

	return (near * far) / ((far - near) * depth - far);

}

float orthographicDepthToViewZ(const in float depth, const in float near, const in float far) {

	return depth * (near - far) - near;

}

float unpackRGBAToDepth(const in vec4 v) {

	const vec4 bit_shift = vec4(
		1.0 / (256.0 * 256.0 * 256.0),
		1.0 / (256.0 * 256.0),
		1.0 / 256.0,
		1.0
	);

	return dot(v, bit_shift);

}

void main() {

	vec2 projTexCoord = (vProjTexCoord.xy / vProjTexCoord.w) * 0.5 + 0.5;

	#if DEPTH_PACKING == 3201

		float depth = unpackRGBAToDepth(texture2D(depthBuffer, projTexCoord));

	#else

		float depth = texture2D(depthBuffer, projTexCoord).r;

	#endif

	#ifdef PERSPECTIVE_CAMERA

		float viewZ = perspectiveDepthToViewZ(depth, cameraNear, cameraFar);

	#else

		float viewZ = orthographicDepthToViewZ(depth, cameraNear, cameraFar);

	#endif

	float depthTest = (-vViewZ > -viewZ) ? 1.0 : 0.0;

	gl_FragColor = vec4(0.0, depthTest, 0.0, 1.0);

}
