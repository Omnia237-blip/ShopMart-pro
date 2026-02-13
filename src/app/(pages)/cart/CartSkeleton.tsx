import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function CartSkeleton() {
  return (
    <div className='container mx-auto py-6 px-4 space-y-4'>
      <h1 className='text-3xl font-bold tracking-tight'><Skeleton width={200} /></h1>
      <p className='text-muted-foreground mt-1'><Skeleton width={150} /></p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-start mt-6">
        <div className="lg:col-span-2 space-y-4">
          {[1,2,3].map((_, i) => (
            <div key={i} className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card">
              <Skeleton width={96} height={96} />
              <div className="flex-1 space-y-2">
                <Skeleton width={`60%`} height={20} />
                <Skeleton width={`40%`} height={16} />
                <div className="flex gap-2">
                  <Skeleton width={32} height={32} />
                  <Skeleton width={32} height={32} />
                  <Skeleton width={32} height={32} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1 sticky top-18 space-y-4">
          <Skeleton height={24} width={`50%`} />
          <Skeleton height={150} />
          <Skeleton height={40} width={`100%`} />
        </div>
      </div>
    </div>
  )
}

