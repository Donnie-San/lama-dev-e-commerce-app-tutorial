import Image from "next/image";
import ProductList from "@/components/ProductList";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;

  return (
    <main className="">
      <div className="relative aspect-[3/1]">
        <Image src="/featured.png" alt="Featured Product" fill />
      </div>

      <ProductList category={category} params="home" />
    </main>
  );
};

export default Homepage;
