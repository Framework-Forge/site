import { useEffect, useRef } from 'react';

const SHAPE = [
  [0.06169,-1.00108],[-0.02692,-1.00108],[-0.11315,-0.99676],[-0.19688,-0.98789],
  [-0.27719,-0.97282],[-0.35497,-0.95317],[-0.43024,-0.92894],[-0.50298,-0.90013],
  [-0.5732,-0.86675],[-0.64006,-0.82727],[-0.7044,-0.78321],[-0.76503,-0.73546],
  [-0.81754,-0.68519],[-0.86194,-0.63239],[-0.901,-0.57793],[-0.9345,-0.52174],
  [-0.96126,-0.46345],[-0.98135,-0.40307],[-0.99465,-0.34059],[-1.00143,-0.27608],
  [-0.99857,-0.21034],[-0.98996,-0.1464],[-0.96987,-0.08603],[-0.94247,-0.02794],
  [-0.90618,0.02739],[-0.85976,0.07956],[-0.78843,0.10787],[-0.7212,0.07516],
  [-0.70875,0.01241],[-0.68006,-0.04528],[-0.62572,-0.09372],[-0.5555,-0.1271],
  [-0.47412,-0.14024],[-0.39026,-0.13161],[-0.31625,-0.1051],[-0.25597,-0.05978],
  [-0.22095,-0.00406],[-0.20947,0.05899],[-0.21808,0.12294],[-0.24113,0.18238],
  [-0.27547,0.23832],[-0.31564,0.29243],[-0.35007,0.34834],[-0.37877,0.40602],
  [-0.39598,0.46729],[-0.40172,0.53213],[-0.39598,0.59697],[-0.3759,0.65734],
  [-0.34535,0.71445],[-0.30703,0.76914],[-0.25858,0.82068],[-0.20607,0.87095],
  [-0.14747,0.91933],[-0.08397,0.96491],[-0.01528,1.00108],[0.06152,0.97963],
  [0.08608,0.92066],[0.10904,0.86118],[0.13486,0.8026],[0.16643,0.7458],
  [0.20235,0.69036],[0.24268,0.6363],[0.28694,0.58346],[0.33554,0.53196],
  [0.38805,0.48169],[0.44665,0.43332],[0.51015,0.38773],[0.57533,0.3452],
  [0.64051,0.30266],[0.70401,0.25707],[0.76327,0.20891],[0.81715,0.15906],
  [0.86357,0.10689],[0.90391,0.05283],[0.93831,-0.00309],[0.9643,-0.06162],
  [0.98435,-0.122],[0.99857,-0.1842],[1.00143,-0.24993],[0.99857,-0.31566],
  [0.98709,-0.37872],[0.96987,-0.43998],[0.94489,-0.49883],[0.9147,-0.55605],
  [0.87841,-0.61138],[0.83501,-0.66448],[0.78556,-0.71571],[0.72899,-0.76472],
  [0.666,-0.81122],[0.59997,-0.85221],[0.53093,-0.88775],[0.45903,-0.91808],
  [0.3846,-0.94383],[0.30766,-0.96501],[0.22822,-0.98166],[0.1462,-0.99363],
];

