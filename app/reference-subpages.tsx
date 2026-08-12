import Link from "next/link";
import "./reference-pages.css";

type Variant = "occam" | "ads";

const links = (variant: Variant) => variant === "occam"
  ? { home: "/occamdata", services: "/occamdata/services", about: "/occamdata/about", contact: "/occamdata/contact", blog: "/occamdata/blog" }
  : { home: "/openai-ads", services: "/openai-ads/services", about: "/openai-ads/about", contact: "/openai-ads/contact", blog: "/openai-ads/blog" };

export function ReferenceSubpage({ variant, section }: { variant: Variant; section: "services" | "about" | "contact" | "blog" }) {
  console.info("[reference:subpage-rendered]", { variant, section });
  const l = links(variant);
  const ads = variant === "ads";
  const title = section === "services" ? (ads ? "Growth systems that keep learning." : "실무에 바로 쓰는 데이터 서비스")
    : section === "about" ? (ads ? "A practical partner for better decisions." : "데이터를 이해하는 팀, 리뷰인하우스")
    : section === "contact" ? (ads ? "Let’s build your next experiment." : "다음 성장을 함께 설계해요")
    : (ads ? "Ideas for useful growth work." : "데이터와 성장을 잇는 기록");
  return <main className={`reference-page ${ads ? "reference-ads" : "reference-occam"} reference-subpage`}>
    <header className={ads ? "ads-nav" : "reference-nav"}><Link href={l.home} className={ads ? "ads-logo" : "reference-logo"}>리뷰인하우스</Link><nav><Link href={l.home}>HOME</Link><Link href={l.services}>SERVICES</Link><Link href={l.about}>ABOUT</Link><Link href={l.contact}>CONTACT</Link><Link href={l.blog}>BLOG</Link></nav><Link href={l.contact} className={ads ? "ads-login" : "reference-button reference-button-small"}>{ads ? "Start a project ↗" : "문의하기 →"}</Link></header>
    <section className={ads ? "ads-centered subpage-hero" : "occam-services subpage-hero"}><p className={ads ? "ads-kicker" : "reference-eyebrow"}>{section.toUpperCase()} · REVIEW INHOUSE</p><h1>{title}</h1><p>{ads ? "질문을 선명하게 만들고, 측정 가능한 실행으로 연결합니다." : "리뷰인하우스는 데이터와 콘텐츠를 바탕으로 팀의 다음 행동을 설계합니다."}</p></section>
    {section === "services" && <><section className="reference-card-grid subpage-grid"><article className="reference-card"><span>01</span><h2>GA4 구축·컨설팅</h2><p>측정 계획, 이벤트 설계, 대시보드까지 운영 가능한 분석 기반을 만듭니다.</p></article><article className="reference-card"><span>02</span><h2>GA4/GTM 교육</h2><p>팀이 직접 데이터를 읽고 실행하도록 실습 중심의 교육을 제공합니다.</p></article><article className="reference-card"><span>03</span><h2>GA 기업교육 고객사</h2><p>조직별 수준과 업무에 맞춘 Google Analytics 기업교육 프로그램을 운영합니다.</p></article></section><section className={ads ? "ads-final" : "occam-cta"}><h2>작은 질문에서 큰 성장을 시작하세요.</h2><Link className={ads ? "ads-dark-button" : "reference-button reference-button-light"} href={l.contact}>상담 신청 →</Link></section></>}
    {section === "about" && <section className="occam-split subpage-content"><div className="reference-media reference-media-rounded"><img src="/review-dashboard.png" alt="리뷰인하우스 대시보드" /></div><div><p className="reference-eyebrow">How we work</p><h2>명확하게 보고<br /><strong>꾸준히 개선합니다.</strong></h2><p>비즈니스 목표를 먼저 이해하고, 필요한 데이터만 남겨 실행 가능한 리포트로 전달합니다.</p></div></section>}
    {section === "contact" && <section className="subpage-contact"><form><label>이름<input name="name" placeholder="이름" /></label><label>이메일<input name="email" type="email" placeholder="이메일" /></label><label>문의 내용<textarea name="message" placeholder="프로젝트 목표를 알려주세요." /></label><button type="button">문의 보내기</button></form></section>}
    {section === "blog" && <section className="reference-card-grid subpage-grid"><Link className="reference-card" href={`${l.blog}/subblog1`}><span>INSIGHT 01</span><h2>GA4 데이터 설계 체크리스트</h2><p>팀이 바로 활용할 수 있는 측정 구조를 정리했습니다.</p></Link><Link className="reference-card" href={`${l.blog}/subblog2`}><span>INSIGHT 02</span><h2>GTM 운영을 단단하게 만드는 방법</h2><p>태그와 이벤트를 안전하게 관리하는 실무 원칙입니다.</p></Link><Link className="reference-card" href={`${l.blog}/google-tag-manager/943`}><span>GUIDE</span><h2>Google Tag Manager 실전 가이드</h2><p>컨테이너 구조부터 검증까지 단계별로 살펴봅니다.</p></Link></section>}
    <footer className="reference-footer"><p>리뷰인하우스 · 데이터와 성장을 연결합니다.</p><Link href={l.contact}>프로젝트 문의 →</Link></footer>
  </main>;
}

export function ReferenceArticle({ variant, slug }: { variant: Variant; slug: string }) {
  console.info("[reference:article-rendered]", { variant, slug });
  const l = links(variant);
  const title = slug === "subblog1" ? "GA4 데이터 설계 체크리스트" : slug === "subblog2" ? "GTM 운영을 단단하게 만드는 방법" : slug === "ga4-setup" ? "GA4 구축·컨설팅" : slug === "education" ? "GA4/GTM 기업교육" : "Google Tag Manager 실전 가이드";
  return <main className={`reference-page ${variant === "ads" ? "reference-ads" : "reference-occam"} reference-subpage`}><header className={variant === "ads" ? "ads-nav" : "reference-nav"}><Link href={l.home} className={variant === "ads" ? "ads-logo" : "reference-logo"}>리뷰인하우스</Link><Link href={l.blog}>← Blog</Link></header><article className="reference-article"><p className={variant === "ads" ? "ads-kicker" : "reference-eyebrow"}>REVIEW INHOUSE · GUIDE</p><h1>{title}</h1><p className="reference-article-lead">데이터를 수집하는 방법보다 중요한 것은 팀이 같은 질문을 보고 같은 기준으로 다음 행동을 선택하는 것입니다.</p><div className="reference-article-body"><h2>1. 목표와 이벤트를 먼저 정의합니다</h2><p>비즈니스 목표와 핵심 전환을 문장으로 정리한 뒤, 필요한 이벤트만 설계합니다. 수집할 수 있다는 이유만으로 모든 행동을 추적하지 않습니다.</p><h2>2. 운영 규칙을 문서화합니다</h2><p>이벤트 이름, 매개변수, 담당자, 검증 방법을 하나의 문서로 관리하면 팀이 바뀌어도 품질을 유지할 수 있습니다.</p><h2>3. 리포트에서 다시 질문합니다</h2><p>대시보드는 결론이 아니라 다음 질문을 만드는 도구입니다. 매월 실제 의사결정에 쓰인 지표를 점검하세요.</p></div></article><footer className="reference-footer"><Link href={l.blog}>블로그 목록으로</Link></footer></main>;
}
