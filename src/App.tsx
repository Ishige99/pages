import styled, { createGlobalStyle } from "styled-components";

const catAvatar = `${import.meta.env.BASE_URL}cat-avatar.webp`;

const projects = [
  {
    index: "01",
    title: "Terraform Practice Lab",
    description:
      "Terraform の基礎から実務運用までを、ブラウザ上の安全なシミュレーターで学べるインタラクティブ教材。",
    meta: "TypeScript · React · Terraform",
    href: "https://github.com/Ishige99/practice-terraform",
    accent: "green",
  },
  {
    index: "02",
    title: "Sample Tetris",
    description:
      "スコア、レベル、次のピース表示まで備えた、Go 製のターミナル Tetris。",
    meta: "Go · Terminal UI",
    href: "https://github.com/Ishige99/sample-tetris",
    accent: "terracotta",
  },
  {
    index: "03",
    title: "Ebiten Snake Game",
    description:
      "Ebitengine を使って実装した Snake Game。ゲームループと描画の小さな実験。",
    meta: "Go · Ebitengine",
    href: "https://github.com/Ishige99/ebiten-snake-game",
    accent: "yellow",
  },
] as const;

const socialLinks = [
  { label: "GitHub", handle: "Ishige99", href: "https://github.com/Ishige99" },
  { label: "X", handle: "@__osamuchan", href: "https://x.com/__osamuchan" },
  { label: "Qiita", handle: "@osamu_0", href: "https://qiita.com/osamu_0" },
  {
    label: "LinkedIn",
    handle: "Osamu Ishiyama",
    href: "https://www.linkedin.com/in/osamu-ishiyama-a0331029b/",
  },
  {
    label: "YOUTRUST",
    handle: "Osamu Ishiyama",
    href: "https://youtrust.jp/users/iosamu",
  },
  {
    label: "Wantedly",
    handle: "Osamu Ishiyama",
    href: "https://sg.wantedly.com/id/osamu_ishiyama_c",
  },
] as const;