function buildRoundedFlame() {
  const count = SHAPE.length;
  const rings = 34;
  const depth = 0.72;
  const cx = SHAPE.reduce((sum, p) => sum + p[0], 0) / count;
  const cy = SHAPE.reduce((sum, p) => sum + p[1], 0) / count;

  const positions = [];
  const triangleIndices = [];
  const lineIndices = [];

  positions.push(cx * 1.08, cy * 1.38, -depth);
  const backPole = 0;

  for (let r = 1; r < rings; r += 1) {
    const theta = -Math.PI / 2 + (Math.PI * r) / rings;
    const scale = Math.pow(Math.max(0, Math.cos(theta)), 0.56);
    const z = Math.sin(theta) * depth;

    for (let i = 0; i < count; i += 1) {
      const [px, py] = SHAPE[i];
      positions.push(
        (cx + (px - cx) * scale) * 1.08,
        (cy + (py - cy) * scale) * 1.38,
        z,
      );
    }
  }

  const frontPole = positions.length / 3;
  positions.push(cx * 1.08, cy * 1.38, depth);

  const firstRing = 1;
  for (let i = 0; i < count; i += 1) {
    const next = (i + 1) % count;
    triangleIndices.push(backPole, firstRing + next, firstRing + i);
    lineIndices.push(backPole, firstRing + i);
  }

  const interiorRingCount = rings - 1;

  for (let r = 0; r < interiorRingCount; r += 1) {
    const ringStart = 1 + r * count;
    for (let i = 0; i < count; i += 1) {
      const next = (i + 1) % count;
      lineIndices.push(ringStart + i, ringStart + next);
    }
  }

  for (let r = 0; r < interiorRingCount - 1; r += 1) {
    const a = 1 + r * count;
    const b = a + count;
    for (let i = 0; i < count; i += 1) {
      const next = (i + 1) % count;
      triangleIndices.push(a + i, b + next, b + i);
      triangleIndices.push(a + i, a + next, b + next);

      // Keep only every fourth longitudinal segment so the mesh looks clean.
      if (i % 4 === 0) lineIndices.push(a + i, b + i);
    }
  }

  const lastRing = 1 + (interiorRingCount - 1) * count;
  for (let i = 0; i < count; i += 1) {
    const next = (i + 1) % count;
    triangleIndices.push(lastRing + i, lastRing + next, frontPole);
    lineIndices.push(lastRing + i, frontPole);
  }

  const normals = new Float32Array(positions.length);
  const p = positions;

  const addFaceNormal = (ia, ib, ic) => {
    const ax = p[ia * 3], ay = p[ia * 3 + 1], az = p[ia * 3 + 2];
    const bx = p[ib * 3], by = p[ib * 3 + 1], bz = p[ib * 3 + 2];
    const cxv = p[ic * 3], cyv = p[ic * 3 + 1], czv = p[ic * 3 + 2];

    const abx = bx - ax, aby = by - ay, abz = bz - az;
    const acx = cxv - ax, acy = cyv - ay, acz = czv - az;
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;

    for (const idx of [ia, ib, ic]) {
      normals[idx * 3] += nx;
      normals[idx * 3 + 1] += ny;
      normals[idx * 3 + 2] += nz;
    }
  };

  for (let i = 0; i < triangleIndices.length; i += 3) {
    addFaceNormal(triangleIndices[i], triangleIndices[i + 1], triangleIndices[i + 2]);
  }

  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= len;
    normals[i + 1] /= len;
    normals[i + 2] /= len;
  }

  return {
    positions: new Float32Array(positions),
    normals,
    triangleIndices: new Uint16Array(triangleIndices),
    lineIndices: new Uint16Array(lineIndices),
  };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(error || 'Shader compilation failed');
  }
  return shader;
}

const VERTEX_SHADER = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;

  uniform float uAspect;
  uniform vec3 uRotation;

  varying vec3 vNormal;
  varying vec3 vPosition;

  mat3 rotateX(float a) {
    float c = cos(a), s = sin(a);
    return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c);
  }

  mat3 rotateY(float a) {
    float c = cos(a), s = sin(a);
    return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c);
  }

  mat3 rotateZ(float a) {
    float c = cos(a), s = sin(a);
    return mat3(c,s,0.0, -s,c,0.0, 0.0,0.0,1.0);
  }

  void main() {
    mat3 rotation = rotateZ(uRotation.z) * rotateY(uRotation.y) * rotateX(uRotation.x);
    vec3 position = rotation * aPosition;
    vec3 normal = normalize(rotation * aNormal);

    vPosition = position;
    vNormal = normal;

    float cameraDistance = 4.65;
    float distanceToCamera = cameraDistance - position.z;
    float perspective = 2.05 / distanceToCamera;

    gl_Position = vec4(
      position.x * perspective / uAspect,
      position.y * perspective,
      (distanceToCamera - 2.0) / 4.0,
      1.0
    );
  }
