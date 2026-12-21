import { useEffect, useRef } from "react";

const vertexSource = `
  attribute vec2 a_position;
  uniform float u_time;
  uniform float u_scroll;
  uniform vec2 u_mouse;
  varying float v_strength;

  void main() {
    vec2 p = a_position;
    float band = floor((p.x + 1.0) * 5.0);
    float tick = floor(u_time * 1.5);
    float mechanical = mod(tick * 0.013 + band * 0.031, 0.09) - 0.045;
    p.y += mechanical * (0.3 + abs(p.x)) + p.x * p.x * 0.06;
    p.x *= 1.0 + u_scroll * 0.24;
    p.y += u_scroll * (0.18 + p.x * 0.14);

    vec2 delta = p - u_mouse;
    float distanceToMouse = length(delta);
    float force = max(0.0, 0.23 - distanceToMouse) * 0.34;
    p += normalize(delta + vec2(0.0001)) * force;

    gl_Position = vec4(p, 0.0, 1.0);
    gl_PointSize = 2.0 + force * 18.0;
    v_strength = 0.32 + force * 3.0;
  }
`;

const fragmentSource = `
  precision mediump float;
  varying float v_strength;
  void main() {
    gl_FragColor = vec4(0.518, 0.800, 0.086, v_strength);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WireField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertexShader || !fragmentShader || !program) return;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const vertices: number[] = [];
    const columns = 18;
    const rows = 11;
    const point = (column: number, row: number) => [
      -1.15 + (column / columns) * 2.3,
      -1.05 + (row / rows) * 2.1,
    ];

    for (let row = 0; row <= rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        vertices.push(...point(column, row), ...point(column + 1, row));
      }
    }
    for (let column = 0; column <= columns; column += 1) {
      for (let row = 0; row < rows; row += 1) {
        vertices.push(...point(column, row), ...point(column, row + 1));
      }
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "u_time");
    const scrollLocation = gl.getUniformLocation(program, "u_scroll");
    const mouseLocation = gl.getUniformLocation(program, "u_mouse");
    const mouse = { x: 3, y: 3 };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let frame = 0;
    let start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLocation, reducedMotion ? 0 : (now - start) / 1000);
      gl.uniform1f(scrollLocation, reducedMotion ? 0 : scroll);
      gl.uniform2f(mouseLocation, mouse.x, mouse.y);
      gl.drawArrays(gl.LINES, 0, vertices.length / 2);
      gl.drawArrays(gl.POINTS, 0, vertices.length / 2);
    };

    const loop = (now: number) => {
      if (visible && !document.hidden) draw(now);
      frame = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      mouse.x = 3;
      mouse.y = 3;
    };
    const onVisibility = () => {
      start = performance.now();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const onResize = () => {
      resize();
      if (reducedMotion) draw(performance.now());
    };

    resize();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      draw(performance.now());
    } else {
      frame = window.requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return <canvas ref={canvasRef} className="wire-field" aria-hidden="true" />;
}
