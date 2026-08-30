import styled, { createGlobalStyle } from "styled-components";
import headerLogo from "./images/header_logo.png";
import connpassLogo from "./images/logo-connpass.png";
import githubLogo from "./images/logo-github.png";
import linkedInLogo from "./images/logo-linkedin.png";
import lumaLogo from "./images/logo-luma.png";
import noteLogo from "./images/logo-note.png";
import qiitaLogo from "./images/logo-qiita.png";
import speakerDeckLogo from "./images/logo-speakerdeck.png";
import youtrustLogo from "./images/logo-youtrust.png";
import xLogo from "./images/logo-x.png";
import zennLogo from "./images/logo-zenn.svg";

const baseUrl = import.meta.env.BASE_URL;
const profileImage = `${baseUrl}bali_cat.jpg`;

const profile = {
  name: "Osamu Ishiyama",
  birth: "2000/02/04",
  address: "Tokyo/Japan",
  job: "Software Engineer / AI Engineer / Human Resources",
};

const links = [
  { label: "GitHub", href: "https://github.com/Ishige99", image: githubLogo },
  { label: "X", href: "https://x.com/__osamuchan", image: xLogo },
  { label: "Qiita", href: "https://qiita.com/osamu_0", image: qiitaLogo },
  { label: "Zenn", href: "https://zenn.dev/iosamu", image: zennLogo },
  { label: "note", href: "https://note.com/0sam", image: noteLogo },
  { label: "Speaker Deck", href: "https://speakerdeck.com/osamu_000", image: speakerDeckLogo },
  { label: "connpass", href: "https://connpass.com/user/iosamu/", image: connpassLogo },
  { label: "Luma", href: "https://luma.com/user/osamu", image: lumaLogo },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/osamu-ishiyama-a0331029b/",
    image: linkedInLogo,
  },
  { label: "YOUTRUST", href: "https://youtrust.jp/users/iosamu", image: youtrustLogo },
] as const;

const careers = [
  {
    start: "2025.10",
    end: null,
    company: "nocall株式会社",
    role: "AI Engineer / Human Resources",
  },
  {
    start: "2024.04",
    end: "2025.10",
    company: "株式会社ドクターズプライム",
    role: "Software Engineer / Human Resources",
  },
  {
    start: "2022.04",
    end: "2024.03",
    company: "株式会社TWO",
    role: "Backend Engineer / Corporate IT",
  },
  {
    start: "2021.06",
    end: "2022.03",
    company: "株式会社TWO",
    role: "Backend Engineer (Intern)",
  },
  {
    start: "2018.04",
    end: "2022.03",
    company: "国士舘大学",
    role: "経営学部 / 学業優秀奨学生",
  },
] as const;

const formatDuration = (start: string, end: string | null) => {
  if (!end) return null;

  const [startYear, startMonth] = start.split(".").map(Number);
  const [endYear, endMonth] = end.split(".").map(Number);
  const totalMonths = (endYear - startYear) * 12 + endMonth - startMonth + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) return `${months}m`;
  if (months === 0) return `${years}y`;
  return `${years}y ${months}m`;
};

const ProfilePage = () => (
  <PageSection id="profile">
    <PageTitle>Profile</PageTitle>
    <ProfileBody>
      <ProfileList>
        <div>
          <dt>Name</dt>
          <dd>{profile.name}</dd>
        </div>
        <div>
          <dt>Birth</dt>
          <dd>{profile.birth}</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>{profile.address}</dd>
        </div>
        <div>
          <dt>Job</dt>
          <dd>{profile.job}</dd>
        </div>
      </ProfileList>
      <ProfileImage src={profileImage} alt="バリ島で寝そべる猫" />
    </ProfileBody>
  </PageSection>
);

const CareerPage = () => (
  <PageSection id="career">
    <PageTitle>Career</PageTitle>
    <CareerList>
      {careers.map((career) => (
        <li key={`${career.start}-${career.company}-${career.role}`}>
          <time>
            {career.start} — {career.end ?? "Present"}
            {career.end && <span>{formatDuration(career.start, career.end)}</span>}
          </time>
          <div>
            <h2>{career.company}</h2>
            <p>{career.role}</p>
          </div>
        </li>
      ))}
    </CareerList>
  </PageSection>
);

