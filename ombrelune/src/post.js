// Post-traitement : bloom HDR, tonemapping, étalonnage « dark fantasy » (netteté, saturation, vignette, grain)
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const GradeShader = {
  name: 'GradeShader',
  uniforms: {
    tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
    uSharp: { value: 1.0 }, uSat: { value: 1.28 }, uContrast: { value: 1.0 }, uVig: { value: 0.72 }, uGamma: { value: 1.0 },
    uFlash: { value: 0 }, uHurt: { value: 0 }, uFade: { value: 0 }, uGrain: { value: 0.03 }, uCA: { value: 1 },
    uTint: { value: new THREE.Vector3(0, 0, 0) },
    // « look photo » : clarté locale + étalonnage par zone (CDL : pente, décalage, puissance, saturation)
    uClarity: { value: 1.0 }, uClarR: { value: 2.5 },
    uSlope: { value: new THREE.Vector3(1, 1, 1) }, uOffset: { value: new THREE.Vector3(0, 0, 0) }, uPower: { value: new THREE.Vector3(1, 1, 1) }, uRSat: { value: 1 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uSharp, uSat, uContrast, uVig, uFlash, uHurt, uFade, uGrain, uCA, uGamma;
    uniform vec3 uTint;
    uniform float uClarity, uClarR, uRSat; uniform vec3 uSlope, uOffset, uPower;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 px = 1.0 / uRes; vec2 d = vUv - 0.5; float r2 = dot(d, d); vec2 off = d * r2 * 0.012 * uCA;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      vec3 n = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
             + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
      c += (c - n * 0.25) * uSharp;
      // clarté : contraste local à un rayon fixe en proportion de l'écran (430 px de référence)
      if (uClarity > 0.0) {
        vec2 o = vec2(uClarR / 430.0, uClarR / 430.0 * uRes.x / uRes.y);
        vec3 b = texture2D(tDiffuse, vUv + vec2(o.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(o.x, 0.0)).rgb
               + texture2D(tDiffuse, vUv + vec2(0.0, o.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, o.y)).rgb
               + texture2D(tDiffuse, vUv + o * 0.7).rgb + texture2D(tDiffuse, vUv - o * 0.7).rgb
               + texture2D(tDiffuse, vUv + vec2(o.x, -o.y) * 0.7).rgb + texture2D(tDiffuse, vUv + vec2(-o.x, o.y) * 0.7).rgb;
        float dl = dot(c - b * 0.125, vec3(0.299, 0.587, 0.114));
        c += clamp(dl, -0.25, 0.25) * uClarity;
      }
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, uSat);
      c = pow(max(c, 0.0), vec3(uGamma)); // tons moyens plus sombres, les lumières restent vives
      c = (c - 0.5) * uContrast + 0.5;
      c += vec3(0.003, 0.0, 0.01) * (1.0 - smoothstep(0.0, 0.25, l));
      c += uTint;
      float v = smoothstep(0.95, 0.25, length(d * vec2(1.0, 0.9)) * 1.25);
      c *= mix(1.0, v, uVig);
      // étalonnage de la zone (ajusté numériquement sur chaque photo de référence)
      c = pow(max(clamp(c, 0.0, 1.0) * uSlope + uOffset, 0.0), uPower);
      c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, uRSat);
      c = mix(c, vec3(0.6, 0.02, 0.02), uHurt * smoothstep(0.2, 0.75, length(d)));
      c += uFlash;
      c += (h(vUv * uRes + fract(uTime) * 100.0) - 0.5) * uGrain;
      c *= 1.0 - uFade;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

// garde-fou : aucune valeur infinie ou invalide ne doit atteindre le bloom (sinon écran noir)
const SanitizeShader = {
  name: 'SanitizeShader',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b) c = vec4(0.0, 0.0, 0.0, 1.0);
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), 1.0); }`,
};

export function createPost(renderer, scene, camera, samples = 0) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    samples,
  });
  const composer = new EffectComposer(renderer, rt);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  composer.addPass(new ShaderPass(SanitizeShader));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 1.0, 0.62, 0.8);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  const U = grade.uniforms;
  U.uRes.value.set(size.x, size.y);
  return {
    composer, bloom, grade: U, renderPass,
    setSize(w, h, pr) {
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
      U.uRes.value.set(w * pr, h * pr);
    },
    render(dt) {
      U.uTime.value += dt;
      composer.render(dt);
    },
  };
}
