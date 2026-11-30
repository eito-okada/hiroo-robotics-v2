import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FadeIn from "../components/FadeIn";
import NewsCard from "../components/NewsCard/NewsCard";
import TEAM_DATA from "../assets/teamData.json";
import { ACTIVITY_NEWS } from "../assets/newsData";
import { asset } from "../lib/asset";
import "./About.css";
import { usePageMeta } from "../lib/usePageMeta";

const ACTIVITY_PHOTOS = [
    { src: "activityAssembly.jpg", caption: "ロボットの組み立て", position: "center" },
    { src: "activityWiring.jpg", caption: "配線・電装", position: "center" },
    { src: "activityAutoTest.jpg", caption: "自律走行のテスト", position: "center 62%" },
];

const TEAM_PROFILE = [
    ["チーム番号", "#32682"],
    ["設立", "2025年5月"],
    ["所在地", "広尾学園中学校・高等学校"],
    ["活動内容", "FIRST Tech Challenge への参加"],
];

const DEPT_DUTIES = {
    soft: "プログラミング（Java）／自律走行・遠隔操作プログラムの開発／ウェブサイト作成",
    hard: "ロボットの設計・製作（CAD）／組み立て／部品等の確保",
    pr: "イベント開催／SNS運用（Instagram・X・note）／ウェブサイト作成／資金調達・管理",
};

interface TeamMember {
    id: number;
    name: string;
    title?: string;
    bio: string;
    imageUrl: string;
    team: string;
}

const TeamCard: React.FC<{ member: TeamMember }> = ({ member }) => (
    <div className="team-card">
        <img
            src={asset(member.imageUrl)}
            alt={`Profile of ${member.name}`}
            className="profile-image"
            onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = asset("placeholder.jpg");
            }}
        />
        <div className="card-info">
            <div className="name-title-wrapper">
                <h3 className="name">{member.name}</h3>
                {member.title && <p className="role">{member.title}</p>}
            </div>
            {member.bio && <p className="bio">{member.bio}</p>}
        </div>
    </div>
);

