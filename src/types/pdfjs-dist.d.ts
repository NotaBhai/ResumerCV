declare module 'pdfjs-dist/legacy/build/pdf.mjs' {
  export const version: string;
  export const GlobalWorkerOptions: { workerSrc: string };
  export function getDocument(src: any): { promise: Promise<any> };
  const _default: any;
  export default _default;
}

declare module 'pdfjs-dist' {
  export const version: string;
  export const GlobalWorkerOptions: { workerSrc: string };
  export function getDocument(src: any): { promise: Promise<any> };
}