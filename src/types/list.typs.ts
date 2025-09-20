 export interface List {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  sold: number;
  images: string[];
  ratingsQuantity: number;
  ratingsAverage: number;
  category: Category;
  brand?: Brand;
  createdAt: string;
  updatedAt: string;
  __v: number;
  id: string;
}