export const App = () => (
  <>
    <GlobalStyle />
    <Page>
      <Header>
        <Brand href="#top" aria-label="ページ上部へ戻る">
          <BrandImage src={catAvatar} alt="" />
          <BrandText>
            <strong>Osamu Ishiyama</strong>
            <span>Software Engineer / AI Engineer</span>
          </BrandText>
        </Brand>
        <Nav aria-label="メインナビゲーション">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#notes">Notes</a>
          <a href="#links">Links</a>
        </Nav>
      </Header>

      <main id="top">
        <Hero>
          <HeroCopy>
            <Eyebrow>
              <StatusDot /> Tokyo, Japan · 2026
            </Eyebrow>
            <h1>
              Software, AI,
              <br />
              and <em>better ways</em>
              <br />
              of working.
            </h1>
            <Lead>
              東京を拠点に、nocall で Software Engineer / AI Engineer
              として、音声 AI プロダクトや業務を支える仕組みをつくっています。
            </Lead>
            <HeroActions>
              <PrimaryLink href="#work">View selected work <span>↓</span></PrimaryLink>
              <TextLink href="https://github.com/Ishige99" target="_blank" rel="noreferrer">
                GitHub <span>↗</span>
              </TextLink>
            </HeroActions>
          </HeroCopy>

          <PortraitWrap>
            <PortraitFrame>
              <Portrait src={catAvatar} alt="石の台座に寄りかかってくつろぐキジトラ猫のイラスト" />
              <CatNote>
                <span>OFF DUTY</span>
                <strong>Still curious.</strong>
              </CatNote>
            </PortraitFrame>
            <PortraitCaption>
              <span>Current mood</span>
              <strong>Observe, automate, nap.</strong>
            </PortraitCaption>
          </PortraitWrap>
        </Hero>

        <Section id="about">
          <SectionHeading>
            <SectionNumber>01</SectionNumber>
            <h2>About</h2>
          </SectionHeading>
          <AboutGrid>
            <AboutStatement>
              <p>
                曖昧で手作業の多い現場を観察して、
                <mark>小さく、頼れるソフトウェア</mark>に変えていくのが好きです。
              </p>
            </AboutStatement>
            <AboutDetails>
              <p>
                プロダクト開発から社内オペレーションまで、AI とソフトウェアが人の仕事を自然に
                支える形を探しています。コードを書くことと同じくらい、仕組みを整えることにも関心があります。
              </p>
              <RoleCard>
                <RoleTopline>
                  <span>NOW</span>
                  <time>2025 — PRESENT</time>
                </RoleTopline>
                <h3>Software Engineer / AI Engineer</h3>
                <p>nocall株式会社 · Tokyo</p>
              </RoleCard>
              <FocusList aria-label="主な関心領域">
                {[
                  "Voice AI",
                  "Backend systems",
                  "Automation",
                  "Developer experience",
                  "Go",
                  "TypeScript",
                ].map((focus) => <li key={focus}>{focus}</li>)}
              </FocusList>
            </AboutDetails>
          </AboutGrid>
        </Section>

        <Section id="work">
          <SectionHeading>
            <SectionNumber>02</SectionNumber>
            <h2>Selected work</h2>
            <SectionAside>Public experiments & projects</SectionAside>
          </SectionHeading>
          <ProjectGrid>
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                $accent={project.accent}
              >
                <ProjectTopline>
                  <span>{project.index}</span>
                  <span aria-hidden="true">↗</span>
                </ProjectTopline>
                <ProjectBody>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </ProjectBody>
                <ProjectMeta>{project.meta}</ProjectMeta>
              </ProjectCard>
            ))}
          </ProjectGrid>
        </Section>

        <Section id="notes">
          <SectionHeading>
            <SectionNumber>03</SectionNumber>
            <h2>Notes</h2>
            <SectionAside>Things I learned out loud</SectionAside>
          </SectionHeading>
          <NotesList>
            <NoteLink
              href="https://qiita.com/osamu_0/items/db1edf227ee51354be57"
              target="_blank"
              rel="noreferrer"
            >
              <NoteDate>2025.08.19</NoteDate>
              <NoteTitle>ffmpegについて</NoteTitle>
              <NoteTag>FFMPEG</NoteTag>
              <span aria-hidden="true">↗</span>
            </NoteLink>
            <NoteLink
              href="https://qiita.com/osamu_0/items/3692eee83ac2aafe4eb5"
              target="_blank"
              rel="noreferrer"
            >
              <NoteDate>2024.04.07</NoteDate>
              <NoteTitle>ターミナル起動時に自動でコマンドを実行する</NoteTitle>
              <NoteTag>SHELL</NoteTag>
              <span aria-hidden="true">↗</span>
            </NoteLink>
            <AllNotesLink href="https://qiita.com/osamu_0" target="_blank" rel="noreferrer">
              Read all notes on Qiita <span>↗</span>
            </AllNotesLink>
          </NotesList>
        </Section>

        <Section id="links">
          <SectionHeading>
            <SectionNumber>04</SectionNumber>
            <h2>Find me online</h2>
          </SectionHeading>
          <LinksGrid>
            {socialLinks.map((link) => (
              <SocialLink key={link.label} href={link.href} target="_blank" rel="noreferrer">
                <span>{link.label}</span>
                <strong>{link.handle}</strong>
                <i aria-hidden="true">↗</i>
              </SocialLink>
            ))}
          </LinksGrid>
        </Section>
      </main>

      <Footer>
        <Brand href="#top">
          <FooterCat src={catAvatar} alt="" />
          <BrandText>
            <strong>Osamu Ishiyama</strong>
            <span>Tokyo, Japan</span>
          </BrandText>
        </Brand>
        <FooterCopy>© {new Date().getFullYear()} · Built with curiosity and a cat.</FooterCopy>
      </Footer>
    </Page>
  </>
);

const GlobalStyle = createGlobalStyle`
  :root {
    color: #1d211c;
    background: #f4efe5;
    font-family: "Avenir Next", "Hiragino Sans", "Yu Gothic", sans-serif;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    --ink: #1d211c;
    --paper: #f4efe5;
    --cream: #fffaf0;
    --green: #183d31;
    --terracotta: #c95f3d;
    --yellow: #e7b84d;
    --line: rgba(29, 33, 28, 0.2);
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; min-width: 320px; }
  body, button, a { -webkit-font-smoothing: antialiased; }
  a { color: inherit; }
  ::selection { color: var(--paper); background: var(--green); }
`;

const Page = styled.div`
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;

  @media (max-width: 640px) {
    width: min(100% - 28px, 1180px);
  }
`;

const Header = styled.header`
  min-height: 104px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  border-bottom: 1px solid var(--line);

  @media (max-width: 760px) {
    min-height: 84px;
  }
`;

const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 13px;
  text-decoration: none;
