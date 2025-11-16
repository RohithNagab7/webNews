import { NextResponse } from "next/server";
import { getTopHeadlines, getCategoryHeadlines, searchNews } from "@/services/NewsServices";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page")) || 1;
  const type = searchParams.get("type");
  const category = searchParams.get("category");
  const query = searchParams.get("query");

  let data;

  if (type === "category" && category) {
    data = await getCategoryHeadlines(category, page);
  } else if (type === "search" && query) {
    data = await searchNews(query, page);
  } else {
    data = await getTopHeadlines(page);
  }

  return NextResponse.json(data);
}
