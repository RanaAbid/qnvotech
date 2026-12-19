import { MyPosUseCasesPage } from "@/components/MyPosUseCasesPage";
import { myPosUseCasePath, myPosUseCaseSeo } from "@/content/my-pos-use-cases";
import { pageMetadata } from "@/lib/seo";
import "@/app/my-pos-use-cases.css";

export const metadata = pageMetadata({
  title: myPosUseCaseSeo.title,
  description: myPosUseCaseSeo.description,
  path: myPosUseCasePath,
});

export default function MyPosUseCasesRoute() {
  return <MyPosUseCasesPage />;
}
