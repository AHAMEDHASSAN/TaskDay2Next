"use client";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

function Page() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  async function fetchProduct() {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) {
        throw new Error("Failed to fetch product");
      }
      const data = await res.json();
      setProduct(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  if (!product)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading product...
      </div>
    );

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-2xl bg-white rounded-2xl shadow-lg p-8 transition-all hover:shadow-2xl">
        <div className="flex flex-col items-center">
          <Image
            src={product.image}
            alt={product.title}
            className="w-60 h-60 object-contain mb-6 transition-transform duration-300 hover:scale-105"
            width={240}
            height={240}
          />

          <h2 className="text-2xl font-bold text-gray-900 text-center mb-3">
            {product.title}
          </h2>

          <p className="text-gray-600 text-center leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center justify-between w-full">
            <span className="text-2xl font-bold text-indigo-600">
              ${product.price}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Page;
