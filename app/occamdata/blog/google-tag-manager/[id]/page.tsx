import { ReferenceArticle } from "../../../../reference-subpages";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return <ReferenceArticle variant="occam" slug={(await params).id === "943" ? "google-tag-manager" : "google-tag-manager"} />; }
