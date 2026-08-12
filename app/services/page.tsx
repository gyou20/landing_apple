import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../site-header";

export const metadata: Metadata = { title: "Services", description: "리뷰인하우스의 주요 서비스" };

export default function ServicesPage() {
  return <main className="route-page"><SiteHeader currentPage="services" pageNumber="02" items={[]} /><section className="route-page-hero"><p className="route-page-kicker">Services</p><h1>데이터와 경험을 연결하는<br /><em>실무형 서비스</em></h1><p>분석 환경 구축부터 교육과 운영까지, 팀이 바로 활용할 수 있는 구조를 만듭니다.</p></section><section className="route-page-grid"><Link className="route-page-card" href="/services/ga4-setup"><span>01</span><h2>GA4 구축·컨설팅</h2><p>측정 계획, 이벤트 설계, 대시보드까지 분석 기반을 정리합니다.</p></Link><Link className="route-page-card" href="/services/education"><span>02</span><h2>GA4/GTM 교육</h2><p>팀의 실무 수준에 맞춘 커리큘럼과 워크숍을 제공합니다.</p></Link></section></main>;
}
