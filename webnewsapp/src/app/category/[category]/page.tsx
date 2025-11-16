import { getCategoryHeadlines } from "@/services/NewsServices";
import { MainHeaderText, PageWrapper } from "@/styles/GlobalStyles";

export default async function CategoryPage(props: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await props.params;

  const initialData = await getCategoryHeadlines(category, 1);

  const MainCategoryComp = (await import("../sections/MainCategoryComp"))
    .default;

  return (
    <PageWrapper>
      <MainHeaderText>{category.toUpperCase()}</MainHeaderText>

      <MainCategoryComp
        initialData={initialData.articles}
        category={category}
      />
    </PageWrapper>
  );
}
