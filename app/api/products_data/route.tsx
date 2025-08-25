import { NextResponse } from "next/server";

type Product = {
  readonly id: string;
  readonly name: string;
  readonly brand: string;
  readonly category: string;
  readonly type: string;
  readonly price: number;
  readonly currency: string;
  readonly description: string;
  readonly ingredients: string[];
  readonly volume_ml: number;
  readonly rating: number;
  readonly reviews_count: number;
  readonly availability: "In Stock" | "Out of Stock";
  readonly image_url: string;
  readonly related_img: string[];
};


let products_data : Product [] = [
  {
    "id": "BP001",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item1.webp",
    "related_img": [
      "/item1.webp",
      "/item1.webp",
      "/item1.webp",
      "/item1.webp"
    ]
  },
  {
    "id": "BP002",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item2.webp",
    "related_img":[
      "/item3.webp",
      "/item3.webp",
      "/item3.webp",
      "/item3.webp"
    ]
  },
  {
    "id": "BP003",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item3.webp",
    "related_img":[
      "/item3.webp",
      "/item3.webp",
      "/item3.webp",
      "/item3.webp"
    ]
  },
  {
    "id": "BP004",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item4.webp",
    "related_img":[
      "/item3.webp",
      "/item3.webp",
      "/item3.webp",
      "/item3.webp"
    ]
  },
  {
    "id": "BP005",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item5.webp",
    "related_img":[
      "/item3.webp",
      "/item3.webp",
      "/item3.webp",
      "/item3.webp"
    ]
  },
  {
    "id": "BP006",
    "name": "Hydrating Facial Cleanser",
    "brand": "GlowSkin",
    "category": "Skincare",
    "type": "Cleanser",
    "price": 25.99,
    "currency": "USD",
    "description": "A gentle, hydrating cleanser that effectively removes impurities without stripping the skin's natural moisture barrier.",
    "ingredients": [
      "Aqua",
      "Glycerin",
      "Hyaluronic Acid",
      "Aloe Barbadensis Leaf Juice"
    ],
    "volume_ml": 150,
    "rating": 4.7,
    "reviews_count": 1250,
    "availability": "In Stock",
    "image_url": "/item6.webp",
    "related_img":[
      "/item3.webp",
      "/item3.webp",
      "/item3.webp",
      "/item3.webp"
    ]
  }
]

export async function  GET() {
    return NextResponse.json(products_data, {status : 200});
}