const LinkPage = () => (
  <LinksSection id="links">
    <PageTitle>Links</PageTitle>
    <LinkList>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
          <LinkLogo src={link.image} alt="" />
        </a>
      ))}
    </LinkList>
  </LinksSection>
);

export const App = () => (
  <>
    <GlobalStyle />
    <Page>
      <Main>
        <ProfilePage />
        <LinkPage />
        <CareerPage />
      </Main>

      <Footer>
        <FooterMark src={headerLogo} alt="" />
        <span>© {new Date().getFullYear()} Osamu Ishiyama</span>
      </Footer>
    </Page>
  </>
);

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }

  html { background: #f3f1ec; }

  body {
    min-width: 320px;
    margin: 0;
    color: #111111;
    background: #f3f1ec;
    font-family: Arial, "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif;
  }

  a { color: inherit; }
`;

const Page = styled.div`
  width: min(960px, calc(100% - 48px));
  min-height: 100vh;
  margin: 0 auto;
  padding-top: 28px;
  display: flex;
  flex-direction: column;

  @media (max-width: 600px) {
    width: calc(100% - 24px);
    padding-top: 12px;
  }
`;

const Main = styled.main`
  flex: 1;
`;

const PageSection = styled.section`
  padding: 60px 0;
  scroll-margin-top: 20px;

  @media (max-width: 600px) {
    padding: 48px 0;
  }
`;

const LinksSection = styled(PageSection)`
`;

const PageTitle = styled.h1`
  margin: 0 0 38px;
  text-align: center;
  font-size: 32px;
  font-weight: 700;
`;

const ProfileBody = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 1fr) minmax(280px, 360px);
  grid-template-areas: "info photo";
  align-items: center;
  gap: clamp(42px, 7vw, 72px);

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "photo"
      "info";
  }
`;

const ProfileImage = styled.img`
  grid-area: photo;
  display: block;
  width: min(360px, 100%);
  aspect-ratio: 1;
  justify-self: end;
  object-fit: cover;
  object-position: center;
  border-radius: 24px;

  @media (max-width: 720px) {
    width: min(320px, 100%);
    justify-self: center;
    border-radius: 20px;
  }
`;

const ProfileList = styled.dl`
  grid-area: info;
  width: 100%;
  margin: 0;

  div {
    display: grid;
    grid-template-columns: 88px 1fr;
    align-items: baseline;
    gap: 16px;
    padding: 13px 0;
  }

  dt {
    color: #777777;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  dd {
    margin: 0;
    font-size: 17px;
    line-height: 1.5;
  }
`;

const LinkList = styled.div`
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 24px;

  a {
    width: 64px;
    height: 64px;
    display: grid;
    place-items: center;
    text-decoration: none;
    transition: opacity 150ms ease, transform 150ms ease;
  }

  a:hover,
  a:focus-visible {
    opacity: 0.72;
    transform: scale(1.08);
  }

  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: repeat(3, 64px);
    gap: 24px 28px;

    a {
      width: 64px;
      height: 64px;
    }

    a:last-child:nth-child(3n + 1) {
      grid-column: 2;
    }
  }
`;

const CareerList = styled.ol`
  width: min(720px, 100%);
  margin: 0 auto;
  padding: 0;
  display: grid;
  gap: 26px;
  list-style: none;

  li {
    display: grid;
    grid-template-columns: 170px 1fr;
    gap: 28px;
    padding: 0;
  }

  time {
    padding-top: 3px;
    color: #777777;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.02em;

    span {
      display: block;
      margin-top: 5px;
      color: #999999;
      font-size: 12px;
      font-weight: 400;
    }
  }

  h2 {
    margin: 0 0 6px;
    font-size: 18px;
    line-height: 1.4;
  }

  p {
    margin: 0;
    color: #555555;
    font-size: 15px;
    line-height: 1.6;
  }

  @media (max-width: 600px) {
    li {
      grid-template-columns: 1fr;
      gap: 8px;
      padding: 0;
    }

    time { padding-top: 0; }
  }
`;

const LinkLogo = styled.img`
  display: block;
  width: 58px;
  height: 58px;
  object-fit: contain;

  @media (max-width: 600px) {
    width: 52px;
    height: 52px;
  }
`;

const Footer = styled.footer`
  padding: 32px 0 38px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: #aaaaaa;
  text-align: center;
`;

const FooterMark = styled.img`
  display: block;
  width: 56px;
  height: 56px;
  object-fit: contain;
`;
