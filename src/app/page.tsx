import Link from "next/link";

const courses = [
  {
    title: "웹 프론트엔드 마스터!!",
    desc: "HTML, CSS, JavaScript부터 React, Next.js까지 프론트엔드 개발의 모든 것",
    level: "입문",
    duration: "16주",
    students: "2,847",
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "백엔드 with Node.js",
    desc: "Express, NestJS, DB 설계, REST API, 배포까지 백엔드 풀코스",
    level: "중급",
    duration: "20주",
    students: "1,923",
    color: "from-violet-500 to-purple-400",
  },
  {
    title: "파이썬 & AI 기초",
    desc: "파이썬 기초부터 머신러닝, 데이터 분석까지 AI 입문 과정",
    level: "입문",
    duration: "12주",
    students: "3,412",
    color: "from-emerald-500 to-teal-400",
  },
  {
    title: "풀스택 프로젝트",
    desc: "실제 서비스를 기획부터 배포까지 만들어보는 실전 프로젝트 과정",
    level: "고급",
    duration: "24주",
    students: "987",
    color: "from-orange-500 to-amber-400",
  },
];

const features = [
  {
    icon: "🎯",
    title: "실무 중심 커리큘럼",
    desc: "현직 개발자가 설계한 실무 밀착형 커리큘럼으로 취업에 바로 쓸 수 있는 기술을 배웁니다.",
  },
  {
    icon: "💻",
    title: "실시간 코드 에디터",
    desc: "브라우저에서 바로 코딩하고 실행 결과를 확인하세요. 별도 설치 없이 바로 시작할 수 있습니다.",
  },
  {
    icon: "👥",
    title: "1:1 멘토링",
    desc: "전담 멘토가 코드 리뷰부터 커리어 상담까지 1:1로 함께합니다.",
  },
  {
    icon: "📊",
    title: "학습 대시보드",
    desc: "진도율, 과제 현황, 성취도를 한눈에 확인하고 체계적으로 학습하세요.",
  },
  {
    icon: "🏆",
    title: "수료증 발급",
    desc: "과정 수료 시 공인 수료증을 발급받아 포트폴리오에 활용하세요.",
  },
  {
    icon: "🤝",
    title: "커뮤니티",
    desc: "수강생, 졸업생, 멘토가 함께하는 활발한 커뮤니티에서 네트워킹하세요.",
  },
];

const testimonials = [
  {
    name: "김민수",
    role: "프론트엔드 개발자 @ 토스",
    text: "비전공자로 시작해서 6개월 만에 취업에 성공했습니다. 실무 프로젝트 경험이 면접에서 큰 도움이 됐어요.",
    avatar: "MS",
  },
  {
    name: "이지은",
    role: "백엔드 개발자 @ 카카오",
    text: "멘토링 시스템이 정말 좋았어요. 코드 리뷰를 통해 실력이 빠르게 늘었습니다.",
    avatar: "JE",
  },
  {
    name: "박서준",
    role: "풀스택 개발자 @ 네이버",
    text: "다른 부트캠프와 달리 기초부터 탄탄하게 쌓아올릴 수 있어서 좋았습니다.",
    avatar: "SJ",
  },
];

