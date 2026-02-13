import { Suspense } from "react"
import Products from "./Products"
import ProductsSkeleton from "./ProductsSkeleton"

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <Products />
    </Suspense>
  )
}