`;

const BrandImage = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--ink);
`;

const BrandText = styled.span`
  display: grid;
  gap: 2px;

  strong { font-size: 14px; letter-spacing: -0.01em; }
  span { font: 11px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; color: #67685f; }

  @media (max-width: 520px) {
    span { display: none; }
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(18px, 3vw, 38px);

  a {
    position: relative;
    text-decoration: none;
    font: 600 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    letter-spacing: 0.04em;
  }

  a::after {
    content: "";
    position: absolute;
    left: 0;
    right: 100%;
    bottom: -7px;
    height: 2px;
    background: var(--terracotta);
    transition: right 180ms ease;
  }

  a:hover::after, a:focus-visible::after { right: 0; }

  @media (max-width: 760px) {
    a:nth-child(-n + 2) { display: none; }
  }
`;

const Hero = styled.section`
  min-height: 690px;
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  align-items: center;
  gap: clamp(42px, 7vw, 100px);
  padding: 72px 0 92px;

  @media (max-width: 840px) {
    grid-template-columns: 1fr;
    padding-top: 56px;
  }
`;

const HeroCopy = styled.div`
  h1 {
    margin: 22px 0 28px;
    font: 500 clamp(48px, 7vw, 88px)/0.98 Georgia, "Times New Roman", serif;
    letter-spacing: -0.055em;
  }

  em {
    color: var(--terracotta);
    font-weight: 400;
  }
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3b815d;
  box-shadow: 0 0 0 4px rgba(59, 129, 93, 0.14);
`;

const Lead = styled.p`
  max-width: 610px;
  margin: 0;
  color: #505349;
  font-size: clamp(15px, 1.8vw, 18px);
  line-height: 1.9;
`;

const HeroActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 28px;
  margin-top: 38px;
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 26px;
  padding: 15px 18px;
  background: var(--green);
  color: #fffaf0;
  text-decoration: none;
  font: 700 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  border: 1px solid var(--green);
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover { transform: translateY(-3px); box-shadow: 5px 5px 0 var(--yellow); }
`;

const TextLink = styled.a`
  display: inline-flex;
  gap: 8px;
  text-underline-offset: 5px;
  font: 700 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
`;

const PortraitWrap = styled.div`
  width: min(100%, 440px);
  justify-self: end;

  @media (max-width: 840px) {
    width: min(88%, 470px);
    justify-self: center;
  }
`;

const PortraitFrame = styled.div`
  position: relative;
  padding: 14px;
  background: var(--yellow);
  border: 1px solid var(--ink);
  transform: rotate(2deg);
  box-shadow: 12px 14px 0 var(--green);
`;

const Portrait = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border: 1px solid var(--ink);
`;

const CatNote = styled.div`
  position: absolute;
  right: -26px;
  bottom: 30px;
  width: 138px;
  padding: 13px 14px;
  display: grid;
  gap: 5px;
  background: var(--cream);
  border: 1px solid var(--ink);
  transform: rotate(-5deg);

  span { font: 700 9px/1 ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--terracotta); letter-spacing: 0.13em; }
  strong { font: 600 15px/1.2 Georgia, serif; }
`;

const PortraitCaption = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-top: 26px;
  padding: 0 4px;
  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;

  span { color: #77786f; }
`;

const Section = styled.section`
  padding: 96px 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 24px;

  @media (max-width: 640px) { padding: 70px 0; }
`;

const SectionHeading = styled.div`
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin-bottom: 56px;

  h2 {
    margin: 0;
    font: 500 clamp(34px, 4vw, 54px)/1 Georgia, "Times New Roman", serif;
    letter-spacing: -0.035em;
  }

  @media (max-width: 640px) { margin-bottom: 38px; }
`;

const SectionNumber = styled.span`
  color: var(--terracotta);
  font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
`;

const SectionAside = styled.span`
  margin-left: auto;
  color: #77786f;
  font: 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.09em;
  text-transform: uppercase;

  @media (max-width: 640px) { display: none; }
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(48px, 9vw, 120px);

  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;

const AboutStatement = styled.div`
  p {
    margin: 0;
    font: 500 clamp(27px, 3.6vw, 43px)/1.45 Georgia, "Hiragino Mincho ProN", serif;
    letter-spacing: -0.025em;
  }

  mark {
    color: inherit;
    background: linear-gradient(transparent 60%, rgba(231, 184, 77, 0.7) 60%);
  }
`;

const AboutDetails = styled.div`
  > p {
    margin: 0 0 32px;
    color: #505349;
    font-size: 15px;
    line-height: 1.95;
  }
`;

const RoleCard = styled.div`
  padding: 24px;
  border: 1px solid var(--ink);
  background: var(--cream);
  box-shadow: 5px 5px 0 var(--terracotta);

  h3 { margin: 18px 0 7px; font: 600 19px/1.3 Georgia, serif; }
  p { margin: 0; color: #66685e; font-size: 13px; }
`;

const RoleTopline = styled.div`
  display: flex;
  justify-content: space-between;
  color: #75766d;
  font: 700 9px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.1em;

  span { color: var(--terracotta); }
`;

const FocusList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;

  li {
    padding: 9px 11px;
    border: 1px solid var(--line);
    border-radius: 999px;
    font: 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  }
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--ink);
  border-left: 1px solid var(--ink);

  @media (max-width: 820px) { grid-template-columns: 1fr; }