export default function About() {
    usePageMeta(
        "チームについて | Hiroo Robotics",
        "Hiroo Robotics のチーム紹介。活動内容、大会での実績やイベント出展などの活動実績、ソフト・ハード・財務PRの各部門のメンバーを紹介します。"
    );

    const members = TEAM_DATA as TeamMember[];

    const leader = members
        .filter((m) => m.team === "Leader")
        .sort((a, b) => a.id - b.id);

    const swMembers = members
        .filter((m) => m.team === "soft")
        .sort((a, b) => a.id - b.id);

    const hwMembers = members
        .filter((m) => m.team === "hard")
        .sort((a, b) => a.id - b.id);

    const prMembers = members
        .filter((m) => m.team === "PR")
        .sort((a, b) => a.id - b.id);

    return (
        <>
            <Header />
            <div className="teamBanner topBanner">
                <FadeIn delayMs={0}>
                    <h1 className="bannerTitle">ABOUT US</h1>
                </FadeIn>
                <FadeIn delayMs={300}>
                    <h2 className="bannerSub">チームについて</h2>
                </FadeIn>
            </div>

            <div className="fullWidthContainer">
                <div className="introGrid">
                    <div className="introText">
                        <h3 className="heading">Who We Are</h3>
                        <h3 className="subHeading">チームについて</h3>
                        <p>
                            <strong>Hiroo Robotics </strong>
                            は広尾学園中学校・高等学校に在籍する生徒で構成された、
                            <strong>発足2年目</strong>のFTCチームです。
                            <strong>開発メンバー</strong>
                            は機械工学や宇宙工学など主にSTEM分野に、
                            <strong>マーケティングメンバー</strong>
                            は経営やビジネスなどへの興味と情熱が強いメンバーが集まっており、生徒が主体となって活動しています。メンバー全員が
                            <strong>英語が堪能</strong>
                            であり、多くのメンバーが国際的なバックグラウンドを持っています。
                        </p>
                        <p>
                            我々は毎シーズン更新されるルールに基づき、ロボットの
                            <strong>アイデア立案</strong>から
                            <strong>CAD設計</strong>、<strong>試作</strong>、
                            <strong>組み立て</strong>、<strong>配線</strong>
                            までを一貫して行います。世界レベルの競技に参加することで困難に直面した際の対応力や創造性、そして人間的成長を促します。多様なバックグラウンドを持つメンバー、興味を突き詰めるためにできたチームです！
                        </p>
                    </div>
                    <div className="missionBox">
                        <h4 className="missionLabel">OUR MISSION</h4>
                        <ol className="missionList">
                            <li>
                                FTC 世界大会への進出、そして<strong>優勝</strong>
                            </li>
                            <li>
                                国内の他の高校生に向けた
                                <strong>FTCの認知度を上げる</strong>こと
                            </li>
                            <li>次世代メンバーの育成</li>
                        </ol>

                        <h4 className="missionLabel profileLabel">TEAM PROFILE</h4>
                        <dl className="profileList">
                            {TEAM_PROFILE.map(([k, v]) => (
                                <div key={k}>
                                    <dt>{k}</dt>
                                    <dd>{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>

            <div className="fullWidthContainer altBack">
                <h3 className="heading">What We Do</h3>
                <h3 className="subHeading">活動内容</h3>
                <div className="activityPhotos">
                    {ACTIVITY_PHOTOS.map((photo) => (
                        <figure key={photo.src} className="activityPhoto">
                            <img
                                src={asset(photo.src)}
                                alt={photo.caption}
                                loading="lazy"
                                style={{ objectPosition: photo.position }}
                            />
                            <figcaption>{photo.caption}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="activityGrid">
                    <div className="activityItem">
                        <span className="activityNum">01</span>
                        <h4 className="activityTitle">ロボット設計・制作</h4>
                        <p>
                            Autodesk Fusion を使った CAD 設計から、部品の加工・組み立て・配線までをメンバー自身の手で行います。試作とテストを繰り返し、シーズンのルールに最適化したロボットを仕上げます。
                        </p>
                    </div>
                    <div className="activityItem">
                        <span className="activityNum">02</span>
                        <h4 className="activityTitle">プログラミング</h4>
                        <p>
                            Java を用いて、センサーで自己位置を把握しながら動く自律走行（Auto）と、ドライバーが操縦する TeleOp の両方の制御プログラムを開発しています。
                        </p>
                    </div>
                    <div className="activityItem">
                        <span className="activityNum">03</span>
                        <h4 className="activityTitle">アウトリーチ・広報</h4>
                        <p>
                            X・Instagram・note を通じて活動の様子を発信し、FTC の認知度向上に取り組んでいます。スポンサー企業の皆様との連携や資金調達も担当します。
                        </p>
                    </div>
                    <div className="activityItem">
                        <span className="activityNum">04</span>
                        <h4 className="activityTitle">戦略立案</h4>
                        <p>
                            毎年更新される競技ルールを徹底的に分析し、シーズンのロボットの方針を決定します。自律走行と遠隔操作のそれぞれのフェーズでの立ち回りやなども考案します。
                        </p>
                    </div>
                    <div className="activityItem">
                        <span className="activityNum">05</span>
                        <h4 className="activityTitle">イベント運営</h4>
                        <p>
                            国内の FTC チームを招いた練習試合の企画・運営や、オープンキャンパス・iUtopia などのイベントでの講演・ロボット操縦体験会を通じて、ロボコンと STEM 教育の楽しさを広めています。
                        </p>
                    </div>
                </div>
            </div>

            <div className="fullWidthContainer">
                <h3 className="heading">Activities &amp; Results</h3>
                <h3 className="subHeading">活動実績</h3>
                <p className="membersIntro activitiesIntro">
                    大会での実績や、イベント出展・練習試合の主催など、これまでの活動をご紹介します。
                </p>
                <div className="activityCards">
                    {ACTIVITY_NEWS.map((item) => (
                        <NewsCard key={item.id} item={item} layout="card" />
                    ))}
                </div>
                <div className="activityCardsMore">
                    <Link to="/news">すべてのお知らせを見る →</Link>
                </div>
            </div>

            <div className="fullWidthContainer altBack">
                <h3 className="heading">Team Members</h3>
                <h3 className="subHeading">チームメンバー</h3>
                <p className="membersIntro">
                    チーム内で<strong>開発部門</strong>と<strong>財務PR</strong>
                    の2つの分掌に分かれています。
                </p>

                <p className="deptGroupLabel">リーダー</p>
                <div className="deptGrid">
                    {leader.map((member) => (
                        <TeamCard key={member.id} member={member} />
                    ))}
                </div>

                <p className="deptGroupLabel">開発部門</p>
                <p className="deptLabel">ソフト</p>
                <p className="deptDuties">{DEPT_DUTIES.soft}</p>
                <div className="deptGrid">
                    {swMembers.map((member) => (
                        <TeamCard key={member.id} member={member} />
                    ))}
                </div>
                <p className="deptLabel">ハード</p>
                <p className="deptDuties">{DEPT_DUTIES.hard}</p>
                <div className="deptGrid">
                    {hwMembers.map((member) => (
                        <TeamCard key={member.id} member={member} />
                    ))}
                </div>
                <p className="deptGroupLabel">財務PR</p>
                <p className="deptDuties">{DEPT_DUTIES.pr}</p>
                <div className="deptGrid">
                    {prMembers.map((member) => (
                        <TeamCard key={member.id} member={member} />
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
}
