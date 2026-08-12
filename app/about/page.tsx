import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "리뷰인하우스 소개" };
export default function AboutPage() { return <main className="route-page"><section className="route-page-hero"><p className="route-page-kicker">About</p><h1>복잡한 데이터를<br /><em>실행 가능한 언어로</em></h1><p>리뷰인하우스는 팀의 목표와 사용자의 행동 사이에 선명한 연결을 설계합니다.</p></section><section className="route-page-content"><h2>우리가 중요하게 생각하는 것</h2><p>명확한 질문, 신뢰할 수 있는 수집, 반복 가능한 운영. 세 가지 원칙으로 브랜드와 제품의 성장을 돕습니다.</p></section></main>; }
