import { searchNews } from "@/services/NewsServices";
import { PageWrapper, MainHeaderText } from "@/styles/GlobalStyles";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  if (!q.trim()) {
    return (
      <PageWrapper>
        <MainHeaderText>Search News</MainHeaderText>
        <p style={{ opacity: 0.6 }}>Enter a search term...</p>
      </PageWrapper>
    );
  }

  const initialData = await searchNews(q, 1);

  const SearchSection = (await import("./sections/MainSearchComp")).default;

  return (
    <PageWrapper>
      <MainHeaderText>Search: {q}</MainHeaderText>

      <SearchSection
        initialData={initialData.articles}
        query={q}
      />
    </PageWrapper>
  );
}
