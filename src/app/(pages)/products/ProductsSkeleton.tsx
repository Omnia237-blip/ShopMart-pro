import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i} className="p-1 pb-4">
          <CardHeader>
            {/* image */}
            <Skeleton height={250} />

            {/* brand */}
            <Skeleton height={12} width={80} />

            {/* title */}
            <Skeleton height={18} width="70%" />

            {/* category */}
            <Skeleton height={12} width={100} />
          </CardHeader>

          <CardContent>
            {/* stars */}
            <div className="flex gap-1 mb-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} circle width={16} height={16} />
              ))}
              <Skeleton width={30} height={14} />
            </div>

            {/* price */}
            <Skeleton height={20} width={80} />

            {/* button */}
            <Skeleton height={40} className="mt-3" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
