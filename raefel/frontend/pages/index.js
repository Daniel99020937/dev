import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">Destaques</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ProductCard nome="Relógio Geneva" preco={59.9} />
          <ProductCard nome="Smart Band 6" preco={49.9} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
