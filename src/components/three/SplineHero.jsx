import { Suspense, lazy } from 'react'

const Spline = lazy(() => import('@splinetool/react-spline'))

function SplineHero({ sceneUrl }) {
  return (
    <div className="absolute inset-0 -z-10">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-violet border-t-transparent animate-spin" />
          </div>
        }
      >
        <Spline scene={sceneUrl} />
      </Suspense>
    </div>
  )
}

export default SplineHero