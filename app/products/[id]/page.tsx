import { products } from "@/data/products";
import { notFound } from "next/navigation";
import ProductDetailClient from "./ProductDetailClient";
import ProductGallery from "./ProductGallery";

export function generateStaticParams() {
  return [
    { id: "kahwa" },
    { id: "honey" },
    { id: "honey-white" },
  ];
}

export default function ProductPage({ params }: { params: { id: string } }) {
  // Map simple slugs to our complex ids if needed
  const idMap: Record<string, string> = {
    kahwa: "kahwa-traditional",
    honey: "honey-himalayan",
    "honey-white": "honey-white"
  };

  const actualId = idMap[params.id] || params.id;
  const product = products.find(p => p.id === actualId);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32 pb-24 bg-surface">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          {product.images && product.images.length > 0 ? (
            <div className="w-full md:w-1/2 h-full flex flex-col justify-start">
               <ProductGallery images={product.images} name={product.name} />
            </div>
          ) : (
            <div className="w-full md:w-1/2 bg-white p-12 rounded-3xl flex items-center justify-center shadow-xl border-2 border-primary/5 aspect-square relative">
              <div className="absolute top-6 left-6 bg-secondary text-white font-bold text-xs uppercase tracking-widest py-2 px-4 rounded-full shadow-md z-10 rotate-12">
                Best Seller
              </div>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full max-w-md h-auto mix-blend-multiply drop-shadow-xl"
              />
            </div>
          )}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <div className="text-sm text-accent font-bold tracking-widest uppercase mb-4">{product.category}</div>
            <h1 className="font-display font-black text-4xl md:text-5xl text-primary mb-6">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-accent">
                <span className="w-4 h-4 fill-current">★</span>
                <span className="w-4 h-4 fill-current">★</span>
                <span className="w-4 h-4 fill-current">★</span>
                <span className="w-4 h-4 fill-current">★</span>
                <span className="w-4 h-4 fill-current">★</span>
              </div>
              <span className="text-charcoal-light font-bold text-sm">(1,245 Reviews)</span>
            </div>

            <p className="text-xl text-charcoal-light font-medium mb-8 leading-relaxed">
              {product.description}
            </p>
            
            <div className="flex items-baseline gap-4 mb-10">
              <div className="text-4xl font-display font-black text-primary">₹{product.price}</div>
              <div className="text-xl font-medium text-charcoal-light line-through">₹{Math.floor(product.price * 1.4)}</div>
              <div className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full uppercase">Save 40%</div>
            </div>
            
            <ProductDetailClient product={product} />

            <div className="mt-12 pt-8 border-t-2 border-primary/10">
              <ul className="space-y-4 grid grid-cols-2">
                <li className="flex items-center gap-2 text-charcoal-light font-bold text-sm">
                  <span className="text-xl">✅</span> 100% Authentic
                </li>
                <li className="flex items-center gap-2 text-charcoal-light font-bold text-sm">
                  <span className="text-xl">🔬</span> Lab Tested
                </li>
                <li className="flex items-center gap-2 text-charcoal-light font-bold text-sm">
                  <span className="text-xl">⚡</span> Fast Shipping
                </li>
                <li className="flex items-center gap-2 text-charcoal-light font-bold text-sm">
                  <span className="text-xl">🌿</span> Natural
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