`;

function createProgram(gl, fragmentSource) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const error = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(error || 'Program link failed');
  }
  return program;
}

export default function ForgeFlame3D({ paused = false }) {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
    });
    if (!gl) {
      canvas.classList.add('flame-fallback');
      return undefined;
    }

    let surfaceProgram;
    let gridProgram;

    try {
      surfaceProgram = createProgram(gl, `
        precision highp float;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDirection = normalize(vec3(0.0, 0.0, 4.65) - vPosition);
          float rim = pow(1.0 - abs(dot(normal, viewDirection)), 2.5);
          vec3 orange = mix(vec3(1.0, 0.19, 0.008), vec3(1.0, 0.54, 0.09), rim);
          gl_FragColor = vec4(orange, 0.085 + rim * 0.52);
        }
      `);

      gridProgram = createProgram(gl, `
        precision highp float;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDirection = normalize(vec3(0.0, 0.0, 4.65) - vPosition);
          float rim = pow(1.0 - abs(dot(normal, viewDirection)), 1.8);
          float light = smoothstep(-0.8, 1.0, vPosition.y - 0.5*vPosition.x);
          vec3 orange = vec3(1.0, 0.29 + 0.22 * light, 0.035);
          vec3 color = mix(orange, vec3(1.0,0.82,0.45), rim * 0.85);
          gl_FragColor = vec4(color, 0.97);
        }
      `);
    } catch (error) {
      canvas.classList.add('flame-fallback');
      console.error('[ForgeFlame3D]', error);
      return undefined;
    }

    const geometry = buildRoundedFlame();

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, geometry.positions, gl.STATIC_DRAW);

    const normalBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, geometry.normals, gl.STATIC_DRAW);

    const triangleBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangleBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.triangleIndices, gl.STATIC_DRAW);

    const lineBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lineBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.lineIndices, gl.STATIC_DRAW);

    const locations = (program) => ({
      aPosition: gl.getAttribLocation(program, 'aPosition'),
      aNormal: gl.getAttribLocation(program, 'aNormal'),
      uAspect: gl.getUniformLocation(program, 'uAspect'),
      uRotation: gl.getUniformLocation(program, 'uRotation'),
    });

    const surfaceLocations = locations(surfaceProgram);
    const gridLocations = locations(gridProgram);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      target.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.72;
      target.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * -0.42;
    };

    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    const bindCommon = (program, loc, aspect, rx, ry, rz) => {
      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(loc.aPosition);
      gl.vertexAttribPointer(loc.aPosition, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
      gl.enableVertexAttribArray(loc.aNormal);
      gl.vertexAttribPointer(loc.aNormal, 3, gl.FLOAT, false, 0, 0);

      gl.uniform1f(loc.uAspect, aspect);
      gl.uniform3f(loc.uRotation, rx, ry, rz);
    };

    resize();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    let frame = 0;
    const start = performance.now();

    const draw = (now) => {
      resize();

      const t = paused || reduced.matches ? 0 : (now - start) / 1000;
      pointer.current.x += (target.current.x - pointer.current.x) * 0.045;
      pointer.current.y += (target.current.y - pointer.current.y) * 0.045;

      const rect = canvas.getBoundingClientRect();
      const aspect = Math.max(0.001, rect.width / rect.height);

      const rx = -0.08 + pointer.current.y + Math.sin(t * 0.42) * 0.035;
      const ry = 0.12 + pointer.current.x + Math.sin(t * 0.34) * 0.22;
      const rz = Math.sin(t * 0.27) * 0.018;

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // Very faint transparent body, only to preserve the rounded volume.
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      bindCommon(surfaceProgram, surfaceLocations, aspect, rx, ry, rz);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangleBuffer);
      gl.drawElements(gl.TRIANGLES, geometry.triangleIndices.length, gl.UNSIGNED_SHORT, 0);

      // Orange grid wrapped around the full 3D flame.
      gl.disable(gl.CULL_FACE);
      gl.depthFunc(gl.LEQUAL);
      bindCommon(gridProgram, gridLocations, aspect, rx, ry, rz);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lineBuffer);
      gl.drawElements(gl.LINES, geometry.lineIndices.length, gl.UNSIGNED_SHORT, 0);

      if (!paused && !reduced.matches && visible) frame = requestAnimationFrame(draw);
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    reduced.addEventListener('change', refresh);
    window.addEventListener('resize', refresh);
    refresh();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', refresh);
      window.removeEventListener('resize', refresh);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      gl.deleteBuffer(positionBuffer);
      gl.deleteBuffer(normalBuffer);
      gl.deleteBuffer(triangleBuffer);
      gl.deleteBuffer(lineBuffer);
      gl.deleteProgram(surfaceProgram);
      gl.deleteProgram(gridProgram);
    };
  }, [paused]);

  return (
    <div className="forge-flame-stage forge-flame-stage--volume forge-flame-stage--wire" aria-label="Interactive 3D Forge flame grid">
      <div className="forge-flame-grid" />
      <div className="forge-flame-halo" />
      <canvas ref={canvasRef} className="forge-flame-canvas" />
    </div>
  );
}
