import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "GA4/GTM 교육", description: "리뷰인하우스 GA4와 GTM 실무 교육" };
export default function EducationPage() { return <main className="route-page"><section className="route-page-hero"><p className="route-page-kicker">Service 02</p><h1>팀의 질문을<br /><em>데이터로 답하는 교육</em></h1><p>기초 개념부터 현업 데이터 실습까지 단계별로 진행합니다.</p></section><section className="route-page-content"><h2>교육 프로그램</h2><ol><li>GA4 핵심 리포트 이해</li><li>GTM 태그·트리거 설계</li><li>이벤트 디버깅 실습</li><li>우리 사이트 데이터로 워크숍</li></ol><Link className="route-page-cta" href="/contact">교육 문의하기 ↘</Link></section></main>; }
