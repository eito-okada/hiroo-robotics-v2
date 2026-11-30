import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FadeIn from "../components/FadeIn";
import CopyButton from "../components/CopyButton";
import { asset } from "../lib/asset";
import { SNS_LINKS } from "../lib/sns";
import "./About.css";
import "./Contact.css";
import { usePageMeta } from "../lib/usePageMeta";

// Set this to the team's public inquiry address to show an email card
// (with "copy address" and "send mail" actions). Leave empty to offer SNS DMs only.
const CONTACT_EMAIL = "hirooftc@gmail.com";

const CHANNEL_ACTIONS: Record<string, string> = {
    X: "DMを送る",
    Instagram: "DMを送る",
    note: "記事を読む",
};

const INQUIRY_TYPES = [
    {
        title: "スポンサー・ご支援",
        desc: "活動資金のご支援や、技術・製品・施設などのリソースのご提供についてのご相談。スポンサープランの詳細は資料にてご案内しますので、お気軽にお問い合わせください。",
    },
    {
        title: "取材・メディア掲載",
        desc: "チームや FTC についての取材、記事・番組への掲載のご依頼。",
    },
    {
        title: "イベント出展・体験会",
        desc: "ロボット操縦体験会や講演、STEM 教育イベントへの出展のご依頼。これまでにオープンキャンパスや iUtopia などで実施しています。",
    },
    {
        title: "チームへの参加",
        desc: "広尾学園の生徒で、ロボット製作・プログラミング・広報などに興味がある方はお気軽にご連絡ください。",
    },
];

export default function Contact() {
    usePageMeta(
        "お問い合わせ | Hiroo Robotics",
        "Hiroo Robotics へのお問い合わせ。スポンサー・ご支援、取材、イベント出展、チームへの参加のご相談を受け付けています。"
    );

    return (
        <>
            <Header />
            <div className="contactBanner topBanner">
                <FadeIn delayMs={0}>
                    <h1 className="bannerTitle">CONTACT</h1>
                </FadeIn>
                <FadeIn delayMs={300}>
                    <h2 className="bannerSub">お問い合わせ</h2>
                </FadeIn>
            </div>

            <div className="fullWidthContainer">
                <h3 className="heading">Get in Touch</h3>
                <h3 className="subHeading">お問い合わせ方法</h3>
                <p className="contactIntro">
                    Hiroo Robotics へのお問い合わせは、
                    {CONTACT_EMAIL ? "メールまたは各 SNS" : "各 SNS"}
                    のダイレクトメッセージにて受け付けています。内容を確認のうえ、メンバーより順次ご返信いたします。
                </p>

                <div className="channelGrid">
                    {CONTACT_EMAIL && (
                        <div className="channelCard channelCard--email">
                            <span
                                className="channelIcon channelIconMail"
                                aria-hidden="true"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="14"
                                        rx="2"
                                    />
                                    <path d="M3 7l9 6 9-6" />
                                </svg>
                            </span>
                            <span className="channelName">Email</span>
                            <span className="channelHandle">
                                {CONTACT_EMAIL}
                            </span>
                            <div className="channelActions">
                                <CopyButton
                                    text={CONTACT_EMAIL}
                                    className="copyButton"
                                />
                                <a
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className="channelAction"
                                >
                                    メールを送る →
                                </a>
                            </div>
                        </div>
                    )}
                    {SNS_LINKS.map((sns) => (
                        <a
                            key={sns.name}
                            href={sns.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="channelCard"
                        >
                            <img
                                className="channelIcon"
                                src={asset(sns.icon)}
                                alt=""
                            />
                            <span className="channelName">{sns.name}</span>
                            <span className="channelHandle">{sns.handle}</span>
                            <span className="channelAction">
                                {CHANNEL_ACTIONS[sns.name]} →
                            </span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="fullWidthContainer altBack">
                <h3 className="heading">Inquiries</h3>
                <h3 className="subHeading">こんなご相談をお待ちしています</h3>
                <div className="activityGrid inquiryGrid">
                    {INQUIRY_TYPES.map((item, i) => (
                        <div key={item.title} className="activityItem">
                            <span className="activityNum">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h4 className="activityTitle">{item.title}</h4>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="fullWidthContainer contactSponsor" id="sponsor">
                <h3 className="heading">Support Our Challenge</h3>
                <h3 className="subHeading">スポンサーの皆様へ</h3>
                <p className="contactSponsorBody">
                    私たちの挑戦は、単なる大会参加ではなく、未来を担う人材の育成と地域・社会への還元を目的としています。貴社のご支援が、この挑戦を実現する大きな原動力となります。ともに次世代のエンジニアとリーダーを育てるパートナーとして、ぜひお力添えをお願い申し上げます。
                </p>
            </div>
            <Footer />
        </>
    );
}
