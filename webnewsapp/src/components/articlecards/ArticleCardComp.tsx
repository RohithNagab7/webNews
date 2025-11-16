import {
  ColumnFlexRowDiv,
  FlexRowDiv,
  GlobalStyledButton,
} from "@/styles/GlobalStyles";
import {
  ArticleCard,
  Desctext,
  DescWrapper,
  ImageWrapper,
  LightText,
  SubText,
  TitleText,
} from "./ArticleCardStyles";
import { ArticleProps } from "@/utils/GlobalUtils";
import Image from "next/image";
import { useArticle } from "@/context/articledata/ArticleDataContext";
import { useRouter } from "next/navigation";

const ArticleCardComp = ({ item }: { item: ArticleProps }) => {
  console.log(item);
   const router = useRouter();
  const { setArticle } = useArticle();

    const openArticle = () => {
    setArticle(item);
    const encodedId = encodeURIComponent(item.url); // unique id
    router.push(`/article/${encodedId}`);
  };
  return (
    <ArticleCard>
      <FlexRowDiv $gap="18px" $justifycontent="space-between" $mobileflexdirection="column">
        <ImageWrapper>
          <Image
            src={item.urlToImage || "/news-icon.png"}
            alt={item.title}
            fill
            style={{ objectFit: "cover" }}
            loading="lazy"
          />
        </ImageWrapper>
        <ColumnFlexRowDiv $width="85%" $gap="4px" $justifycontent="center">
          <TitleText>{item?.title}</TitleText>

          <SubText>Author: {item?.author}</SubText>
          <LightText>Published At: {item?.publishedAt}</LightText>
        </ColumnFlexRowDiv>
      </FlexRowDiv>

      <ColumnFlexRowDiv $gap="8px">
        <DescWrapper>
          <Desctext>
            {item.description || "This Article does not have any description"}
          </Desctext>
        </DescWrapper>

        <FlexRowDiv $justifycontent="flex-end">
          <GlobalStyledButton $width="20%" onClick={() => openArticle()}>Details</GlobalStyledButton>
        </FlexRowDiv>
      </ColumnFlexRowDiv>
    </ArticleCard>
  );
};

export default ArticleCardComp;
