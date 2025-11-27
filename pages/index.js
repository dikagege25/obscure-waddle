import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  const products = [
    { id: 1, name: 'Product 1', price: '$29.99', image: '🛍️' },
    { id: 2, name: 'Product 2', price: '$39.99', image: '👔' },
    { id: 3, name: 'Product 3', price: '$49.99', image: '👗' },
    { id: 4, name: 'Product 4', price: '$59.99', image: '👞' },
  ];

  return (
    <>
      <Head>
        <title>Store - Welcome</title>
        <meta name="description" content="Your favorite online store" />
      </Head>

      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">🏪 Store</h1>
          <div className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-20">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome to Our Store</h2>
          <p className="text-lg mb-8">Discover amazing products at great prices</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded font-bold hover:bg-gray-100">
            Shop Now
          </button>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-center">Featured Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                <div className="text-5xl mb-4 text-center">{product.image}</div>
                <h4 className="font-bold text-lg">{product.name}</h4>
                <p className="text-blue-600 font-bold text-xl mb-4">{product.price}</p>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 Store. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
      `}</style>
    </>
  );
}