/** @type {import('next').NextConfig} */
// 정적 사이트로 내보내서 개인 서버(Caddy, grant 와 같은 서버)에서 서빙한다. deploy/deploy-portfolio.sh 참고.
export const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
