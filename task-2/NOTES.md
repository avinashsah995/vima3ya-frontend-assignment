# Notes on 3D Model Optimization

## 1. File Size: Original vs Compressed GLB
- **Original (`model.glb`)**: ~437 KB
- **Compressed (`model-compressed.glb`)**: ~306 KB
- **Reduction**: Compressed using Draco (`npx gltf-pipeline --draco.compressMeshes`), the geometry size was significantly reduced. In real-world complex meshes with millions of vertices, this compression ratio is often much higher (e.g., 5MB down to 800KB), directly saving bandwidth and speeding up the critical download path.

## 2. Benefits of Lazy Loading Three.js
- **What it prevents**: It prevents the massive Three.js library (~600KB+ minified/gzipped) from blocking the main thread during the initial page load. 
- **Why it matters**: If Three.js is imported synchronously at the top of the file, the browser must download, parse, and compile the entire engine before it can render *any* of the page UI. By using dynamic imports (`const THREE = await import('three');`) combined with React's `<Suspense>`, the browser instantly renders the HTML shell and loading spinners (First Contentful Paint is drastically improved), fetching the 3D engine only when the component actually mounts.

## 3. The Importance of `dispose()`
- **What breaks if skipped**: Memory Leaks. In WebGL/Three.js, objects like `BufferGeometry`, `Material`, and `Texture` are allocated directly on the GPU memory (VRAM). 
- If a component unmounts (e.g., in a Single Page App navigation) and you don't call `.dispose()`, the JavaScript Garbage Collector (GC) might clear the JS reference, but the **GPU memory remains occupied**. 
- In a long-running session where users navigate in and out of the 3D viewer multiple times, this would eventually cause the browser tab to crash with a "WebGL context lost" or "Out of memory" error. Calling `.dispose()` on geometries, materials, and the renderer explicitly frees up this GPU memory immediately.
