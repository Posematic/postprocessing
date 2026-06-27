varying float vViewZ;
varying vec4 vProjTexCoord;

void main() {

	vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * mvPosition;

	vViewZ = mvPosition.z;
	vProjTexCoord = gl_Position;

}
