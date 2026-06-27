precision highp float;

attribute vec3 position;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

varying float vViewZ;
varying vec4 vProjTexCoord;

void main() {

	vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * mvPosition;

	vViewZ = mvPosition.z;
	vProjTexCoord = gl_Position;

}
