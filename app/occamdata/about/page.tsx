import type { Metadata } from "next";
import { ReferenceSubpage } from "../../reference-subpages";
export const metadata: Metadata = { title: "소개 | 리뷰인하우스" };
export default function Page() { return <ReferenceSubpage variant="occam" section="about" />; }
