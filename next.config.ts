import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // Docker 경량 빌드에 필요

  // pg 는 Node 전용 모듈이라 번들에 넣지 않고 그대로 require 하게 둔다.
  // (넣으면 standalone 빌드에서 드라이버 로딩이 깨질 수 있다)
  serverExternalPackages: ["pg"],

  images: {
    // 실제 사진 자산으로 교체 전까지 사용하는 샘플 이미지 출처
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
