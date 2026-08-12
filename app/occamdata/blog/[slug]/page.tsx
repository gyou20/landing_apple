import { ReferenceArticle } from "../../../reference-subpages";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <ReferenceArticle variant="occam" slug={(await params).slug} />; }
