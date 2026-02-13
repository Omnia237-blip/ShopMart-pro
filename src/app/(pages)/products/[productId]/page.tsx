import { Suspense } from "react"
import ProductDetailsSkeleton from "./ProductDetailseSkeleton"
import ProductDetails from "./ProductDetails"
// import { Params } from 'next/dist/server/request/params';
type PageProps = {
  params: {
    productId: string
  }
}




export default function ProductsPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  )
}









