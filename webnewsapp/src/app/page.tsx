import { getTopHeadlines } from "@/services/NewsServices";
import { MainHeaderText, PageWrapper } from "@/styles/GlobalStyles";
import { use } from "react";
import MainHomeComponent from "./sections/MainHomeComponent";

function Home() {
  const initialData = use(getTopHeadlines(1));
  console.log(initialData);
  return (
    <PageWrapper>
      <MainHeaderText> Top Headlines</MainHeaderText>
      <MainHomeComponent initialData={initialData.articles} />
    </PageWrapper>
  );
}

export default Home;
