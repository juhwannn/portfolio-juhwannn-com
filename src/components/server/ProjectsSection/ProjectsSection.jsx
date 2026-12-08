'use client';

import styles from '@/components/server/ProjectsSection/ProjectsSection.module.css';
import SectionBasic from '@/components/client/sections/SectionBasic';
// import { BaseModal } from '@juhwannn/ui';
import BaseModal from '@/components/client/modals/BaseModal';
import Image from 'next/image';
import { useState } from 'react';

const sectionStyles = {
  container: { padding: '1.5rem', lineHeight: '1.6', color: '#333' },
  h2: { fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' },
  h3: { fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' },
  p: { marginBottom: '1rem' },
  ul: { paddingLeft: '1.5rem', marginBottom: '1rem' },
  table: { width: '100%', borderCollapse: 'collapse', marginBottom: '1rem' },
  th: { fontWeight: 'bold', padding: '0.5rem', border: '1px solid #ddd' },
  td: { padding: '0.5rem', border: '1px solid #ddd' },
};

export default function ProjectsSection() {
  const [chickenBotModal, setChickenBotModal] = useState(false);
  const [blogModal, setBlogModal] = useState(false);
  const [portfolioModal, setPortfolioModal] = useState(false);
  const [youtubeLabelModal, setYoutubeLabelModal] = useState(false);
  const [designModal, setDesignModal] = useState(false);
  const [avocadoVaporModal, setAvocadoVaporModal] = useState(false);
  const [wepairModal, setWepairModal] = useState(false);
  const [itlogModal, setItlogModal] = useState(false);
  const [codewiseModal, setCodewiseModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const isVisible = (category) => {
    const categories = Array.isArray(category) ? category : [category];
    return activeFilter === 'all' || categories.includes(activeFilter);
  };

  return (
    <SectionBasic
      id="projects"
      sectionStyleName={styles.projectsSection}
      title="프로젝트"
      description="주요 프로젝트 경험입니다."
    >
      <div className={styles.projectFilter}>
        {[
          { key: 'all', label: '전체' },
          { key: 'web', label: '웹' },
          { key: 'mobile', label: '모바일' },
        ].map(({ key, label }) => (
          <button
            key={key}
            className={`${styles.filterButton} ${
              activeFilter === key ? styles.active : ''
            }`}
            data-filter={key}
            onClick={() => setActiveFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.projectsGrid}>
        <div
          className={styles.projectCard}
          data-category="web"
          style={{ display: isVisible('web') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/chickenBot.png"
              alt="치킨봇"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>치킨 봇</h3>
            <p className={styles.projectDescription}>
              치킨 봇(Chicken Bot)은 Discord 봇 애플리케이션으로, PUBG
              플레이어들의 실시간 전적을 조회, 표시해 주는 서비스입니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Discord.js</span>
              <span className={styles.techTag}>PUBG API</span>
              <span className={styles.techTag}>Node.js</span>
              <span className={styles.techTag}>MongoDB</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="https://github.com/juhwannn/chicken-bot"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                GitHub
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setChickenBotModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>
        <div
          className={styles.projectCard}
          data-category="web"
          style={{ display: isVisible('web') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/juhwannnUi.png"
              alt="@juhwannn/ui"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>@juhwannn/ui</h3>
            <p className={styles.projectDescription}>
              디자인에 대해 신경을 최소화 하기위한 디자인 시스템 입니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>NPM</span>
              <span className={styles.techTag}>CSS</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="https://github.com/juhwannn/juhwannn-ui"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                GitHub
              </a>
              <a
                href="https://design.juhwannn.com"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setDesignModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>
        <div
          className={styles.projectCard}
          data-category="mobile"
          style={{ display: isVisible('mobile') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/blog.png"
              alt="블로그"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>블로그</h3>
            <p className={styles.projectDescription}>
              Github 스타일로 리뉴얼 중 ...
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Express.js</span>
              <span className={styles.techTag}>MongoDB</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="https://blog.juhwannn.com"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setBlogModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.projectCard}
          data-category="web"
          style={{ display: isVisible('web') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/profile.png"
              alt="프로필"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>포트폴리오</h3>
            <p className={styles.projectDescription}>
              그동안의 개발 경험과 역량을 알 수 있는 개인 포트폴리오 사이트
              입니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="https://portfolio.juhwannn.com"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setPortfolioModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div className={styles.projectCard} data-category="web">
          <div className={styles.projectImage}>
            <Image
              src="/projects/youtubeLabel.png"
              alt="Youtube Label"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>

          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>Youtube Label</h3>
            <p className={styles.projectDescription}>
              유튜브 영상의 특정 구간들을 반복할 수 있게 하는 Chrome Extension
              입니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Html</span>
              <span className={styles.techTag}>Javascript</span>
              <span className={styles.techTag}>CSS</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="https://github.com/juhwannn/youtube-extension"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                GitHub
              </a>
              <a
                href="https://chromewebstore.google.com/detail/youtube-label/ocaplfjiakdkliochkbbldnpnamajfbg"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setYoutubeLabelModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.projectCard}
          data-category="web"
          style={{ display: isVisible('web') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/avocadovapor.png"
              alt="Avocado Vapor"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>Avocado Vapor</h3>
            <p className={styles.projectDescription}>
              더클라우드 팩토리에서 개발한 전자담배 브랜드 사이트로, 전자담배
              A/S(보증) 접수와 배송 관련 기능을 제공합니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Node.js</span>
              <span className={styles.techTag}>Express.js</span>
              <span className={styles.techTag}>MongoDB</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="https://avocadovapor.com"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setAvocadoVaporModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.projectCard}
          data-category="web mobile"
          style={{ display: isVisible(['web', 'mobile']) ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/wepair.png"
              alt="위페어"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>WePair</h3>
            <p className={styles.projectDescription}>
              위페어에서 개발한 자동차 정비 서비스 모바일 앱으로, 차량 외장 및
              사고 수리 접수와 정비 진행 상황 관리를 제공합니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>React Native</span>
              <span className={styles.techTag}>Bun</span>
              <span className={styles.techTag}>Hono</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="https://www.wepair.kr/"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setWepairModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.projectCard}
          data-category="web"
          style={{ display: isVisible('web') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/codewise.png"
              alt="이상행동 소명 시스템"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>이상행동 소명 시스템</h3>
            <p className={styles.projectDescription}>
              코드와이즈에서 개발한 보안 서비스로, 직원의 이상행동을 탐지하면
              해당 직원이 소명(해명)을 제출하도록 하는 워크플로우를
              제공합니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Express.js</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setCodewiseModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>

        <div
          className={styles.projectCard}
          data-category="mobile"
          style={{ display: isVisible('mobile') ? undefined : 'none' }}
        >
          <div className={styles.projectImage}>
            <Image
              src="/projects/itlog.jpg"
              alt="아이티로그"
              priority
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>ITLog CCTV</h3>
            <p className={styles.projectDescription}>
              아이티로그에서 담당한 프로젝트로, 공사 현장의 CCTV 실시간 영상
              조회 및 보안 관제 기능을 제공합니다.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Express.js</span>
            </div>
            <div className={styles.projectLinks}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
                style={{
                  pointerEvents: 'none',
                  color: 'gray',
                  textDecoration: 'none',
                  cursor: 'not-allowed',
                }}
              >
                GitHub
              </a>
              <a
                href="https://www.it-log.co.kr/"
                target="_blank"
                rel="noreferrer"
                className={styles.projectLink}
              >
                Visit Site
              </a>
              <a
                data-track="project-open"
                onClick={(e) => setItlogModal(true)}
                className={styles.projectLink}
              >
                View ScreenShots
              </a>
            </div>
          </div>
        </div>
      </div>

      <BaseModal
        isOpen={chickenBotModal}
        onClose={() => setChickenBotModal(false)}
        title="치킨 봇"
        screenshots={[
          '/modal/chickenBot/1.png',
          '/modal/chickenBot/2.png',
          '/modal/chickenBot/3.png',
        ]}
        liveUrl={null}
        githubUrl="https://github.com/juhwannn/chicken-bot"
      >
        <div style={{ padding: '1.5rem', lineHeight: '1.6', color: '#333' }}>
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
            }}
          >
            치킨 봇 프로젝트 배경 요약
          </h2>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            프로젝트 개요
          </h3>
          <p style={{ marginBottom: '1rem' }}>
            "치킨 봇"은 PUBG(배틀그라운드) 플레이어들의 최근 경기 전적을 Discord
            안에서 간편하게 조회할 수 있도록 만든 개인 봇입니다. 디스코드
            서버에서 명령어 한 줄로 친구들의 평균 킬, 데미지, 승리 횟수 등을
            확인할 수 있게 합니다.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            기본 아이디어는
            <br />
            - 같이 배틀그라운드를 하는 친구들이 디스코드 음성방에 모이면
            자동으로 각자 전적을 불러오자.
            <br />- 굳이 브라우저나 앱을 열지 않고도 치킨 여부와 성적을 바로
            보고 싶다!
          </p>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            개발 동기
          </h3>
          <p style={{ marginBottom: '1rem' }}>
            친구들과 자주 플레이하면서 누가 최근에 잘했는지 비교하거나 할때 매번
            외부 통계 사이트를 들어가서 일일이 스쿼드 전적을 검색 후 통계를 내는
            불편함이 있었음.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            이 과정을 디스코드 내부에서 자동화하면, 플레이 중이나 음성채널에
            있을 때 바로 확인할 수 있어서 편리하겠다고 판단.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            또한 Node.js, Discord API, REST 통신, 데이터 캐싱, AWS 배포 등
            전반적인 백엔드 아키텍처 설계 연습에도 좋은 토이 프로젝트로
            적합했음.
          </p>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            핵심 기능
          </h3>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li>/전적 조회 – 등록된 유저의 최신 PUBG 전적을 조회</li>
            <li>
              /전적 업데이트 – DB에 저장된 유저 데이터를 PUBG API로 최신화
            </li>
            <li>/등록 – PUBG 닉네임과 Discord 계정을 연결</li>
            <li>
              자동 감지 기능 (WIP) – 음성채널에 접속한 유저 중 등록된 계정을
              감지해서 자동 전적 표시
            </li>
            <li>
              평균 통계 계산 – 최근 n경기의 평균 킬 수, 데미지, 승률 등을 산출
            </li>
            <li>리치한 응답 UI – Discord Embed 메시지로 깔끔하게 시각화</li>
          </ul>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            기술 스택
          </h3>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              marginBottom: '1rem',
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                  }}
                >
                  언어
                </td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                  Node.js (ESM)
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                  }}
                >
                  API
                </td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                  Discord REST API + PUBG Open API
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                  }}
                >
                  DB
                </td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                  MongoDB
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                  }}
                >
                  배포
                </td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                  AWS EC2 + PM2
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    fontWeight: 'bold',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                  }}
                >
                  버전관리
                </td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>
                  GitHub + GitHub Actions CI/CD
                </td>
              </tr>
            </tbody>
          </table>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            설계 포인트
          </h3>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
            <li>
              경량 의존성: discord.js를 완전히 쓰지 않고 REST 기반 최소 구현으로
              유지하려 함
            </li>
            <li>
              모듈화 구조: commands/, services/pubg/, db/, utils/ 식으로 분리
            </li>
            <li>
              확장성 고려: 향후 다른 게임(예: FC Online, Valorant) 전적도 쉽게
              추가 가능하게 API 구조를 범용화
            </li>
            <li>
              자동화 배포: GitHub Actions를 통해 main push 시 EC2에 SSH 배포 +
              pm2 restart chicken-bot
            </li>
          </ul>

          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
            }}
          >
            프로젝트 의의
          </h3>
          <p style={{ marginBottom: '1rem' }}>
            단순한 디스코드 봇을 넘어서 게임 데이터 자동화 플랫폼으로 확장 가능
          </p>
          <p style={{ marginBottom: '1rem' }}>
            유저 맞춤 통계 서비스를 통해 데이터 수집·시각화 연습
          </p>
          <p style={{ marginBottom: '1rem' }}>
            팀/클랜 단위 서버에서 커뮤니티 중심 기능(랭킹, 승률 경쟁 등) 추가
            여지
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={blogModal}
        onClose={() => setBlogModal(false)}
        title="블로그"
        screenshots={['/projects/blog.png']}
        liveUrl="https://blog.juhwannn.com"
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>블로그 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            "Juhwannn Hub"는 GitHub 프로필 스타일의 UI를 가진 개인 기술
            블로그입니다. Overview / Posts / Projects / Issues 탭 구조로,
            공부하거나 작업한 내용을 정리하고 공유하기 위해 만들었습니다.
          </p>

          <h3 style={sectionStyles.h3}>개발 동기</h3>
          <p style={sectionStyles.p}>
            학습한 내용을 여기저기 흩어놓지 않고 한 곳에 정리하고 싶었고,
            평소 자주 보는 GitHub 프로필 페이지의 정보 밀도와 구조가
            마음에 들어 블로그에도 비슷한 레이아웃을 적용해봤습니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>포스트 작성 및 카테고리별 조회</li>
            <li>인기 포스트 / 최근 포스트 구분 노출</li>
            <li>카테고리별 포스트 수 집계</li>
            <li>조회수, 수정일 등 메타 정보 표시</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>프론트엔드</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>백엔드</td>
                <td style={sectionStyles.td}>Express.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>DB</td>
                <td style={sectionStyles.td}>MongoDB</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>진행 상황</h3>
          <p style={sectionStyles.p}>
            현재 GitHub 스타일 UI로 리뉴얼을 진행 중이며, 저장소는 아직
            비공개로 운영하고 있습니다.
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={portfolioModal}
        onClose={() => setPortfolioModal(false)}
        title="포트폴리오"
        screenshots={['/profile.png']}
        liveUrl="https://portfolio.juhwannn.com"
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>포트폴리오 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            지금 보고 계신 이 사이트로, 그동안의 개발 경험과 프로젝트를
            한 곳에 정리해 소개하기 위한 개인 포트폴리오입니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>웹 / 모바일 카테고리 필터로 프로젝트 탐색</li>
            <li>프로젝트별 스크린샷 모달 (지금 보고 계신 이 UI)</li>
            <li>프로필, 기술 스택, 연락처 등 자기소개 섹션</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>프레임워크</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={youtubeLabelModal}
        onClose={() => setYoutubeLabelModal(false)}
        title="Youtube Label"
        screenshots={['/projects/youtubeLabel1.png', '/projects/youtubeLabel2.png']}
        liveUrl="https://chromewebstore.google.com/detail/youtube-label/ocaplfjiakdkliochkbbldnpnamajfbg"
        githubUrl="https://github.com/juhwannn/youtube-extension"
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>Youtube Label 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            유튜브 영상의 원하는 구간을 라벨로 등록해두고, 그 구간만 반복
            재생할 수 있게 해주는 Chrome Extension입니다.
          </p>

          <h3 style={sectionStyles.h3}>개발 동기</h3>
          <p style={sectionStyles.p}>
            강의나 음악처럼 특정 구간만 반복해서 듣고 싶을 때마다 시크바를
            직접 드래그하는 게 번거로웠고, 이 과정을 자동화하면 편할
            것 같아 만들었습니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>구간(시작/끝 지점) 라벨 등록</li>
            <li>등록된 구간 반복 재생</li>
            <li>영상별 여러 구간 관리</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>구현</td>
                <td style={sectionStyles.td}>HTML, JavaScript, CSS</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>배포</td>
                <td style={sectionStyles.td}>Chrome Web Store</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={designModal}
        onClose={() => setDesignModal(false)}
        title="@juhwannn/ui"
        screenshots={['/modal/juhwannnUi/1.png', '/modal/juhwannnUi/2.png']}
        liveUrl="https://design.juhwannn.com"
        githubUrl="https://github.com/juhwannn/juhwannn-ui"
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>@juhwannn/ui 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            새 프로젝트를 시작할 때마다 반복하는 디자인 결정(색상, 버튼,
            인풋 등)에 드는 고민을 최소화하기 위해 만든 개인용 React
            컴포넌트 라이브러리로, npm에 <code>@juhwannn/ui</code> 로
            배포해 여러 프로젝트에서 재사용하고 있습니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>컬러 토큰 / 타이포그래피 기본값</li>
            <li>Button, Input, Modal 등 기본 컴포넌트</li>
            <li>Next.js 기반 문서 · 데모 사이트</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>문서 사이트</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>배포</td>
                <td style={sectionStyles.td}>NPM</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>스타일링</td>
                <td style={sectionStyles.td}>CSS</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>참고</h3>
          <p style={sectionStyles.p}>
            현재 데모 사이트(design.juhwannn.com)가 일시적으로 연결되지
            않아, 위 이미지는 실제 캡처가 아니라 컬러 토큰과 컴포넌트
            구성을 보여주기 위해 직접 제작한 컨셉 목업입니다.
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={avocadoVaporModal}
        onClose={() => setAvocadoVaporModal(false)}
        title="Avocado Vapor"
        screenshots={[
          '/projects/avocadovapor.png',
          '/modal/avocadoVapor/1.png',
          '/modal/avocadoVapor/2.png',
        ]}
        liveUrl="https://avocadovapor.com"
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>Avocado Vapor 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            더클라우드 팩토리에서 개발한 전자담배 브랜드 "Avocado Vapor"의
            공식 사이트입니다. 제품 소개 · 구매 기능과 함께, 전자담배
            A/S(보증) 접수 및 배송 관련 기능을 제공합니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>제품(AIO, Baby 등) 소개 및 구매</li>
            <li>보증(A/S) 서비스 신청</li>
            <li>주문/배송 관련 정보 제공</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>프론트엔드</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>백엔드</td>
                <td style={sectionStyles.td}>Node.js, Express.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>DB</td>
                <td style={sectionStyles.td}>MongoDB</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>참고</h3>
          <p style={sectionStyles.p}>
            사내(더클라우드 팩토리) 프로젝트로 저장소는 비공개이며,
            위 이미지는 실제 서비스 화면입니다.
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={wepairModal}
        onClose={() => setWepairModal(false)}
        title="WePair"
        screenshots={[
          '/modal/wepair/1.png',
          '/modal/wepair/2.png',
          '/modal/wepair/3.png',
        ]}
        liveUrl="https://www.wepair.kr/"
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>WePair 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            위페어에서 개발한 자동차 외장 · 사고 수리 서비스 모바일
            앱입니다. 정비소(공업사) 입장에서 차량 입고부터 수리, 고객
            안내까지의 과정을 관리할 수 있게 해줍니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>차량 번호판 촬영을 통한 입고 등록</li>
            <li>입고/작업중/작업완료 상태별 작업 목록 관리</li>
            <li>고객 대상 카카오 알림톡 연동 (수리 동의서, 결제 요청 등)</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>앱</td>
                <td style={sectionStyles.td}>React Native</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>서버</td>
                <td style={sectionStyles.td}>Bun, Hono</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>참고</h3>
          <p style={sectionStyles.p}>
            사내(위페어) 프로젝트로 저장소는 비공개이며, 위 이미지는
            실제 파트너스 앱 화면입니다.
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={itlogModal}
        onClose={() => setItlogModal(false)}
        title="ITLog CCTV"
        screenshots={['/modal/itlog/1.jpg', '/modal/itlog/2.png']}
        liveUrl="https://www.it-log.co.kr/"
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>ITLog CCTV 프로젝트 배경 요약</h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            아이티로그에서 담당한 프로젝트로, 공사 현장의 CCTV 실시간
            영상 조회와 보안 관제 기능을 제공합니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>현장 CCTV 실시간 영상 조회</li>
            <li>공사 현장 출입 · 보안 관제</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>프론트엔드</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>백엔드</td>
                <td style={sectionStyles.td}>Express.js</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>참고</h3>
          <p style={sectionStyles.p}>
            사내(아이티로그) 프로젝트로 저장소는 비공개입니다. 위
            이미지는 아이티로그 공식 홈페이지에 쓰인 이미지로, 실제
            제품 화면 캡처는 아닙니다.
          </p>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={codewiseModal}
        onClose={() => setCodewiseModal(false)}
        title="이상행동 소명 시스템"
        screenshots={['/modal/codewise/1.png', '/modal/codewise/2.png']}
        liveUrl={null}
        githubUrl={null}
      >
        <div style={sectionStyles.container}>
          <h2 style={sectionStyles.h2}>
            이상행동 소명 시스템 프로젝트 배경 요약
          </h2>

          <h3 style={sectionStyles.h3}>프로젝트 개요</h3>
          <p style={sectionStyles.p}>
            코드와이즈에서 개발한 보안 서비스로, 직원의 이상행동(비정상
            접속 시간대, 대량 파일 다운로드 등)을 탐지하면 해당 직원이
            소명(해명)을 제출하도록 하는 워크플로우를 제공합니다.
          </p>

          <h3 style={sectionStyles.h3}>핵심 기능</h3>
          <ul style={sectionStyles.ul}>
            <li>이상행동 탐지 로그 및 대시보드</li>
            <li>대상 직원에게 소명 요청 발송</li>
            <li>소명 사유 · 증빙 자료 제출</li>
            <li>탐지 → 소명 대기 → 검토중 → 종결 상태 트래킹</li>
          </ul>

          <h3 style={sectionStyles.h3}>기술 스택</h3>
          <table style={sectionStyles.table}>
            <tbody>
              <tr>
                <td style={sectionStyles.th}>프론트엔드</td>
                <td style={sectionStyles.td}>Next.js</td>
              </tr>
              <tr>
                <td style={sectionStyles.th}>백엔드</td>
                <td style={sectionStyles.td}>Express.js</td>
              </tr>
            </tbody>
          </table>

          <h3 style={sectionStyles.h3}>참고</h3>
          <p style={sectionStyles.p}>
            사내 보안 시스템으로 공개된 사이트나 저장소가 없어 실제 화면을
            가져올 수 없었습니다. 위 이미지는 탐지 → 소명 제출 흐름을
            보여주기 위해 직접 제작한 컨셉 목업이며, 실제 제품 UI와는
            다를 수 있습니다. (예시로 쓰인 사번 · 이름 등은 모두 가상의
            데이터입니다.)
          </p>
        </div>
      </BaseModal>
    </SectionBasic>
  );
}