const stats = [
  { value: "15,000+", label: "수강생" },
  { value: "92%", label: "수료율" },
  { value: "87%", label: "취업률" },
  { value: "4.9/5", label: "만족도" },
];

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              <span className="text-blue-600">&lt;</span>CodeCamp
              <span className="text-blue-600">/&gt;</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#courses" className="text-gray-600 hover:text-gray-900 transition">
                강의
              </a>
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition">
                특징
              </a>
              <a href="#reviews" className="text-gray-600 hover:text-gray-900 transition">
                후기
              </a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">
                가격
              </a>
            </div>
            <div className="flex items-center gap-3">
              <button className="hidden sm:block px-4 py-2 text-gray-700 hover:text-gray-900 transition">
                로그인
              </button>
              <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                무료 시작하기
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-4 py-1.5 mb-6 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              지금 가입하면 첫 달 무료
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              코딩,
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                제대로 배우자!!
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
              현직 개발자가 만든 실무 중심 커리큘럼.
              <br className="hidden sm:block" />
              기초부터 취업까지, 코드캠프가 함께합니다.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-lg font-semibold shadow-lg shadow-blue-600/25">
                무료로 시작하기
              </button>
              <button className="w-full sm:w-auto px-8 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition text-lg font-medium">
                커리큘럼 보기
              </button>
            </div>
          </div>

          {/* Code Preview */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-gray-400 text-sm font-mono">main.js</span>
              </div>
              <pre className="p-6 text-sm sm:text-base font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">myJourney</span>{" "}
                  <span className="text-gray-400">=</span> {`{\n`}
                  {"  "}
                  <span className="text-green-300">platform</span>
                  <span className="text-gray-400">:</span>{" "}
                  <span className="text-amber-300">{`"CodeCamp"`}</span>
                  <span className="text-gray-400">,</span>
                  {`\n`}
                  {"  "}
                  <span className="text-green-300">goal</span>
                  <span className="text-gray-400">:</span>{" "}
                  <span className="text-amber-300">{`"풀스택 개발자"`}</span>
                  <span className="text-gray-400">,</span>
                  {`\n`}
                  {"  "}
                  <span className="text-green-300">status</span>
                  <span className="text-gray-400">:</span>{" "}
                  <span className="text-amber-300">{`"성장 중"`}</span>
                  {`\n`}
                  {`};`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  {stat.value}
                </div>
                <div className="mt-1 text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">인기 강의</h2>
            <p className="mt-3 text-gray-500 text-lg">
              목표에 맞는 과정을 선택하세요
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <div
                key={course.title}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${course.color}`} />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
                      {course.level}
                    </span>
                    <span className="text-xs text-gray-400">{course.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{course.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">
                      {course.students}명 수강 중
                    </span>
                    <span className="text-blue-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      자세히 &rarr;
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              왜 코드캠프인가요?
            </h2>
            <p className="mt-3 text-gray-500 text-lg">
              효과적인 학습을 위한 모든 것을 준비했습니다
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">수강생 후기</h2>
            <p className="mt-3 text-gray-500 text-lg">
              코드캠프와 함께 성장한 이야기
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
              >
                <p className="text-gray-700 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">합리적인 가격</h2>
            <p className="mt-3 text-gray-500 text-lg">
              모든 플랜 첫 달 무료 체험 가능
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">무료</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold text-gray-900">&#8361;0</span>
                <span className="text-gray-500 text-sm">/월</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 기초 강의 5개
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 온라인 코드 에디터
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 커뮤니티 접근
                </li>
              </ul>
              <button className="w-full py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition">
                시작하기
              </button>
            </div>

            {/* Pro */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white relative shadow-xl shadow-blue-600/20 scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-400 text-amber-900 rounded-full text-xs font-bold">
                인기
              </div>
              <h3 className="text-lg font-bold">프로</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold">&#8361;49,000</span>
                <span className="text-blue-200 text-sm">/월</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-blue-100">
                <li className="flex items-center gap-2">
                  <span>&#10003;</span> 전체 강의 무제한
                </li>
                <li className="flex items-center gap-2">
                  <span>&#10003;</span> 1:1 멘토링 월 2회
                </li>
                <li className="flex items-center gap-2">
                  <span>&#10003;</span> 실전 프로젝트
                </li>
                <li className="flex items-center gap-2">
                  <span>&#10003;</span> 수료증 발급
                </li>
              </ul>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition">
                무료 체험 시작
              </button>
            </div>

            {/* Team */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">팀</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold text-gray-900">&#8361;39,000</span>
                <span className="text-gray-500 text-sm">/인/월</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 프로 플랜 전체 포함
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 팀 대시보드
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 관리자 기능
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">&#10003;</span> 전담 매니저
                </li>
              </ul>
              <button className="w-full py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition">
                문의하기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold">
            지금 바로 시작하세요
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            15,000명의 수강생이 선택한 코드캠프.
            <br />
            첫 달 무료로 체험해 보세요.
          </p>
          <button className="mt-8 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition shadow-lg">
            무료로 시작하기
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="text-xl font-bold text-white mb-4">
                <span className="text-blue-400">&lt;</span>CodeCamp
                <span className="text-blue-400">/&gt;</span>
              </div>
              <p className="text-sm leading-relaxed">
                실무 중심의 온라인 코딩 교육 플랫폼.
                <br />
                코딩, 제대로 배우자.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">과정</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">프론트엔드</a></li>
                <li><a href="#" className="hover:text-white transition">백엔드</a></li>
                <li><a href="#" className="hover:text-white transition">풀스택</a></li>
                <li><a href="#" className="hover:text-white transition">AI / ML</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">회사</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">소개</a></li>
                <li><a href="#" className="hover:text-white transition">채용</a></li>
                <li><a href="#" className="hover:text-white transition">블로그</a></li>
                <li><a href="#" className="hover:text-white transition">문의</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">지원</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">자주 묻는 질문</a></li>
                <li><a href="#" className="hover:text-white transition">이용약관</a></li>
                <li><a href="#" className="hover:text-white transition">개인정보처리방침</a></li>
                <li><a href="#" className="hover:text-white transition">환불 정책</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-sm">
            &copy; 2026 CodeCamp. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
