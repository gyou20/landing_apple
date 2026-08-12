import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Blog", description: "리뷰인하우스 인사이트" };
export default function BlogPage() { return <main className="route-page"><section className="route-page-hero"><p className="route-page-kicker">Blog</p><h1>측정과 성장을 위한<br /><em>실무 인사이트</em></h1><p>GA4, GTM, SEO와 데이터 운영에 대한 기록을 쌓아갑니다.</p></section><section className="route-page-grid"><Link className="route-page-card" href="/vlog"><span>Archive</span><h2>전체 글 보기</h2><p>기존 Vlog 아카이브에서 게시글을 확인할 수 있습니다.</p></Link></section></main>; }
