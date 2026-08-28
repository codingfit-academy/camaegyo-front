import type { Metadata } from "next";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "이용약관 | 매교동성당",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <SimpleHero eyebrow="Legal" title="이용약관" />

      <section className="section">
        <div className={`container ${styles.doc}`}>
          <p>
            본 약관은 매교동성당 홈페이지(이하 &lsquo;사이트&rsquo;) 이용과 관련한 안내를 위한
            예시 페이지입니다. 실제 운영 시 본당 사무실과 협의하여 세부 내용을 확정해 주세요.
          </p>

          <h2>1. 목적</h2>
          <p>본 약관은 사이트가 제공하는 전례부 소개 및 소식 서비스 이용과 관련한 사항을 안내합니다.</p>

          <h2>2. 게시물의 저작권</h2>
          <p>사이트에 게시된 사진과 글의 저작권은 매교동성당에 있으며, 사전 동의 없이 무단으로 사용할 수 없습니다.</p>

          <h2>3. 이용자의 의무</h2>
          <p>이용자는 사이트를 통해 알게 된 정보를 본래 목적 외 용도로 사용해서는 안 됩니다.</p>

          <h2>4. 문의처</h2>
          <p>이용약관 관련 문의는 본당 사무실(02-595-2416)로 연락해 주시기 바랍니다.</p>
        </div>
      </section>
    </>
  );
}
