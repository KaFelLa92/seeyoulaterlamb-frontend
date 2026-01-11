/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // API 프록시 설정 (개발 환경에서 CORS 방지)
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8080/api/:path*', // 백엔드 서버 주소
      },
    ];
  },
};

module.exports = nextConfig;
