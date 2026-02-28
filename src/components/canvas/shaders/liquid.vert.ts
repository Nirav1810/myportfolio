// Passthrough vertex shader for fullscreen quad
const liquidVertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

export default liquidVertexShader;
