// import type { Product } from "~/types/product";

// import product1 from "~/assets/images/products/product-1.jpg";
// import product2 from "~/assets/images/products/product-2.jpg";
// import product3 from "~/assets/images/products/product-3.jpg";
// import product4 from "~/assets/images/products/product-4.jpg";

// export const useProducts = (): Product[] => [
//   {
//     code: "PRD-001",
//     image: product1,
//     title: "products.0.title",
//     description: "products.0.description",
//     views_count: 654,
//     attributes: [
//       { key: "products.0.attributes.0.key", value: "products.0.attributes.0.value" },
//       { key: "products.0.attributes.1.key", value: "products.0.attributes.1.value" },
//       { key: "products.0.attributes.2.key", value: "products.0.attributes.2.value" },
//       { key: "products.0.attributes.3.key", value: "products.0.attributes.3.value" },
//       { key: "products.0.attributes.4.key", value: "products.0.attributes.4.value" },
//       { key: "products.0.attributes.5.key", value: "products.0.attributes.5.value" },
//       { key: "products.0.attributes.6.key", value: "products.0.attributes.6.value" },
//       { key: "products.0.attributes.7.key", value: "products.0.attributes.7.value" }
//     ]
//   },
//   {
//     code: "PRD-002",
//     image: product2,
//     title: "products.1.title",
//     description: "products.1.description",
//     views_count: 1589,
//     attributes: [
//       { key: "products.1.attributes.0.key", value: "products.1.attributes.0.value" },
//       { key: "products.1.attributes.1.key", value: "products.1.attributes.1.value" },
//       { key: "products.1.attributes.2.key", value: "products.1.attributes.2.value" }
//     ]
//   },
//   {
//     code: "PRD-003",
//     image: product3,
//     title: "products.2.title",
//     description: "products.2.description",
//     views_count: 876,
//     attributes: [
//       { key: "products.2.attributes.0.key", value: "products.2.attributes.0.value" },
//       { key: "products.2.attributes.1.key", value: "products.2.attributes.1.value" },
//       { key: "products.2.attributes.2.key", value: "products.2.attributes.2.value" }
//     ]
//   },
//   {
//     code: "PRD-004",
//     image: product4,
//     title: "products.3.title",
//     description: "products.3.description",
//     views_count: 1245,
//     attributes: [
//       { key: "products.3.attributes.0.key", value: "products.3.attributes.0.value" },
//       { key: "products.3.attributes.1.key", value: "products.3.attributes.1.value" },
//       { key: "products.3.attributes.2.key", value: "products.3.attributes.2.value" }
//     ]
//   }
// ];

import type { Product } from '~/types/product'

interface ApiProductAttribute {
  key: string
  value: string
}

interface ApiProductMedia {
  isMain: boolean
  sortOrder: number
  media: {
    path: string
  }
}

interface ApiProduct {
  code: string
  title: string
  description?: string
  viewsCount: number
  attributes: ApiProductAttribute[]
  media: ApiProductMedia[]
}

export const useProducts = async (): Promise<Product[]> => {
  const { data, error, status } = await useFetch<ApiProduct[]>('/products', {
    baseURL: 'http://localhost:3000', // آدرس بک‌اند خودت را قرار بده
  })

  if (error.value) {
    console.error('Error fetching products:', error.value)
    return []
  }

  const mappedProducts: Product[] = (data.value || []).map((item) => {
    const mainImage = item.media.find((m) => m.isMain)?.media.path || ''

    return {
      code: item.code,
      image: mainImage,
      title: item.title,
      description: item.description || '',
      views_count: item.viewsCount,
      attributes: item.attributes,
    }
  })

  return mappedProducts
}