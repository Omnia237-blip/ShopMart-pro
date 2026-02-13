import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function ProductDetailsSkeleton() {
  return (
    <div className="grid md:grid-cols-2 items-center space-y-4 w-3/4 mx-auto">
      {/* Image Placeholder */}
      <Skeleton height={384} borderRadius={8} />

      {/* Content Placeholder */}
      <div className="space-y-4">
        {/* Brand */}
        <Skeleton height={16} width={100} />
        {/* Title */}
        <Skeleton height={24} width={'70%'} />
        {/* Description */}
        <Skeleton count={3} />
        {/* Category */}
        <Skeleton height={16} width={120} />
        {/* Ratings */}
        <div className="flex space-x-1">
          <Skeleton circle={true} height={20} width={20} />
          <Skeleton circle={true} height={20} width={20} />
          <Skeleton circle={true} height={20} width={20} />
          <Skeleton circle={true} height={20} width={20} />
          <Skeleton circle={true} height={20} width={20} />
        </div>
        {/* Price */}
        <Skeleton height={24} width={80} />
        {/* Button */}
        <Skeleton height={40} width={120} borderRadius={8} />
      </div>
    </div>
  )
}
