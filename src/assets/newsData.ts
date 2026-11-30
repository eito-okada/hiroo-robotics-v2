// お知らせ — newest first. Add new entries at the top.
//   id:        URL slug (/news/<id>); keep it unique, lowercase ASCII
//   date:      "YYYY.MM.DD" (or "YYYY.MM" when the day is unknown)
//   category:  tag shown next to the date. "大会" and "イベント" entries also
//              appear in the 活動実績 section on the チームについて page.
//   summary:   one or two sentences for lists and cards
//   body:      paragraphs on the article page
//   points:    optional headed list on the article page
//   image:     optional file in /public, with alt text and crop position
//   link:      optional external URL shown as a button
export type NewsCategory = "お知らせ" | "note" | "大会" | "イベント";

export interface NewsItem {
    id: string;
    date: string;
    category: NewsCategory;
    title: string;
    summary: string;
    body: string[];
    points?: { heading: string; text: string }[];
    image?: { src: string; alt: string; position?: string };
    link?: { url: string; label: string };
    highlight?: string; // short result label, e.g. "SUSTAIN AWARD 受賞"
}

export const NEWS: NewsItem[] = [
    {
        id: "iutopia-2026",
        date: "2026.11.07",
        category: "イベント",
        title: "「ちょもろー2026」内のフェス【iUtopia】に出展しました",
        summary:
            "東京都立産業貿易センター浜松町館（ポートシティ竹芝）で開催された「ちょもろー2026」の iUtopia にブースを出展し、ロボット操縦体験や競技の紹介を行いました。",
        body: [
            "11月7日（土）・8日（日）にポートシティ竹芝で開催された「ちょもろー2026」の中のフェス【iUtopia】に出展しました。",
            "ブースでは、ロボットの操縦体験や説明などを行いました。",
            "ブースに来てくださった皆さん、本当にありがとうございました！「ロボットってこんなに楽しいんだ」と思ってもらえたなら嬉しいです。これからも活動の様子を発信していくので、応援よろしくお願いします！",
        ],
        points: [
            {
                heading: "ロボット操縦体験",
                text: "たくさんの子どもたちがコントローラーを握って、ロボットを動かしてくれました。",
            },
            {
                heading: "ゲーム説明",
                text: "今シーズンの競技ルールやロボットの動きを、デモを交えながら紹介しました。",
            },
            {
                heading: "ロボコンの面白さを発信",
                text: "ロボットを作るだけじゃなく、資金集めやスポンサーさんとのやりとり、広報まで、チームみんなでプロジェクトを動かしていくのがロボコンの面白さ。そんな部分もお話しさせていただきました。",
            },
        ],
        link: {
            url: "https://www.instagram.com/hiroo_robotics",
            label: "Instagram で見る",
        },
    },
    {
        id: "linoa-open-campus-2026",
        date: "2026.07.19",
        category: "イベント",
        title: "LiNOA 主催「オープンキャンパス」で講演・操縦体験会を行いました",
        summary:
            "株式会社 LiNOA が主催するオープンキャンパスに登壇し、FTC とチームの活動についての講演と、ロボットの操縦体験会を行いました。",
        body: [
            "7月19日（日）、株式会社 LiNOA が主催するオープンキャンパス「知と好奇心が交差する未来の広場」にて、講演とロボットの操縦体験会を行いました。",
            "講演では FIRST Tech Challenge（FTC）という大会やチームの活動について紹介し、操縦体験会では来場者の皆さんに実際にチームのロボットを動かしていただきました。",
            "ご来場いただいた皆さま、そして貴重な機会をくださった LiNOA の皆さま、ありがとうございました。",
        ],
        image: {
            src: "openCampus.jpg",
            alt: "オープンキャンパスで講演するメンバー",
            position: "center 40%",
        },
    },
    {
        id: "ftc-japan-community-scrimmage-2026",
        date: "2026.04.12",
        category: "イベント",
        title: "FTC Japan Community の練習試合を企画・実行しました",
        summary:
            "オフシーズンの活動として、日本国内の他の FTC チームを招いた練習試合を主催しました。",
        body: [
            "25-26 シーズンの公式試合が終了した後のオフシーズンの活動として、FTC Japan Community の練習試合を企画・実行しました。",
            "日本国内の他の FTC チームと実際のフィールドで対戦し、ロボットの改良点を洗い出すとともに、チーム同士の交流を深める機会となりました。",
            "ご参加いただいたチームの皆さま、ありがとうございました。",
        ],
        image: {
            src: "practiceMatch.jpg",
            alt: "練習試合のフィールドとロボットを準備するメンバー",
        },
    },
    {
        id: "korea-robot-championship-2026",
        date: "2026.02",
        category: "大会",
        title: "Korea Robot Championship に出場しました",
        summary:
            "2026年2月に韓国で開催された Korea Robot Championship に出場し、海外のチームと対戦しました。",
        highlight: "韓国大会 出場",
        body: [
            "2026年2月、韓国で開催された Korea Robot Championship に出場しました。",
            "海外のチームと同じフィールドで対戦した経験を、26-27 シーズンのロボット設計やチーム運営に生かしていきます。",
        ],
        image: {
            src: "tournamentPhoto2.jpg",
            alt: "Korea Robot Championship のフィールドに並ぶロボット（右が #32682）",
        },
    },
    {
        id: "sustain-award-2026",
        date: "2026.01.11",
        category: "大会",
        title: "FTC Japan Scrimmage にて SUSTAIN AWARD 受賞・国内3位入賞",
        summary:
            "日本のプレシーズン大会「FTC Japan Scrimmage」で、SUSTAIN AWARD を受賞し、国内3位に入賞しました。",
        highlight: "SUSTAIN AWARD 受賞・国内3位",
        body: [
            "2026年1月11日に開催された日本のプレシーズン大会「FTC Japan Scrimmage」にて、SUSTAIN AWARD を受賞し、国内3位に入賞しました。",
            "発足1年目のシーズンで、競技と審査の両面で結果を残すことができました。応援してくださった皆さま、ありがとうございました。",
        ],
        image: {
            src: "awardCertificate.jpg",
            alt: "FTC Japan Scrimmage の SUSTAIN AWARD 賞状",
        },
    },
    {
        id: "website-launch",
        date: "2025.11.24",
        category: "お知らせ",
        title: "ホームページを開設しました",
        summary: "Hiroo Robotics の公式ホームページを開設しました。",
        body: [
            "Hiroo Robotics の公式ホームページを開設しました。",
            "チームの紹介や FIRST Tech Challenge（FTC）についての解説、活動のお知らせなどを順次掲載していきます。最新の活動の様子は X・Instagram・note でも発信していますので、あわせてご覧ください。",
        ],
    },
    {
        id: "note-ftc-intro",
        date: "2025.11.13",
        category: "note",
        title: "note を更新しました | 未来を設計する高校生たち : FTC への挑戦 〜大会・チーム紹介〜",
        summary: "FTC という大会の仕組みと、Hiroo Robotics のチーム紹介をまとめた記事を公開しました。",
        body: [
            "公式 note に新しい記事を公開しました。FTC という大会の仕組みと、Hiroo Robotics のチーム紹介をまとめています。",
        ],
        link: {
            url: "https://note.com/ftc_32682_hiroo",
            label: "note で読む",
        },
    },
];

export const ACTIVITY_NEWS = NEWS.filter(
    (n) => n.category === "大会" || n.category === "イベント"
);
