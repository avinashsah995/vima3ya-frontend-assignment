import React, { Suspense } from 'react';

const ThreeViewer = React.lazy(() => import('./components/ThreeViewer'));

function App() {
  return (
    <div className="w-screen h-screen bg-gray-900 text-white flex flex-col items-center justify-center overflow-hidden">
      <h1 className="text-2xl font-bold absolute top-8 left-8 z-20 pointer-events-none drop-shadow-md">
        3D Model Viewer
      </h1>

      <div className="w-full h-full relative">
        <Suspense fallback={
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-white text-lg font-medium">Loading 3D Engine...</p>
          </div>
        }>
          <ThreeViewer />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
