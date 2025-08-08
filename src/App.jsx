import Card from "./Card";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card
        badge="bestseller"
        image="https://picsum.photos/300/200"
        title="Aurora Comfort Recliner"
        description="Luxurious, ergonomic recliner with premium leather, 7-point massage system, and adjustable headrest for ultimate relaxation."
        features={["Premium Italian Leather", "Heated Seat", "360° Swivel Base"]}
        variants={["Espresso Brown", "Midnight Blue", "Ivory White"]}
        oldPrice="$1,299"
        newPrice="$899"
        reviews={1024}
        inStock={5}
      />
    </div>
  );
}

export default App;
