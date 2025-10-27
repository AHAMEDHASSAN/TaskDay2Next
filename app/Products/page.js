import Image from "next/image";
import Link from "next/link";

export default async function ProductsPage() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });
  const products = await res.json();

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-indigo-600 mb-10">
        Our Products
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-5 flex flex-col justify-between"
          >
            <div className="flex justify-center mb-4">
              <Image
                src={product.image}
                alt={product.title}
                className="w-40 h-40 object-contain transition-transform duration-300 hover:scale-105"
                width={160}
                height={160}
              />
            </div>

            <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
              {product.description}
            </p>

            <div className="flex items-center justify-between mt-auto">
              <span className="text-xl font-bold text-indigo-500">
                ${product.price}
              </span>
              <Link href={`Products/[id]`} as={`Products/${product.id}`}>
                <button className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors">
                  View
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
