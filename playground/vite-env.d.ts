/// <reference types="vite/client" />

declare module 'virtual:playground-content' {
  const content: import('./content-plugin.js').PlaygroundContent;
  export default content;
}
