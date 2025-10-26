declare module 'ogl' {
  export interface RendererOptions {
    dpr?: number;
    alpha?: boolean;
    antialias?: boolean;
    premultipliedAlpha?: boolean;
    preserveDrawingBuffer?: boolean;
    powerPreference?: 'default' | 'high-performance' | 'low-power';
    depth?: boolean;
    stencil?: boolean;
  }

  export class Renderer {
    constructor(options?: RendererOptions);
    gl: WebGLRenderingContext & { canvas: HTMLCanvasElement };
    dpr: number;
    setSize(width: number, height: number): void;
    render(options: { scene: Mesh }): void;
  }

  export interface UniformValue {
    value: number | number[] | Float32Array;
  }

  export interface Uniforms {
    [key: string]: UniformValue;
  }

  export interface ProgramOptions {
    vertex: string;
    fragment: string;
    uniforms?: Uniforms;
    transparent?: boolean;
    cullFace?: number | null;
    depthTest?: boolean;
    depthWrite?: boolean;
  }

  export class Program {
    constructor(gl: WebGLRenderingContext, options: ProgramOptions);
  }

  export class Triangle {
    constructor(gl: WebGLRenderingContext);
  }

  export interface MeshOptions {
    geometry: Triangle;
    program: Program;
    mode?: number;
    frustumCulled?: boolean;
    renderOrder?: number;
  }

  export class Mesh {
    constructor(gl: WebGLRenderingContext, options: MeshOptions);
    geometry: Triangle;
    program: Program;
  }
}