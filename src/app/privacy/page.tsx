import type { Metadata } from "next";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 매교동성당",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <SimpleHero eyebrow="Legal" title="개인정보처리방침" />

      <section className="section">
        <div className={`container ${styles.doc}`}>
          <p>
            매교동성당(이하 &lsquo;본당&rsquo;)은 신자 여러분의 개인정보를 소중히 여기며,
            관련 법령을 준수하여 안전하게 관리합니다. 본 방침은 예시 페이지이며, 실제 운영 시
            본당 사무실과 협의하여 세부 내용을 확정해 주세요.
          </p>

          <h2>1. 수집하는 개인정보 항목</h2>
          <p>이름, 연락처, 소속 전례부, 세례명 등 봉사 활동 및 공지 안내에 필요한 최소한의 정보를 수집합니다.</p>

          <h2>2. 개인정보의 이용 목적</h2>
          <p>전례부 활동 안내, 일정 공지, 본당 소식 전달을 위한 목적으로만 이용합니다.</p>

          <h2>3. 보유 및 이용 기간</h2>
          <p>수집 목적이 달성된 후에는 지체 없이 파기하며, 관련 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.</p>

          <h2>4. 문의처</h2>
          <p>개인정보 관련 문의는 본당 사무실(02-595-2416)로 연락해 주시기 바랍니다.</p>
        </div>
      </section>
    </>
  );
}
