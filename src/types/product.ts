export interface Product {
  id: string,
  name: string,
  brand: string,
  description: string,
  images: string[],
  thumbnails: string[],
  price: number,
  discount?: number
}