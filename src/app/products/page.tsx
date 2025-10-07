import ProductList from "@/components/ProductList";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;

  return (
    <main className="">
      <ProductList category={category} params="products" />
    </main>
  );
};

export default ProductsPage;
