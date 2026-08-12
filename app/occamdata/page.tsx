import type { Metadata } from "next";
import Link from "next/link";
import "../reference-pages.css";

export const metadata: Metadata = { title: "리뷰인하우스 서비스", description: "데이터 기반 성장을 설계하는 리뷰인하우스 서비스" };

export default function OccamdataPage() {
  return <main className="reference-page reference-occam">
    <header className="reference-nav"><Link href="/occamdata" className="reference-logo">리뷰인하우스</Link><nav><Link href="/occamdata">HOME</Link><Link href="/occamdata/services">SERVICES</Link><Link href="/occamdata/about">ABOUT</Link><Link href="/occamdata/contact">CONTACT</Link><Link href="/occamdata/blog">BLOG</Link></nav></header>
    <section className="occam-hero"><div><p className="reference-eyebrow">Review Inhouse · Data & Growth</p><h1>최적의 가이드를<br /><strong>제시합니다.</strong></h1><p>제대로 된 데이터 환경을 구축하고, 실무에서 활용할 수 있도록 성장의 다음 장면을 설계합니다.</p><Link className="reference-button" href="/occamdata/contact">문의하기 <span>→</span></Link></div><div className="reference-media"><img src="/review-hero.png" alt="리뷰인하우스 데이터 성장 분석 이미지" /></div></section>
    <section className="occam-services"><div className="reference-section-heading"><div><p className="reference-eyebrow">We Solve Real Problems</p><h2>풍부한 경험에 기반한<br />실무 중심의 서비스</h2></div><Link className="reference-button reference-button-small" href="/occamdata/services">More Services →</Link></div><div className="reference-card-grid"><Link href="/occamdata/services/ga4-setup" className="reference-card"><span>01</span><h3>GA4 구축·컨설팅</h3><p>측정 목적과 이벤트를 설계하고, 팀이 신뢰할 수 있는 분석 환경을 만듭니다.</p><b>Learn More →</b></Link><Link href="/occamdata/services/education" className="reference-card"><span>02</span><h3>GA4/GTM 교육</h3><p>현업 데이터를 바탕으로 누구나 바로 적용할 수 있는 실무 교육을 제공합니다.</p><b>Learn More →</b></Link></div></section>
    <section className="occam-split"><div className="reference-media reference-media-rounded"><img src="/review-dashboard.png" alt="리뷰인하우스 성장 대시보드 이미지" /></div><div><p className="reference-eyebrow">Simple is Best</p><h2>데이터 기반 비즈니스<br /><strong>성장 파트너</strong></h2><p>복잡한 분석을 명확한 질문과 실행 가능한 리포트로 바꿉니다.</p><Link className="reference-button" href="/occamdata/about">Learn More →</Link></div></section>
    <section className="occam-cta"><p className="reference-eyebrow">Start with Review Inhouse</p><h2>믿을 만한 데이터 파트너를<br />찾고 계신가요?</h2><Link className="reference-button reference-button-light" href="/occamdata/contact">Contact Us →</Link></section>
    <footer className="reference-footer"><p>리뷰인하우스 · 데이터와 성장을 연결합니다.</p><Link href="/occamdata/contact">프로젝트 문의 →</Link></footer>
  </main>;
}
