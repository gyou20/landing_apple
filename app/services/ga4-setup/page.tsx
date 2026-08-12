import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "GA4 구축·컨설팅", description: "리뷰인하우스 GA4 구축 및 컨설팅" };
export default function Ga4SetupPage() { return <main className="route-page"><section className="route-page-hero"><p className="route-page-kicker">Service 01</p><h1>정확히 측정하고<br /><em>더 나은 결정을 만듭니다.</em></h1><p>비즈니스 목표를 측정 가능한 이벤트와 리포트로 연결합니다.</p></section><section className="route-page-content"><h2>구축 범위</h2><ol><li>분석 목적과 KPI 정의</li><li>이벤트·파라미터 설계</li><li>GA4/GTM 구현과 검수</li><li>대시보드·운영 가이드 전달</li></ol><Link className="route-page-cta" href="/contact">상담 문의하기 ↘</Link></section></main>; }
