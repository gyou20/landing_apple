import type { Metadata } from "next";
import Link from "next/link";
import "../../reference-pages.css";
import "../../occam-services.css";

export const metadata: Metadata = { title: "Services | 리뷰인하우스", description: "GA4 구축·컨설팅 및 데이터 분석 교육" };

const nav = [{ href: "/occamdata", label: "HOME" }, { href: "/occamdata/services", label: "SERVICES" }, { href: "/occamdata/about", label: "ABOUT" }, { href: "/occamdata/contact", label: "CONTACT US" }, { href: "/occamdata/blog", label: "BLOG" }];

export default function OccamServicesPage() {
  return <main className="occam-services-page">
    <header className="occam-services-nav"><Link href="/occamdata" className="occam-services-logo">리뷰인하우스</Link><nav>{nav.map((item) => <Link key={item.href} className={item.href.endsWith("services") ? "is-active" : ""} href={item.href}>{item.label}{item.label === "SERVICES" || item.label === "BLOG" ? "⌄" : ""}</Link>)}</nav></header>
    <section className="occam-services-hero"><div className="occam-blob occam-blob-left" /><div className="occam-blob occam-blob-right" /><div className="occam-services-hero-copy"><h1>Our Services</h1><p>GA4 구축/컨설팅 및 교육</p></div></section>
    <section className="occam-service-catalog"><div className="occam-catalog-shape" /><div className="occam-catalog-heading"><p>데이터 기반의 비즈니스 성장 파트너</p><h2>풍부한 경험에 기반한 실무 중심의 서비스</h2><span>풍부한 경험을 토대로 최적의 GA4 구축/컨설팅 및 교육 서비스를 제공합니다.</span></div><div className="occam-service-cards"><Link href="/occamdata/services/ga4-setup" className="occam-service-card"><i aria-hidden="true">▥</i><h3>GA4 구축/컨설팅</h3><p>지난 7년간 수 백 개의 다양한 업체를 대상으로 쌓은 풍부한 GA 구축 경험을 토대로, 제대로 된 디지털 분석 환경 구축을 도와 드립니다.</p><b>Learn More　→</b></Link><Link href="/occamdata/services/education" className="occam-service-card"><i aria-hidden="true">♧</i><h3>GA4/GTM 교육</h3><p>지난 7년간 4,000명이 넘는 수강자 분들을 대상으로 진행한 풍부한 교육 경험을 토대로, 실무 중심의 체계적인 GA4/GTM 교육을 제공합니다.</p><b>Learn More　→</b></Link></div></section>
    <section className="occam-service-explanations"><div className="occam-explanation-shape occam-explanation-left" /><div className="occam-explanation-shape occam-explanation-right" /><Explanation eyebrow="디지털 분석 환경 구축" title="비즈니스 성장에 필요한 분석환경을 갖추셨나요?" quote="“측정할 수 없으면, 개선할 수 없다.”" body="디지털 마케팅 성과와 웹사이트 사용자 경험을 개선하려면, 우선 웹사이트 사용자의 행동 데이터를 잘 측정하여 활용할 수 있도록 제대로 된 디지털 분석 환경을 구축해야 합니다." /><Explanation eyebrow="명확한 목표 설정" title="명확한 분석 목적을 갖고 계신가요?" quote="“정확한 질문에 대한 대략적인 대답이 잘못된 질문에 대한 정확한 대답보다는 낫다.”" body="성공적인 데이터 분석은 올바른 문제 정의에서 시작합니다. 분석을 통해 해결하고자 하는 문제를 정의하고, 어떤 데이터를 수집해서 활용할 것인지 분석 목적을 명확하게 설정해야 합니다." /><Explanation eyebrow="올바른 데이터 수집" title="분석에 필요한 데이터는 제대로 수집하고 계신가요?" quote="“쓰레기를 넣으면, 쓰레기가 나온다(Garbage in, garbage out).”" body="가치가 없는 데이터를 넣으면 가치가 없는 분석 결과가 나옵니다. 제대로 된 원본분석을 하기 위해서는 먼저 제대로 된 데이터 수집이 선행되어야 합니다. 데이터가 올바르게 수집되지 않으면 이후 많은 시간과 노력을 들인 분석과 실행이 무의미해집니다." /></section>
    <section className="occam-services-cta"><div className="occam-blob occam-cta-left" /><div className="occam-blob occam-cta-right" /><div><h2>믿을 만한 GA4 구축/교육 업체를 찾으시나요?</h2><p>리뷰인하우스와 함께 시작하세요!</p><Link href="/occamdata/contact">Contact Us　→</Link></div></section>
    <section className="occam-newsletter"><p>이메일을 등록하시면 새로 발행되는 블로그 글을 받아보실 수 있습니다.</p><form><input placeholder="이메일을 입력하세요" aria-label="이메일" /><input placeholder="이름/닉네임을 입력하세요" aria-label="이름" /><button type="button">블로그 구독하기　→</button></form></section>
    <footer className="occam-services-footer"><div><strong>리뷰인하우스</strong><p>서울특별시 금천구 디지털로 121, 1503호</p><p>대표: 리뷰인하우스　|　hello@reviewinhouse.kr</p></div><Link href="/occamdata/services">서비스소개서　→</Link><small>© 2026 All Rights Reserved</small></footer>
  </main>;
}

function Explanation({ eyebrow, title, quote, body }: { eyebrow: string; title: string; quote: string; body: string }) {
  return <article className="occam-explanation"><p>{eyebrow}</p><h2>{title}</h2><q>{quote}</q><span>{body}</span></article>;
}