`;

const accentColors = {
  green: "#183d31",
  terracotta: "#c95f3d",
  yellow: "#e7b84d",
};

const ProjectCard = styled.a<{ $accent: keyof typeof accentColors }>`
  min-height: 390px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  background: var(--cream);
  border-right: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  box-shadow: inset 0 -6px 0 ${({ $accent }) => accentColors[$accent]};
  transition: color 180ms ease, background 180ms ease, transform 180ms ease;

  &:hover {
    color: var(--cream);
    background: ${({ $accent }) => accentColors[$accent]};
    transform: translateY(-6px);
  }

  @media (max-width: 820px) { min-height: 300px; }
`;

const ProjectTopline = styled.div`
  display: flex;
  justify-content: space-between;
  font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
`;

const ProjectBody = styled.div`
  margin: auto 0;

  h3 { margin: 0 0 18px; font: 600 clamp(25px, 2.5vw, 34px)/1.06 Georgia, serif; letter-spacing: -0.03em; }
  p { margin: 0; max-width: 31ch; font-size: 13px; line-height: 1.8; }
`;

const ProjectMeta = styled.div`
  font: 700 9px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const NotesList = styled.div`
  border-top: 1px solid var(--ink);
`;

const NoteLink = styled.a`
  display: grid;
  grid-template-columns: 110px 1fr auto 20px;
  align-items: center;
  gap: 20px;
  min-height: 94px;
  padding: 18px 4px;
  text-decoration: none;
  border-bottom: 1px solid var(--line);
  transition: padding 160ms ease, color 160ms ease;

  &:hover { padding-left: 12px; padding-right: 12px; color: var(--terracotta); }

  @media (max-width: 640px) {
    grid-template-columns: 1fr auto;
    gap: 8px 18px;
    padding: 20px 2px;

    > span:last-child { grid-column: 2; grid-row: 1 / 3; }
  }
`;

const NoteDate = styled.time`
  color: #77786f;
  font: 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
`;

const NoteTitle = styled.strong`
  font: 500 clamp(17px, 2vw, 22px)/1.4 Georgia, "Hiragino Mincho ProN", serif;
`;

const NoteTag = styled.span`
  padding: 7px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font: 700 8px/1 ui-monospace, SFMono-Regular, Menlo, monospace;

  @media (max-width: 640px) { display: none; }
`;

const AllNotesLink = styled.a`
  display: inline-flex;
  gap: 8px;
  margin-top: 26px;
  font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-underline-offset: 5px;
`;

const LinksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--ink);
  border-left: 1px solid var(--ink);

  @media (max-width: 760px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const SocialLink = styled.a`
  position: relative;
  min-height: 138px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-decoration: none;
  background: rgba(255, 250, 240, 0.45);
  border-right: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  transition: background 150ms ease, color 150ms ease;

  > span { font: 700 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace; color: #77786f; }
  strong { font: 600 17px/1.3 Georgia, serif; }
  i { position: absolute; right: 20px; top: 18px; font-style: normal; }
  &:hover { color: var(--cream); background: var(--green); }
  &:hover > span { color: var(--yellow); }
`;

const Footer = styled.footer`
  min-height: 150px;
  padding: 36px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  border-top: 1px solid var(--ink);

  @media (max-width: 580px) { align-items: flex-start; flex-direction: column; }
`;

const FooterCat = styled.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 50%;
  border: 1px solid var(--ink);
`;

const FooterCopy = styled.p`
  margin: 0;
  color: #77786f;
  font: 10px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
`;
