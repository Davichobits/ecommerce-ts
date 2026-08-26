import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: "1",
    brand: "Sneakers Company",
    name: "Fall Limited Edition Sneakers",
    description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque laudantium iste velit maiores! Eveniet dignissimos reiciendis ullam deserunt illo laborum assumenda a praesentium ipsum voluptate dicta, ea eum, veritatis totam.",
    price: 250,
    discount: 0.5,
    images: [
      "src/assets/images/image-product-1.jpg",
      "src/assets/images/image-product-2.jpg",
      "src/assets/images/image-product-3.jpg",
      "src/assets/images/image-product-4.jpg",
    ],
    thumbnails: [
      "src/assets/images/image-product-1-thumbnail.jpg",
      "src/assets/images/image-product-2-thumbnail.jpg",
      "src/assets/images/image-product-3-thumbnail.jpg",
      "src/assets/images/image-product-4-thumbnail.jpg",
    ]
  }
]