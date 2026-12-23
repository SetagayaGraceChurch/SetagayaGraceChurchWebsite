import { type FormEvent, useEffect, useRef, useState } from "react";
import { ChevronDown, Pause, Play } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { InternalLink, SiteLayout } from "./components/SiteChrome";
import { createSermonPlayTracker } from "./lib/sermonAnalytics";
import christianityBibleStudyImg from "../assets/christianity-bible-study.jpg";
import communityChildrenFamilyImg from "../assets/community-children-family.jpg";
import communityChoirImg from "../assets/community-choir.jpg";
import communityFellowshipAfterWorshipImg from "../assets/community-fellowship-after-worship.jpg";
import communityGroupImg from "../assets/community-group.jpg";
import communityNotoServiceImg from "../assets/community-noto-service.jpg";
import communitySectionImg from "../assets/CG.jpg";
import eventCampImg from "../assets/event-camp.jpg";
import eventCampRetreat2026Img from "../assets/event-camp-retreat-2026-05.jpg";
import eventChristmasCandlelight2026Img from "../assets/event-christmas-candlelight-2026.jpg";
import eventEaster2026Img from "../assets/event-easter-2026.jpg";
import eventGraceSchoolImg from "../assets/event-grace-school.jpg";
import eventKidsGospelImg from "../assets/event-kids-gospel.jpg";
import eventKyokaiRanchiImg from "../assets/event-kyokai-ranchi-2026.jpg";
import eventKyokaiRanchiMapImg from "../assets/event-kyokai-ranchi-2026-map.jpg";
import eventLadiesPaintSnackImg from "../assets/event-ladies-paint-snack-2026-06.jpg";
import eventMensBbqImg from "../assets/event-mens-bbq.jpg";
import pastorImg from "../assets/pastor-photo.jpg";
import rembrandtImg from "../assets/rembrandt.jpg";
import welcomeArrivalImg from "../assets/welcome-arrival-church-entrance.jpg";
import welcomeBuildingEntranceImg from "../assets/welcome-building-entrance.jpg";
import welcomeFellowshipGroupImg from "../assets/welcome-fellowship-group.jpg";
import welcomeWorshipCurrentImg from "../assets/welcome-worship-service-current.jpg";
import eventsData, { churchLunchEvent } from "../data/events";
import sermonsData from "../data/generated/sermons.json";
import staffData from "../data/generated/staff.json";

const communityImg = communitySectionImg;
const sermons = sermonsData;
const events = eventsData;
const todayIso = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Tokyo" });
const offsiteWorshipDates = ["2026-12-13", "2026-12-20"].filter((date) => date >= todayIso);
const worshipVenueDateLine = offsiteWorshipDates.length === 2
  ? "12月13日・20日の礼拝は"
  : offsiteWorshipDates.length === 1
    ? "12月20日の礼拝は"
    : "";
const worshipVenueAddress = "東京都世田谷区代沢2-32-2";
const graceSchoolBreakDates = ["2027-01-03", "2027-01-10"].filter((date) => date >= todayIso);
const graceSchoolBreakNotice = graceSchoolBreakDates.length === 2
  ? "1月3日・10日の子どもクラス（グレーススクール）はお休みです。"
  : graceSchoolBreakDates.length === 1
    ? "1月10日の子どもクラス（グレーススクール）はお休みです。"
    : "";
const ongoingEventItems = events.filter((event) => event.eventType === "ongoing");
const datedEventItems = events.filter((event) => event.eventType !== "ongoing");
const compareEventsByDate = (first: { date?: string }, second: { date?: string }) => {
  if (!first.date && !second.date) return 0;
  if (!first.date) return 1;
  if (!second.date) return -1;
  return first.date.localeCompare(second.date);
};
const getEventCurrentUntilDate = (event: { date?: string; endDate?: string }) => event.endDate || event.date || "";
const upcomingEventItems = datedEventItems
  .filter((event) => !event.date || getEventCurrentUntilDate(event) >= todayIso)
  .slice()
  .sort(compareEventsByDate);
const pastEventItems = datedEventItems
  .filter((event) => event.date && getEventCurrentUntilDate(event) < todayIso)
  .slice()
  .sort((first, second) => second.date.localeCompare(first.date));
const hasUpcomingEvents = upcomingEventItems.length > 0;
const hasOngoingEvents = ongoingEventItems.length > 0;
const featuredEvents = upcomingEventItems.filter((event) => event.featured);
const homeEvents = (featuredEvents.length > 0 ? [...featuredEvents, ...ongoingEventItems] : [...upcomingEventItems, ...ongoingEventItems]).slice(0, 3);
const staffMembers = staffData;
const aboutStaffPreview = staffMembers;
const aboutPromoVimeoUrl = "https://player.vimeo.com/video/1230245311?h=19825e7eff";
const beliefsHeroImg = rembrandtImg;
const bibleBookOrder = [
  "創世記",
  "出エジプト記",
  "レビ記",
  "民数記",
  "申命記",
  "ヨシュア記",
  "士師記",
  "ルツ記",
  "サムエル記 第一",
  "サムエル記 第二",
  "列王記 第一",
  "列王記 第二",
  "歴代誌 第一",
  "歴代誌 第二",
  "エズラ記",
  "ネヘミヤ記",
  "エステル記",
  "ヨブ記",
  "詩篇",
  "箴言",
  "伝道者の書",
  "雅歌",
  "イザヤ書",
  "エレミヤ書",
  "哀歌",
  "エゼキエル書",
  "ダニエル書",
  "ホセア書",
  "ヨエル書",
  "アモス書",
  "オバデヤ書",
  "ヨナ書",
  "ミカ書",
  "ナホム書",
  "ハバクク書",
  "ゼパニヤ書",
  "ハガイ書",
  "ゼカリヤ書",
  "マラキ書",
  "マタイの福音書",
  "マルコの福音書",
  "ルカの福音書",
  "ヨハネの福音書",
  "使徒の働き",
  "ローマ人への手紙",
  "コリント人への手紙 第一",
  "コリント人への手紙 第二",
  "ガラテヤ人への手紙",
  "エペソ人への手紙",
  "ピリピ人への手紙",
  "コロサイ人への手紙",
  "テサロニケ人への手紙 第一",
  "テサロニケ人への手紙 第二",
  "テモテへの手紙 第一",
  "テモテへの手紙 第二",
  "テトスへの手紙",
  "ピレモンへの手紙",
  "ヘブル人への手紙",
  "ヤコブの手紙",
  "ペテロの手紙 第一",
  "ペテロの手紙 第二",
  "ヨハネの手紙 第一",
  "ヨハネの手紙 第二",
  "ヨハネの手紙 第三",
  "ユダの手紙",
  "ヨハネの黙示録",
];

const eventImages = {
  camp: eventCampImg,
  "camp-retreat-2026": eventCampRetreat2026Img,
  "christmas-candlelight-2026": eventChristmasCandlelight2026Img,
  easter: eventEaster2026Img,
  "grace-school": eventGraceSchoolImg,
  "kids-gospel": eventKidsGospelImg,
  "kyokai-ranchi-2026": eventKyokaiRanchiImg,
  "ladies-paint-snack": eventLadiesPaintSnackImg,
  "mens-bbq": eventMensBbqImg,
} as const;

type EventImageKey = keyof typeof eventImages;

function getEventImage(event: { imageKey?: string; imageUrl?: string }) {
  if (event.imageKey && event.imageKey in eventImages) {
    return eventImages[event.imageKey as EventImageKey];
  }
  if (event.imageUrl) return event.imageUrl;
  return eventGraceSchoolImg;
}

const welcomePlaceholderImages = {
  arrival: welcomeArrivalImg,
  entrance: welcomeBuildingEntranceImg,
  reception: welcomeFellowshipGroupImg,
  worship: welcomeWorshipCurrentImg,
} as const;

const newLifeBookletCards = [
  {
    page: 1,
    title: "人生について、こんなことを考えたことはありませんか",
    body: [
      "なぜ人は幸せを求めても満たされないのでしょうか",
      "なぜ人間関係はうまくいかないことが多いのでしょうか",
      "なぜ不安や孤独を感じるのでしょうか",
      "もしかすると、人生にはまだ知らない大切なことがあるのかもしれません。",
    ],
  },
  {
    page: 2,
    title: "聖書は、人間の人生についてこう教えています",
    body: [
      "人は偶然に生まれたのではありません。",
      "愛なる神が、私たちを造りました。",
      "神は人を、神を知るために、神と共に生きるために、喜びに満ちた人生を生きるために造られました。",
    ],
  },
  {
    page: 3,
    title: "神が望まれる人生",
    body: [
      "イエスは言われました。「わたしが来たのは、人々が命を得て、豊かに得るためです。」ヨハネ10:10",
      "神が与えたい人生には、愛、喜び、平安、忍耐、優しさ、誠実、柔和、自制があります。（ガラテヤ5:22）",
    ],
  },
  {
    page: 4,
    title: "しかし、現実の人生はどうでしょうか",
    body: [
      "多くの人が、心の空しさ、人間関係の難しさ、不安、孤独、自分の弱さを感じています。",
      "なぜこのようなことが起こるのでしょうか？",
    ],
  },
  {
    page: 5,
    title: "聖書はその理由を教えています",
    body: [
      "人は神から離れて生きてしまったからです。",
      "人は神ではなく自分を人生の中心にして生きるようになりました。",
      "これを聖書は罪と呼びます。",
    ],
  },
  {
    page: 6,
    title: "罪とは何でしょうか",
    body: [
      "罪とは、神よりも自分を中心にして生きることです。",
      "その結果、感謝を忘れ、人を傷つけ、欲に支配され、心が暗くなります。",
      "聖書はこう言います。「すべての人は罪を犯した」ローマ3:23",
    ],
  },
  {
    page: 7,
    title: "罪の結果",
    body: [
      "罪は神との関係を壊しました。",
      "人は神から離れ、本当の命を失い、心が空しくなりました。",
      "聖書はこれを霊的な死と呼びます。エペソ2:1",
    ],
  },
  {
    page: 8,
    title: "しかし神は人を見捨てませんでした",
    body: [
      "神は人を愛しています。",
      "神は壊れてしまった関係を回復する道を備えてくださいました。",
    ],
  },
  {
    page: 9,
    title: "神の解決",
    body: [
      "神は御子イエス・キリストをこの世界に送られました。",
      "イエスは罪のない方でした。",
      "そして人の罪のために十字架で死なれました。",
    ],
  },
  {
    page: 10,
    title: "十字架で起こったこと",
    body: [
      "イエスは私たちの罪の罰を代わりに受けました。",
      "聖書は言います。「罪の報酬は死ですが、神の賜物は永遠の命です。」ローマ6:23",
    ],
  },
  {
    page: 11,
    title: "イエスはよみがえりました",
    body: [
      "イエスは死から復活しました。",
      "それによって罪の力と死の力に勝利しました。",
      "今も生きておられます。",
    ],
  },
  {
    page: 12,
    title: "神は新しい命を与えます",
    body: [
      "イエスを信じる人には、罪の赦し、神との新しい関係、新しい心、永遠の命が与えられます。",
    ],
  },
  {
    page: 13,
    title: "人は二つの生き方のどちらかにいます",
    body: [
      "1. 自分中心の人生",
      "2. 神と共に生きる人生",
      "あなたはどちらでしょうか。",
    ],
  },
  {
    page: 14,
    title: "新しい人生を受け取る方法",
    body: [
      "聖書は二つのことを教えています。",
      "悔い改める: 自分中心の生き方を離れること",
      "信じる: イエス・キリストを救い主として受け入れること",
    ],
  },
  {
    page: 15,
    title: "心から神に語りかけてください",
    body: [
      "「神様、私は自分中心に生きてきました。",
      "私の罪を赦してください。",
      "イエス・キリストが私の罪のために死んでくださったことを信じます。",
      "今日からイエスを私の救い主として受け入れます。",
      "私の人生を導いてください。」",
    ],
  },
  {
    page: 16,
    title: "新しい人生を歩むために",
    body: [
      "神との関係はこれから成長します。",
      "大切なこと: 神に祈る、聖書を読む、教会で共に学ぶ、神の愛を人に伝える",
    ],
  },
  {
    page: 17,
    title: "さらに知りたい方へ",
    body: [
      "聖書やキリスト教についてもっと知りたい方は、下の案内からお問い合わせください。",
      "実際に礼拝に来て質問したり、聖書を一緒に読むこともできます。",
    ],
  },
] as const;

const newLifeBookletChapters = [
  {
    title: "人生の問い",
    description: "まず、私たちの人生にある不安や渇きから考え始めます。",
    start: 1,
    end: 1,
  },
  {
    title: "神と人間",
    description: "聖書が語る神、人間、そして神が望まれる人生を見ていきます。",
    start: 2,
    end: 4,
  },
  {
    title: "神との関係が壊れるとき",
    description: "人が神から離れるとき、心や人間関係にどのような痛みが生まれるのかをたどります。",
    start: 5,
    end: 7,
  },
  {
    title: "イエス・キリスト",
    description: "神が備えてくださった救い、十字架、復活、新しい命について読みます。",
    start: 8,
    end: 12,
  },
  {
    title: "新しい命と応答",
    description: "神と共に生きる道を選び、新しい人生を歩み始めることを考えます。",
    start: 13,
    end: 17,
  },
] as const;

const sectionTitleClass = "mb-4 text-3xl leading-tight text-[#203126] sm:text-4xl";
const eyebrowClass = "mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#83996e]";
const primaryButtonClass = "inline-flex items-center justify-center rounded-full bg-[#83996e] px-6 py-3 text-sm font-medium text-white shadow-[0_14px_30px_rgba(76,106,82,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#70825d]";
const secondaryButtonClass = "inline-flex items-center justify-center rounded-full border border-white/60 bg-white/12 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20";
const textLinkClass = "inline-flex items-center gap-2 text-sm font-medium text-[#70825d] transition-colors hover:text-[#5b6b4b]";

function ContactForm({ subject = "一般のお問い合わせ" }: { subject?: string }) {
  const [formError, setFormError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name) {
      event.preventDefault();
      setFormError("お名前を入力してください。");
      return;
    }

    if (!email) {
      event.preventDefault();
      setFormError("メールアドレスを入力してください。");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      event.preventDefault();
      setFormError("メールアドレスを正しく入力してください。");
      return;
    }

    if (!message) {
      event.preventDefault();
      setFormError("お問い合わせ内容を入力してください。");
      return;
    }

    setFormError("");
  }

  return (
    <form name="contact" method="POST" action="/thanks" data-netlify="true" netlify-honeypot="bot-field" noValidate className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value={subject} />
      <p className="hidden">
        <label>
          この欄は空のままにしてください
          <input name="bot-field" />
        </label>
      </p>
      <label className="block">
        <span className="sr-only">お名前</span>
        <input name="name" required className="w-full rounded-[18px] border border-[#dce4d4] bg-[#f8fbf5] px-4 py-3 text-sm text-[#304034]" placeholder="お名前" />
      </label>
      <label className="block">
        <span className="sr-only">メールアドレス</span>
        <input type="email" name="email" required className="w-full rounded-[18px] border border-[#dce4d4] bg-[#f8fbf5] px-4 py-3 text-sm text-[#304034]" placeholder="メールアドレス" />
      </label>
      <label className="block">
        <span className="sr-only">お問い合わせ内容</span>
        <textarea name="message" required className="min-h-32 w-full rounded-[18px] border border-[#dce4d4] bg-[#f8fbf5] px-4 py-3 text-sm text-[#304034]" placeholder="ご質問・お問い合わせ内容" />
      </label>
      {formError ? <p className="rounded-[18px] bg-[#fff6e5] px-4 py-3 text-sm leading-6 text-[#8a5a16]">{formError}</p> : null}
      <button type="submit" className={primaryButtonClass}>
        送信する
      </button>
    </form>
  );
}

function WaveDivider({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <div aria-hidden className={`relative -mt-px h-12 w-full overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-full w-full">
        <path
          fill={color}
          d="M0,32 C180,112 360,-24 540,56 C720,136 900,8 1080,56 C1240,96 1360,72 1440,56 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}

export type PageKey =
  | "home"
  | "welcome"
  | "about"
  | "beliefs"
  | "staff"
  | "worship"
  | "giving"
  | "christianity"
  | "community"
  | "events"
  | "eventDetail"
  | "sermons"
  | "access"
  | "notFound";

export const pagePaths: Record<PageKey, string> = {
  home: "/",
  welcome: "/welcome",
  about: "/aboutourchurch",
  beliefs: "/beliefs",
  staff: "/staff",
  worship: "/worship",
  giving: "/giving",
  christianity: "/christianity",
  community: "/community",
  events: "/events",
  eventDetail: "/events",
  sermons: "/sermons",
  access: "/access",
  notFound: "/404",
};

function GraceSchoolNotice({ dark = false }: { dark?: boolean }) {
  if (!graceSchoolBreakNotice) return null;

  return (
    <div className={`mt-3 border-t pt-3 text-sm leading-6 ${dark ? "border-white/20 text-white" : "border-[#dce4d4] text-[#56645a]"}`}>
      <p>{graceSchoolBreakNotice}</p>
    </div>
  );
}

function HomeHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video && !video.paused) {
      setPlaying(true);
      setHasPlayed(true);
    }
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.defaultMuted = true;
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src="/media/church-life-poster.jpg" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        {!failed && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/media/church-life-poster.jpg"
            src="/media/church-life-19s.mp4"
            tabIndex={-1}
            onPlaying={() => { setPlaying(true); setHasPlayed(true); }}
            onPause={() => setPlaying(false)}
            onError={() => { setFailed(true); setPlaying(false); }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
      {hasPlayed && !failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "背景動画を一時停止" : "背景動画を再生"}
          className="absolute bottom-16 right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-[#203126]/55 text-white backdrop-blur-sm transition-colors hover:bg-[#203126]/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
        </button>
      )}
    </>
  );
}

export function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[640px] items-center overflow-hidden bg-[#314535]">
        <HomeHeroVideo />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(22,32,26,0.84)_0%,rgba(28,40,33,0.62)_45%,rgba(39,53,43,0.18)_100%)]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_70%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-2xl">
            <h1 className="mb-6 max-w-xl text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              世田谷の小さな
              <br />
              キリスト教会です
            </h1>
            <p className="mb-8 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
              初めての方も歓迎しています。
              <br className="hidden sm:block" />
              日曜日は子どもクラス14:00、礼拝15:00からです。
            </p>
            {graceSchoolBreakNotice && (
              <p className="mb-6 max-w-xl rounded-2xl border border-white/25 bg-[#203126]/70 px-4 py-3 text-sm leading-6 text-white lg:hidden">
                {graceSchoolBreakNotice}
              </p>
            )}
            {worshipVenueDateLine && (
              <div className="mb-6 max-w-xl rounded-2xl border border-white/25 bg-[#203126]/70 px-4 py-3 text-sm leading-6 text-white lg:hidden">
                <p className="font-semibold text-[#fce3ac]">
                  <span className="block">{worshipVenueDateLine}</span>
                  <span className="block whitespace-nowrap text-[clamp(12px,3.5vw,14px)]">グレース・ガーデンで行います。</span>
                </p>
                <p>{worshipVenueAddress}</p>
                <div className="mt-3 border-t border-white/25 pt-3">
                  <p className="font-semibold">その他の日曜日（通常の会場）</p>
                  <p>東京都世田谷区羽根木1-19-2</p>
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <InternalLink href="/welcome" className={primaryButtonClass}>
                初めての方へ
              </InternalLink>
              <InternalLink href="/access" className={secondaryButtonClass}>
                アクセス
              </InternalLink>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="ml-auto max-w-sm rounded-[28px] border border-white/20 bg-white/10 p-6 text-white shadow-[0_25px_80px_rgba(17,25,20,0.28)] backdrop-blur-md">
              <div className="space-y-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-white/70">子どもクラス</p>
                  <p className="mt-1 text-xl">14:00 - 14:45</p>
                  <GraceSchoolNotice dark />
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-white/70">礼拝</p>
                  <p className="mt-1 text-xl">15:00 - 16:30</p>
                  {worshipVenueDateLine && (
                    <p className="mt-3 border-t border-white/20 pt-3 text-sm leading-6 text-[#fce3ac]">
                      <span className="block">{worshipVenueDateLine}</span>
                      <span className="block whitespace-nowrap text-[clamp(12px,3.5vw,14px)]">グレース・ガーデンで行います。</span>
                      <span className="block">{worshipVenueAddress}</span>
                    </p>
                  )}
                </div>
                <p className="pt-2 text-sm leading-6 text-white/78">
                  {worshipVenueDateLine && <>通常の会場<br /></>}
                  世田谷区羽根木1-19-2
                  <br />
                  京王井の頭線 新代田駅から徒歩2分
                </p>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-14 w-full overflow-hidden">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-full w-full">
            <path
              fill="#f1f5ec"
              d="M0,56 C180,116 360,-16 540,56 C720,128 900,8 1080,56 C1240,96 1360,72 1440,56 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </section>

      <section className="bg-[#f1f5ec] py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["見学だけでも大丈夫です", "礼拝の途中で無理に発言をお願いすることはありません。まずは雰囲気を見ていただけます。"],
              ["普段着でお越しください", "特別な服装や持ち物は必要ありません。聖書をお持ちでなくても大丈夫です。"],
              ["お子さま連れも歓迎します", "日曜日14:00から子どもクラスがあります。ご家族で安心してお越しください。"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[28px] border border-[#dce7d4] bg-white p-6 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
                <h2 className="text-xl leading-tight text-[#203126]">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#56645a]">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <InternalLink href="/welcome" className={primaryButtonClass}>
              初めての方へ
            </InternalLink>
            <InternalLink
              href="/worship"
              className="inline-flex items-center justify-center rounded-full border border-[#cfdbc6] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#edf4e5]"
            >
              礼拝のご案内
            </InternalLink>
          </div>
        </div>
      </section>
      <WaveDivider color="#ffffff" flip />

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className={sectionTitleClass}>日曜日の礼拝</h2>
              <p className="mb-8 max-w-xl text-sm leading-7 text-[#56645a] sm:text-base">
                初めて来られる方にもわかりやすいように、時間と場所をシンプルにまとめています。
                見学だけでも大丈夫です。
              </p>
              <div className="mb-6 rounded-[28px] border border-[#d7e1cb] bg-white p-6 shadow-[0_18px_50px_rgba(102,128,89,0.08)]">
                <p className="text-xs uppercase tracking-[0.22em] text-[#7b8b7f]">{worshipVenueDateLine ? "通常の会場" : "場所"}</p>
                <p className="mt-2 text-xl text-[#203126]">世田谷区羽根木1-19-2</p>
                <p className="mt-2 text-sm text-[#56645a]">京王井の頭線 新代田駅から徒歩2分</p>
                {worshipVenueDateLine && (
                  <p className="mt-4 border-t border-[#d7e1cb] pt-4 text-sm leading-6 text-[#586c46]">
                    <span className="block">{worshipVenueDateLine}</span>
                    <span className="block whitespace-nowrap text-[clamp(12px,3.5vw,14px)]">グレース・ガーデンで行います。</span>
                    <span className="block">{worshipVenueAddress}</span>
                  </p>
                )}
              </div>
              <div className="mb-8 space-y-4">
                <div className="flex items-center gap-4 rounded-[24px] border border-white/80 bg-white p-5 shadow-[0_18px_40px_rgba(99,127,89,0.08)]">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#fcf1c9]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a020" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">子どもクラス</p>
                    <p className="text-lg text-[#203126]">14:00 - 14:45</p>
                    <GraceSchoolNotice />
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-[24px] border border-white/80 bg-white p-5 shadow-[0_18px_40px_rgba(99,127,89,0.08)]">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#dfead2]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a80c4" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">礼拝</p>
                    <p className="text-lg text-[#203126]">15:00 - 16:30</p>
                  </div>
                </div>
              </div>
              <a
                href="https://maps.app.goo.gl/wkHDXNps3RnJKiJ78"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#56645a] transition-colors hover:text-[#70825d]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                東京都世田谷区羽根木1丁目19-2
              </a>
              <div className="mt-6">
                <InternalLink href="/worship" className={primaryButtonClass}>
                  礼拝について詳しく
                </InternalLink>
              </div>
            </div>
            <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white p-3 shadow-[0_20px_60px_rgba(79,107,73,0.12)]">
              <iframe
                title="世田谷グレースチャーチ 地図"
                src="https://www.google.com/maps?q=%E4%B8%96%E7%94%B0%E8%B0%B7%E3%82%B0%E3%83%AC%E3%83%BC%E3%82%B9%E3%83%81%E3%83%A3%E3%83%BC%E3%83%81&ll=35.6631148,139.659538&z=17&output=embed"
                className="h-80 w-full rounded-[24px] border-0 md:h-[28rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
      <WaveDivider color="#ffffff" flip />

      <section className="bg-[#f7f7f3] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="h-80 overflow-hidden rounded-[32px] border border-white/70 shadow-[0_24px_70px_rgba(60,88,65,0.14)]">
              <ImageWithFallback src={communityImg} alt="礼拝後の交わり" className="h-full w-full object-cover" />
            </div>
            <div>
              <h2 className={sectionTitleClass}>世田谷グレースチャーチについて</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                聖書のことばを大切にしながら、地域の方々が希望と励ましを見つけられる
                温かなコミュニティを目指しています。
              </p>
              <InternalLink href="/about" className={`mt-6 ${textLinkClass}`}>
                教会について
              </InternalLink>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider color="#ffffff" flip />

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <h2 className={sectionTitleClass}>キリスト教とは？</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                キリスト教は、イエス・キリストの教えに基づく信仰です。
                聖書を通して、愛、赦し、希望について学びます。
              </p>
              <div className="mt-6">
                <InternalLink href="/christianity" className={primaryButtonClass}>
                  キリスト教について
                </InternalLink>
              </div>
            </div>
            <div className="rounded-[30px] border border-[#dfe7d6] bg-white p-8 shadow-[0_16px_35px_rgba(91,120,84,0.06)]">
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                キリスト教が初めての方にもわかりやすいように、基本的な内容から順番に紹介しています。
              </p>
              <div className="mt-6">
                <InternalLink href="/welcome" className={textLinkClass}>
                  初めての方へ
                </InternalLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider color="#ffffff" flip />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <h2 className={sectionTitleClass}>教会の日常</h2>
              <p className="max-w-2xl text-sm leading-7 text-[#56645a] sm:text-base">
                どんな場所なのかが少しでも伝わるように、実際の礼拝や集まりの写真を紹介します。
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["日曜日の礼拝", "聖書のことばを聞き、賛美し、祈る時間です。", welcomeWorshipCurrentImg, "日曜日の礼拝の様子"],
              ["子どもたちも一緒に", "子どもクラスや家族での参加を大切にしています。", communityChildrenFamilyImg, "子どもたちの集まり"],
              ["少人数での交わり", "近況を分かち合い、祈り合う時間もあります。", communityGroupImg, "コミュニティグループの集まり"],
            ].map(([title, text, src, alt]) => (
              <div key={title} className="overflow-hidden rounded-[30px] border border-[#eef2e7] bg-white shadow-[0_20px_50px_rgba(60,88,65,0.1)]">
                <ImageWithFallback src={src as string} alt={alt as string} className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <p className="text-lg text-[#203126]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#56645a]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider color="#eff4e8" />

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className={sectionTitleClass}>イベント</h2>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-[#56645a] sm:text-base">
              これから予定されている集まりや特別イベントです。初めての方が参加しやすい機会もあります。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {homeEvents.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-[30px] border border-[#dfe7d6] bg-white shadow-[0_20px_40px_rgba(91,120,84,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#cfdcc5] hover:shadow-[0_24px_48px_rgba(91,120,84,0.1)]">
                <InternalLink href={`/events/${event.slug}`} className="block bg-[#f4f7ef] p-3">
                  <ImageWithFallback src={getEventImage(event)} alt={event.title} className="aspect-[4/3] w-full rounded-[22px] object-contain" />
                </InternalLink>
                <div className="p-7 pt-5">
                  {event.eventType !== "ongoing" && (event.dateLabel || event.date) ? (
                    <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">{event.dateLabel || event.date}</p>
                  ) : null}
                  <h3 className="text-2xl text-[#203126]">{event.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#56645a]">{event.summary || event.description}</p>
                  <div className="mt-6">
                  <InternalLink href={`/events/${event.slug}`} className="inline-flex text-sm font-medium text-[#70825d] hover:underline">
                    詳しく見る
                  </InternalLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <InternalLink href="/events" className={primaryButtonClass}>
              イベントを見る
            </InternalLink>
          </div>
        </div>
      </section>
      <section className="bg-[linear-gradient(135deg,#83996e_0%,#70825d_100%)] py-24 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-4 text-3xl leading-tight text-white sm:text-4xl">どなたでも歓迎します</h2>
          <p className="mb-8 text-sm leading-7 text-white/84 sm:text-base">
            教会が初めての方も歓迎します。見学だけでも大丈夫です。
            <br />
            質問があればお気軽にご連絡ください。
            <br />
            一人でも、ご家族でも、安心してお越しいただけます。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <InternalLink href="/welcome" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#f1f5ec]">
              初めての方へ
            </InternalLink>
            <InternalLink href="/access" className="inline-flex items-center justify-center rounded-full border border-white/35 bg-[#647553]/48 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#647553]/66">
              アクセス
            </InternalLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function WelcomePage() {
  const checklist = [
    "教会がどんな場所か",
    "日曜日の礼拝で何をするか",
    "どんな服装で行けばよいか",
    "子どもクラスがあるか",
    "日本語で参加できるか",
    "どこに行けばよいか",
    "だれに声をかければよいか",
  ];

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <h1 className="mb-6 max-w-2xl text-4xl leading-tight text-[#203126] sm:text-5xl">初めての方へ</h1>
            <p className="max-w-2xl text-base leading-8 text-[#56645a] sm:text-lg">
              初めて教会に来られる方が安心して過ごせるように、礼拝の流れや服装、
              子どもクラス、アクセスをまとめました。見学だけでも大丈夫です。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <InternalLink href="/worship" className={primaryButtonClass}>
                礼拝のご案内
              </InternalLink>
              <InternalLink href="/access#contact" className="inline-flex items-center justify-center rounded-full border border-[#cfdbc6] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#f4f8ef]">
                お問い合わせ
              </InternalLink>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/80 bg-white p-7 shadow-[0_24px_60px_rgba(79,107,73,0.12)]">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#7b8b7f]">初めての方チェックリスト</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <div key={item} className="rounded-[22px] bg-[#f5f8ef] px-4 py-4 text-sm leading-6 text-[#445447]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "どんな教会ですか？",
                text: "世田谷グレースチャーチは、聖書を学びながら神様の愛と希望を知っていく小さくて温かい教会です。信仰の有無にかかわらず歓迎しています。",
              },
              {
                title: "どんな人が来ていますか？",
                text: "地域に住む方、ご家族、学生、社会人など、さまざまな方が集まっています。教会が初めての方も少なくありません。",
              },
              {
                title: "礼拝では何をしますか？",
                text: "賛美、聖書のお話、お祈りを行います。特別な知識は必要なく、まずは見て聞いていただくだけでも大丈夫です。",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                <h2 className="mb-4 text-2xl leading-tight text-[#203126]">{item.title}</h2>
                <p className="text-sm leading-7 text-[#56645a]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f0] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <h2 className={sectionTitleClass}>気になることを先にご案内します</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["どんな服装で行けばよいですか？", "普段着で大丈夫です。特別な服装や持ち物は必要ありません。"],
              ["クリスチャンでなくても行けますか？", "はい。まだ信じていない方、教会に慣れていない方も歓迎しています。"],
              ["子ども連れでも大丈夫ですか？", "はい。14:00から子どもクラスがあります。ご家族でお越しください。"],
              ["どんな言語が使われますか？", "主に日本語です。必要に応じてご案内もできます。"],
              ["どんな人が来ていますか？", "地域の方、ご家族、学生、社会人など幅広い方が集まっています。"],
              ["礼拝の後はどうなりますか？", "お茶を飲みながら気軽に話せる交わりの時間があります。すぐに帰ることもできます。"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[28px] border border-[#e9ede3] bg-white p-7 shadow-[0_16px_35px_rgba(91,120,84,0.05)]">
                <h3 className="mb-3 text-xl text-[#203126]">{title}</h3>
                <p className="text-sm leading-7 text-[#56645a]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <h2 className={sectionTitleClass}>当日の様子</h2>
            <p className="max-w-2xl text-sm leading-7 text-[#56645a] sm:text-base">
              到着してから礼拝後の交わりまで、初めての方にも雰囲気が伝わる写真を並べています。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["到着の様子", welcomePlaceholderImages.arrival],
              ["建物入口", welcomePlaceholderImages.entrance],
              ["礼拝の様子", welcomePlaceholderImages.worship],
              ["交わりの時間", welcomePlaceholderImages.reception],
            ].map(([title, src], index) => (
              <div key={`${title}-${index}`} className="overflow-hidden rounded-[28px] border border-[#eef2e7] bg-white shadow-[0_18px_45px_rgba(60,88,65,0.1)]">
                <ImageWithFallback src={src as string} alt={title as string} className="aspect-[3/4] w-full object-cover" />
                <div className="p-5">
                  <p className="text-lg text-[#203126]">{title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-[32px] border border-white/70 shadow-[0_24px_70px_rgba(60,88,65,0.14)]">
            <ImageWithFallback src={communityImg} alt="教会の交わり" className="h-full min-h-[380px] w-full object-cover" />
          </div>
          <div>
            <p className={eyebrowClass}>当日のこと</p>
            <h2 className={sectionTitleClass}>安心して来ていただくために</h2>
            <div className="space-y-5 text-sm leading-7 text-[#56645a] sm:text-base">
              <p>
                服装は普段着で大丈夫です。持ち物にも決まりはありません。
                聖書をお持ちでなくても問題ありません。
              </p>
              <p>
                子どもクラスは14:00から始まります。ご家族で来られる方も安心してご参加いただけます。
              </p>
              <p>
                礼拝は主に日本語で行っています。わからないことがあれば、スタッフがやさしくご案内します。
              </p>
              <p>
                初めて来られた方には、無理に参加や発言をお願いすることはありません。
                後ろの席で静かに見学していただくこともできます。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f3] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[32px] border border-[#e4eadf] bg-white p-8 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
              <p className={eyebrowClass}>アクセス</p>
              <h2 className={sectionTitleClass}>場所とアクセス</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                世田谷区羽根木1-19-2
                <br />
                京王井の頭線 新代田駅から徒歩2分
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-[24px] bg-[#f5f8ef] p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">子どもクラス</p>
                  <p className="mt-1 text-lg text-[#203126]">14:00 - 14:45</p>
                </div>
                <div className="rounded-[24px] bg-[#f5f8ef] p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">礼拝</p>
                  <p className="mt-1 text-lg text-[#203126]">15:00 - 16:30</p>
                </div>
              </div>
              <InternalLink href="/access" className={`mt-6 ${textLinkClass}`}>
                アクセスを見る
              </InternalLink>
            </div>

            <div className="rounded-[32px] border border-[#e4eadf] bg-white p-8 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
              <p className={eyebrowClass}>お問い合わせ</p>
              <h2 className={sectionTitleClass}>ご質問がある方へ</h2>
              <div className="space-y-4 text-sm leading-7 text-[#56645a] sm:text-base">
                <p>初めて来る前に確認したいことがあれば、どうぞお気軽にご連絡ください。</p>
                <p>お子さま連れ、言語面の不安、アクセス方法など、どんな小さなことでも大丈夫です。</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <InternalLink href="/access#contact" className={primaryButtonClass}>
                  お問い合わせ
                </InternalLink>
                <InternalLink href="/" className="inline-flex items-center justify-center rounded-full border border-[#cfdbc6] bg-[#f7faf3] px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#edf4e5]">
                  ホームへ戻る
                </InternalLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPromoVideo({ src }: { src: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const separator = src.includes("?") ? "&" : "?";

  return (
    <div className="aspect-[1280/675] overflow-hidden rounded-[24px] bg-[#203126] shadow-[0_24px_70px_rgba(60,88,65,0.12)] sm:rounded-[32px]">
      {isPlaying ? (
        <iframe
          className="h-full w-full"
          src={`${src}${separator}autoplay=1`}
          title="世田谷グレースチャーチの紹介動画"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="group relative block h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#8aaa78]"
          onClick={() => setIsPlaying(true)}
          aria-label="教会の紹介動画をVimeoで再生"
        >
          <img
            src="/about-church-promo-pastor.jpg"
            alt="礼拝堂で微笑むコンドン・ジョー牧師"
            className="h-full w-full object-cover"
            decoding="async"
          />
          <span className="absolute inset-0 bg-[#203126]/10 transition-colors group-hover:bg-[#203126]/20" aria-hidden="true" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#203126] shadow-lg transition-transform group-hover:scale-105 sm:h-20 sm:w-20" aria-hidden="true">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
        </button>
      )}
    </div>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">教会について</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            世田谷グレースチャーチは、世田谷の人々が神の栄光をあらわし、永遠に神を喜ぶコミュニティを広めていくために存在しています。
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16" aria-labelledby="about-promo-title">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-7">
            <h2 id="about-promo-title" className={sectionTitleClass}>教会の紹介動画</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">世田谷グレースチャーチの雰囲気をご覧ください。</p>
          </div>
          <AboutPromoVideo src={aboutPromoVimeoUrl} />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-[32px] border border-[#eef2e7] bg-white shadow-[0_24px_70px_rgba(60,88,65,0.12)]">
            <ImageWithFallback src={pastorImg} alt="コンドン・ジョー牧師" className="h-full min-h-[420px] w-full object-cover object-top" />
          </div>
          <div>
            <h2 className={sectionTitleClass}>牧師からのご挨拶</h2>
            <div className="space-y-5 text-sm leading-7 text-[#56645a] sm:text-base">
              <p>
                世田谷グレースチャーチへようこそ！私はコンドン・ジョーです。初めて日本に来たのは、１９９９年、早稲田大学の交換留学生だった時でした。東京に着いたらすぐに、日本人の優しさと都市の美しさに驚きを覚えました。東京は本当に素晴らしい場所で、多くの恵みとチャレンジに満ちていると思います。
              </p>
              <p>
                ２０１５年、ついに家族で東京に引っ越すことができました。月島地区に２年間住み、その後、三重に2年間引っ越しました。しかし、私たちの長期的な目標は、常に東京で教会を開拓することでした。やっと２０２０年に松原に移り、友人の大畑瑠花さんと一緒に世田谷グレースチャーチを始めました。世田谷は都心に近く、とてもフレンドリーで下町な雰囲気があるため、すぐに大好きになりました。２０２２年に岩崎光男さんファミリーがスタッフになって、２０２３年にもう一人の宣教師・牧師であるシェーファー・ジェイソン牧師もチームに入りました。
              </p>
              <p>
                人生はつらい。その現実を無視したり、避けようとしたりすることは、何の役にも立ちません。しかし、聖書には良い知らせがあります。神は私たちの近くにおられ、私たちの人生においてご自分を証ししないでおられたのではありません。私たち教会が願っているのは、世田谷の人々がイエス・キリストによって希望と癒しを見出すことができるようにすることです。
              </p>
              <p>
                簡単に言うと、私たちの目的は、神様を愛し、世田谷を愛することです。
              </p>
              <p>
                言い換えると、世田谷グレースは、世田谷の人々が神の栄光をあらわし、永遠に神を喜ぶコミュニティを広めていくために存在しています。人生で一度も教会に行ったことがない人も、赤ちゃんの頃からクリスチャンとして育ってきた人も、世田谷グレースで安らぎ、希望、成長、そして本物のコミュニティを見つけることができたらと思います。学生の方も、独身の方も、お母さんの方も、お父さんの方も、私たちと一緒に聖書を探求し、みんなの質問に答えてもらうために、気軽に飛び込むことができる機会を用意しています。このサイトのイベントをご覧いただき、何かお役に立てることがあれば、遠慮なくメールやお電話をください。
              </p>
              <p>
                礼拝、イベント、聖書の学び会では、カジュアルでアットホームな雰囲気を感じていただけると思います。どのような背景の方でも歓迎しています。あなたにお会いできるのを楽しみにしています。ぜひ、世田谷グレースに来てみませんか。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f3] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <h2 className={sectionTitleClass}>牧師とリーダーシップ</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">
              コンドン・ジョー牧師は、米国テキサス州出身です。セントルイスのワシントン大学で絵画と東アジア研究を学び、
              早稲田大学でも留学を経験しました。2014年にカベナント神学校を卒業し、アメリカ長老教会の按手を受けています。
            </p>
            <p className="mt-4 text-sm leading-7 text-[#56645a] sm:text-base">
              2015年に家族で東京へ移り、2020年から世田谷グレースの開拓を始めました。
              教会ではコンドン牧師を中心にスタッフとメンバーが協力しながら、礼拝、学び、地域への働きを整えています。
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aboutStaffPreview.map((member) => (
                <InternalLink key={member.email || member.name} href="/staff" className="group block rounded-[24px] border border-[#edf1e7] bg-[#f7f9f4] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d8e4cf] hover:bg-white">
                  <ImageWithFallback src={member.imageUrl || pastorImg} alt={member.name} loading="lazy" decoding="async" className="aspect-square w-full rounded-[20px] object-cover object-top" />
                  <p className="mt-4 text-base text-[#203126]">{member.name}</p>
                </InternalLink>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <InternalLink href="/staff" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]">
                スタッフ紹介
              </InternalLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className={sectionTitleClass}>教会のビジョン</h2>
            <p className="text-lg leading-9 text-[#304034] sm:text-2xl sm:leading-[2.4rem]">
              世田谷グレースチャーチは、世田谷の人々が神の栄光をあらわし、永遠に神を喜ぶコミュニティを広めていくために存在しています。
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <h2 className={sectionTitleClass}>教会の主な価値</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "① 好奇心（Curiosity）",
                text: "神様は、地球上のどこであっても、神様の正しさと恵みの証しがないところはないと約束されました（使徒14:17）。神様の民としての私たちの責任は、あらゆる国の人々を弟子とし、父、子、聖霊の名においてバプテスマを授け、イエス様が命じておいた、すべてのことを守るように教え、被造物が神様の栄光を宣言する方法を証しすることです（詩篇19:1、マタイ28:18-20）。私たちが隣人に仕えながら、私たちは主がどのようにご自身を隣人に現しているかに好奇心を持たなければなりません。奉仕する方法、証しする方法、主の栄光を語る方法に常に好奇心を持ち、主の働く同労者として迷える人々に真理を明らかにすることに協力しなければなりません（1コリント3：9）。裁くよりも、訪ねていきます。答えるために聞くのではなく、理解するために聞きます。恐れではなく、忠実な臨在を実践する。主に属する者は主の声を聞き、主に従うことをよく知っているからです（ヨハネ10:27-28）。",
              },
              {
                title: "② 祝い（Celebration)",
                text: "主はいつも誠実で、あわれみ深く、正しい方なので、私たちは主の民として祝うべき大きな理由があります（詩篇96篇、詩篇126篇）。神様は被造物とその民を喜ばれ、尽きることのない喜びをもって私たちを高らかに歌うことを喜ばれる（詩篇104:31、ゼパニヤ3:17）。私たちは、神の良い贈り物や祝福を受けることで、常に神様の良さを祝っている人々です。私たちが通常の生活リズムの中で共に祝い、感謝し、共同体の中でごちそうを食べるとき、イエス様にある祝福と父の愛のすばらしさを証する機会がさらに与えられます。私たちが近所でお祝いをするとき、私たちは神のストーリーの重要な章を公の場で実行しています。すべての祝い事や祝宴において、私たちは主の贖いの完成を予告し、主との永遠の祝宴を指し示しているのです（黙示録19章）。",
              },
              {
                title: "③ あわれみ（Compassion)",
                text: "慈しみとあわれみは、イエス・キリストの福音の中心です（ルカ7：14、ルカ15：20）。教会としての私たちの召しは、イエスの模範にならって、隣人の必要を見抜き、あわれみを示し、犠牲的に愛することです。イエス様は仕えられるためではなく、仕えるために、また多くの人のための贖いの代価として、自分のいのちを与えるために来たのです（マルコ10:45、ヨハネ15:13）。私たちは、イエスにならって愛しています。私たちは、自分がどれほど愛されているかを知らなければ愛することができないので、私たち自身が、キリストにおける主にどれほど深く愛されているかを悟らせてくれる御霊の力に、応答していかなければなりません（エペソ3:14-21）。みことばにより、水の洗いをもって、キリストからのあわれみを受けることで、他の人への愛とあわれみが自然と近隣に流れていくのです。私たちは、失われた人々に対する主の愛とあわれみの神々しい熱心の中に私たちを連れて行ってくださるよう、日々、主にお願いしています。",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                <h3 className="mb-4 text-2xl leading-tight text-[#203126]">{item.title}</h3>
                <p className="text-sm leading-7 text-[#56645a]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f3] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <h2 className={sectionTitleClass}>私たちが信じていること</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                神様が世界を造られ、イエス・キリストを通して救いを与えてくださることを信じています。
                聖書は教会の土台であり、礼拝、学び、日々の歩みの中心にあります。
              </p>
              <p className="mt-4 text-sm leading-7 text-[#56645a] sm:text-base">
                教理や信仰告白についてさらに詳しく知りたい方のために、信仰告白のページを用意しています。
              </p>
              <div className="mt-6">
                <InternalLink href="/beliefs" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-5 py-2 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#f7f9f4]">
                  信仰告白を見る
                </InternalLink>
              </div>
            </div>
            <div className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <h2 className={sectionTitleClass}>教会の歩み</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                世田谷グレースチャーチは2020年に始まりました。小さな教会ですが、
                地域に根ざしながら、一人ひとりの顔が見える温かな交わりを大切にしています。
              </p>
              <p className="mt-4 text-sm leading-7 text-[#56645a] sm:text-base">
                世田谷に住む方々が、希望、安らぎ、成長、そして本物のコミュニティを見つけられる場所でありたいと願っています。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[32px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 text-center shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
            <h2 className="text-2xl leading-tight text-[#203126] sm:text-3xl">初めての方も歓迎しています</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#56645a] sm:text-base">
              礼拝や教会について知りたいことがあれば、お気軽にご連絡ください。
              見学だけでも大丈夫です。
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <InternalLink href="/welcome" className={primaryButtonClass}>
                初めての方へ
              </InternalLink>
              <InternalLink href="/worship" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]">
                礼拝のご案内
              </InternalLink>
              <InternalLink href="/access#contact" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]">
                お問い合わせ
              </InternalLink>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export function WorshipPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">礼拝</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            日曜日の礼拝では、神様を賛美し、聖書のことばに耳を傾け、祈る時間を持ちます。
            初めての方も、見学するような気持ちで参加できます。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["子どもクラス", "14:00 - 14:45", "お子さま向けのクラスです。ご家族で安心してお越しいただけます。"],
              ["礼拝", "15:00 - 16:30", "賛美、聖書のお話、お祈りを中心とした礼拝です。"],
              ["礼拝後", "16:30ごろから", "お茶を飲みながら、気軽に話せる交わりの時間があります。"],
            ].map(([title, time, text]) => (
              <div key={title} className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">{title}</p>
                <h2 className="mt-3 text-2xl text-[#203126]">{time}</h2>
                <p className="mt-4 text-sm leading-7 text-[#56645a]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <h2 className={sectionTitleClass}>礼拝の流れ</h2>
            <div className="space-y-4 text-sm leading-7 text-[#56645a] sm:text-base">
              <p>1. 賛美：みんなで歌を歌い、神様への感謝を表します。</p>
              <p>2. 聖書朗読と説教：聖書のことばが今の生活にどう関わるのかを、わかりやすく聞きます。</p>
              <p>3. お祈り：神様に思いを向け、感謝や願いを祈ります。</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/70 shadow-[0_24px_70px_rgba(60,88,65,0.14)]">
            <ImageWithFallback src={welcomeWorshipCurrentImg} alt="礼拝の様子" className="h-full min-h-[360px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f3] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-4xl rounded-[32px] border border-[#e4eadf] bg-white p-8 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
              <h2 className={sectionTitleClass}>音楽とメッセージ</h2>
              <p className="max-w-3xl text-sm leading-7 text-[#56645a] sm:text-base">
                礼拝では、親しみやすい賛美と聖書に基づいたメッセージが中心です。
                初めての方にも理解しやすいように、日本語でわかりやすくお伝えすることを大切にしています。
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#56645a] sm:text-base">
                説教では、聖書のことばが日常の悩みや希望にどのように関わるのかを丁寧に取り上げます。
              </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[32px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)] md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-3xl">
              <p className={eyebrowClass}>献金について</p>
              <h2 className={sectionTitleClass}>礼拝の中での献金</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                礼拝の中で献金の時間がありますが、初めての方やご事情のある方にお願いするものではありません。
                献金は、世田谷での教会の働きのために用いられます。
              </p>
            </div>
            <div className="mt-6 flex-shrink-0 md:mt-0">
              <InternalLink href="/giving" className={primaryButtonClass}>
                献金について詳しく
              </InternalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function GivingPage() {
  const givingUrl = "https://square.link/u/P02zqmZZ";

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrowClass}>献金</p>
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">献金について</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            世田谷グレースチャーチの働きを支える献金についてご案内します。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="rounded-[32px] border border-[#e4eadf] bg-[#f7f9f4] p-8 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
            <p className="text-lg leading-9 text-[#203126]">
              「あなたがたは、私たちの主イエス・キリストの恵みを知っています。すなわち、主は富んでおられたのに、あなたがたのために貧しくなられました。それは、あなたがたが、キリストの貧しさによって富む者となるためです。」
            </p>
            <p className="mt-4 text-sm text-[#70825d]">第2コリント8章9節</p>
          </div>
          <div>
            <h2 className={sectionTitleClass}>献金の用いられ方</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">
              すべての献金は、ここ世田谷でイエスの働きを続けるために使われます。
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <h2 className={sectionTitleClass}>献金する三つの方法</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-[30px] border border-[#dfe7d6] bg-white p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <p className="mb-4 text-5xl leading-none text-[#83996e]">1</p>
              <h3 className="text-2xl text-[#203126]">礼拝の時に現金で</h3>
              <p className="mt-4 text-sm leading-7 text-[#56645a]">
                礼拝の中で献金の時間があります。ご希望の方は、その時に現金で献金できます。
              </p>
            </div>
            <div className="rounded-[30px] border border-[#dfe7d6] bg-white p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <p className="mb-4 text-5xl leading-none text-[#83996e]">2</p>
              <h3 className="text-2xl text-[#203126]">銀行振込で</h3>
              <dl className="mt-4 space-y-3 text-sm leading-7 text-[#56645a]">
                <div>
                  <dt className="font-medium text-[#203126]">銀行名</dt>
                  <dd>三井住友銀行</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#203126]">口座名</dt>
                  <dd>世田谷グレースチャーチ</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#203126]">店番号</dt>
                  <dd>597</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#203126]">口座番号</dt>
                  <dd>普通 7212511</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-[30px] border border-[#dfe7d6] bg-white p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <p className="mb-4 text-5xl leading-none text-[#83996e]">3</p>
              <h3 className="text-2xl text-[#203126]">オンライン（クレジットカード）で</h3>
              <p className="mt-4 text-sm leading-7 text-[#56645a]">
                Squareのページからオンラインで献金できます。
              </p>
              <div className="mt-6">
                <a href={givingUrl} target="_blank" rel="noreferrer" className={primaryButtonClass}>
                  カードで献金する
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ChristianityPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">キリスト教について</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            「ニューライフ」冊子の流れに沿って、キリスト教の中心的なメッセージを17枚のカードにまとめました。
            初めての方も、人生の問いから希望まで順番に読み進められます。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-6">
          <div className="max-w-3xl">
            <p className={eyebrowClass}>読み方</p>
            <h2 className={sectionTitleClass}>1から順番に読み進める流れです</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">
              章ごとの見出しを目印にしながら、カード番号の順に読んでください。
              キリスト教の中心的なメッセージを、人生の問いから応答までたどれるようにしています。
            </p>
          </div>
          {newLifeBookletChapters.map((chapter) => {
            const chapterCards = newLifeBookletCards.filter((card) => card.page >= chapter.start && card.page <= chapter.end);

            return (
              <div key={chapter.title}>
                <div className="mb-8 border-t border-[#e5ecdd] pt-8">
                  <p className={eyebrowClass}>
                    {String(chapter.start).padStart(2, "0")} - {String(chapter.end).padStart(2, "0")}
                  </p>
                  <h2 className={sectionTitleClass}>{chapter.title}</h2>
                  <p className="max-w-3xl text-sm leading-7 text-[#56645a] sm:text-base">{chapter.description}</p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                  {chapterCards.map((card) => (
                    <div key={card.page} className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                      <p className="mb-5 text-5xl leading-none text-[#83996e]">{String(card.page).padStart(2, "0")}</p>
                      <h3 className="mb-4 text-2xl leading-tight text-[#203126]">{card.title}</h3>
                      <div className="space-y-3 text-sm leading-7 text-[#56645a]">
                        {card.body.map((paragraph, index) => (
                          <p key={`${card.page}-${index}`}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="overflow-hidden rounded-[32px] border border-white/70 shadow-[0_24px_70px_rgba(60,88,65,0.14)]">
            <ImageWithFallback src={christianityBibleStudyImg} alt="開かれた聖書" className="h-full min-h-[360px] w-full object-cover" />
          </div>
          <div>
            <h2 className={sectionTitleClass}>読んだあとに</h2>
            <div className="space-y-5 text-sm leading-7 text-[#56645a] sm:text-base">
              <p>ここまで読んで、気になったことやわからないことがあれば、ぜひそのまま質問してください。</p>
              <p>教会では、聖書を一緒に読みながら、キリスト教についてゆっくり話すことができます。</p>
              <p>まだ信じる準備ができていなくても、知りたい気持ちがあれば歓迎しています。</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <InternalLink href="/access#contact" className={primaryButtonClass}>
                お問い合わせ
              </InternalLink>
              <InternalLink href="/welcome" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]">
                初めての方へ
              </InternalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AccessPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">アクセス</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            初めての方でも迷わず来られるように、場所、時間、地図、連絡先をまとめています。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="rounded-[32px] border border-[#e4eadf] bg-white p-8 shadow-[0_18px_45px_rgba(83,110,76,0.08)]">
            <h2 className={sectionTitleClass}>場所</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">
              世田谷区羽根木1-19-2
              <br />
              京王井の頭線 新代田駅から徒歩2分
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-[24px] bg-[#f5f8ef] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">子どもクラス</p>
                <p className="mt-1 text-lg text-[#203126]">14:00 - 14:45</p>
              </div>
              <div className="rounded-[24px] bg-[#f5f8ef] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">礼拝</p>
                <p className="mt-1 text-lg text-[#203126]">15:00 - 16:30</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-7 text-[#56645a] sm:text-base">
              <p>新代田駅からの道順や入口がわかりにくい場合は、事前にお気軽にご連絡ください。</p>
              <p>初めての方が安心して来られるよう、できるだけわかりやすくご案内します。</p>
              <p>建物の入口には、世田谷グレースチャーチの案内看板があります。</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white p-3 shadow-[0_20px_60px_rgba(79,107,73,0.12)]">
            <iframe
              title="世田谷グレースチャーチ 地図"
              src="https://www.google.com/maps?q=%E4%B8%96%E7%94%B0%E8%B0%B7%E3%82%B0%E3%83%AC%E3%83%BC%E3%82%B9%E3%83%81%E3%83%A3%E3%83%BC%E3%83%81&ll=35.6631148,139.659538&z=17&output=embed"
              className="h-80 w-full rounded-[24px] border-0 md:h-[34rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="bg-[#eff4e8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[30px] border border-[#edf1e7] bg-white p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <h2 className={sectionTitleClass}>建物の雰囲気</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                礼拝は日本宣教会 代田教会の建物で行っています。
                初めての方は、入口の案内看板を目印にお越しください。
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <ImageWithFallback src={welcomePlaceholderImages.arrival} alt="教会の建物入口" className="h-40 w-full rounded-[22px] object-cover" />
                <ImageWithFallback src={welcomePlaceholderImages.entrance} alt="入口付近の案内看板" className="h-40 w-full rounded-[22px] object-cover" />
              </div>
            </div>
            <div id="contact" className="scroll-mt-24 rounded-[30px] border border-[#edf1e7] bg-white p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
              <h2 className={sectionTitleClass}>お問い合わせ</h2>
              <p className="text-sm leading-7 text-[#56645a] sm:text-base">
                初めて来られる前に確認したいことがあれば、お気軽にご連絡ください。
              </p>
              <ContactForm />
              <div className="mt-6 flex flex-wrap gap-3">
                <InternalLink href="/welcome" className="inline-flex items-center justify-center rounded-full border border-[#cfdbc6] bg-[#f7faf3] px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#edf4e5]">
                  初めての方へ
                </InternalLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CommunityPage() {
  const communityItems = [
    {
      title: "コミュニティグループ",
      text: "少人数で集まり、近況を分かち合い、聖書を読み、お祈りする時間です。日曜日の礼拝だけでは話しきれないことも、ゆっくり分かち合えます。",
      image: communityGroupImg,
      alt: "コミュニティグループの集まり",
    },
    {
      title: "子ども・家族",
      text: "お子さま連れのご家族も歓迎しています。日曜日には子どもクラスがあり、家族で安心して参加できるように心がけています。",
      image: communityChildrenFamilyImg,
      alt: "子ども向けの集まり",
    },
    {
      title: "礼拝後の交わり",
      text: "礼拝の後には、お茶を飲みながら自然に話せる時間があります。初めての方も、無理なく雰囲気を知ることができます。",
      image: communityFellowshipAfterWorshipImg,
      alt: "礼拝後の交わり",
    },
    {
      title: "音楽の集まり",
      text: "ときには、コーラスや音楽を通して一緒に時間を過ごすこともあります。歌うことを通して、年齢や背景を越えて自然につながる機会になります。",
      image: communityChoirImg,
      alt: "コーラスの集まり",
      imageClassName: "object-right",
    },
  ];

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">集まり</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            教会の生活は、日曜日の礼拝だけでは終わりません。
            少人数で話す時間、子どもたちのための集まり、音楽や交わりの時間を通して、少しずつ人とつながることができます。
            初めての方も、気になる集まりがあればお気軽にお問い合わせください。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {communityItems.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ef_100%)] shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                {item.image ? (
                  <ImageWithFallback src={item.image} alt={item.alt || item.title} className={`aspect-[16/10] w-full object-cover ${item.imageClassName || ""}`} />
                ) : null}
                <div className="p-8">
                  <h2 className="mb-4 text-2xl leading-tight text-[#203126]">{item.title}</h2>
                  <p className="text-sm leading-7 text-[#56645a]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid overflow-hidden rounded-[34px] border border-[#dfe7d6] bg-[#f7f9f4] shadow-[0_24px_60px_rgba(91,120,84,0.08)] lg:grid-cols-[1.05fr_0.95fr]">
            <ImageWithFallback src={communityNotoServiceImg} alt="能登半島での支援活動" className="h-full min-h-[320px] w-full object-cover" />
            <div className="p-8 lg:p-10">
              <p className={eyebrowClass}>地域への働き</p>
              <h2 className={sectionTitleClass}>助けを必要としている場所へ</h2>
              <div className="space-y-4 text-sm leading-7 text-[#56645a] sm:text-base">
                <p>
                  世田谷での歩みを大切にしながら、助けを必要としている場所に出かけて仕えることもあります。
                  能登半島での支援活動のように、教会の外にある具体的な必要にも心を向けています。
                </p>
                <p>
                  私たちにできることは小さくても、祈り、時間、手を動かす奉仕を通して、
                  隣人を愛することを学んでいます。
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10 rounded-[30px] border border-[#dfe7d6] bg-[#f7f9f4] p-8 text-center">
            <h2 className="text-2xl leading-tight text-[#203126]">参加について知りたい方へ</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#56645a]">
              日程や場所は集まりによって異なります。気になる集まりがあれば、お問い合わせからお気軽にご連絡ください。
            </p>
            <div className="mt-6">
              <InternalLink href="/access#contact" className={primaryButtonClass}>
                お問い合わせ
              </InternalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function EventsPage() {
  const eventCard = (event: (typeof events)[number]) => (
    <article key={event.title} className="overflow-hidden rounded-[30px] border border-[#dfe7d6] bg-white shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
      <InternalLink href={`/events/${event.slug}`} className="flex cursor-pointer items-center justify-center bg-[#f4f7ef] p-4 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#70825d]">
        <ImageWithFallback src={getEventImage(event)} alt={event.title} className="max-h-[34rem] w-full object-contain" />
      </InternalLink>
      <div className="p-7">
        {event.dateLabel || event.date ? (
          <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">{event.dateLabel || event.date}</p>
        ) : null}
        <h2 className="text-2xl text-[#203126]">{event.title}</h2>
        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#56645a]">{event.description || event.summary}</p>
        <div className="mt-6">
          <InternalLink href={`/events/${event.slug}`} className="inline-flex items-center justify-center rounded-full bg-[#83996e] px-5 py-2 text-sm font-medium text-white shadow-[0_10px_20px_rgba(76,106,82,0.18)] transition-colors hover:bg-[#70825d]">
            詳しく見る
          </InternalLink>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">イベント</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            これからのイベントや季節の集まりをまとめています。初めての方も参加しやすい機会があります。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-6">
          {hasUpcomingEvents ? (
            <div>
              <div className="mb-8">
                <p className={eyebrowClass}>これから</p>
                <h2 className={sectionTitleClass}>これからのイベント</h2>
              </div>
              <div className="grid gap-8 md:grid-cols-3">{upcomingEventItems.map(eventCard)}</div>
            </div>
          ) : null}

          {!hasUpcomingEvents && !hasOngoingEvents ? (
            <div>
              <div className="mb-8">
                <p className={eyebrowClass}>これから</p>
                <h2 className={sectionTitleClass}>これからのイベント</h2>
              </div>
              <p className="rounded-[24px] border border-[#dfe7d6] bg-[#f7f9f4] p-6 text-sm leading-7 text-[#56645a]">
                現在、掲載中のこれからのイベントはありません。
              </p>
            </div>
          ) : null}

          {hasOngoingEvents ? (
            <div>
              <div className={hasUpcomingEvents ? "mb-8 border-t border-[#edf1e7] pt-12" : "mb-8"}>
                <p className={eyebrowClass}>定期</p>
                <h2 className={sectionTitleClass}>定期的な集まり</h2>
                {!hasUpcomingEvents ? (
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#56645a] sm:text-base">
                    現在、掲載中の特別イベントはありません。定期的な集まりは下記をご覧ください。
                  </p>
                ) : null}
              </div>
              <div className="grid gap-8 md:grid-cols-3">{ongoingEventItems.map(eventCard)}</div>
            </div>
          ) : null}

          {pastEventItems.length > 0 ? (
            <div>
              <div className="mb-8 border-t border-[#edf1e7] pt-12">
                <p className={eyebrowClass}>過去</p>
                <h2 className={sectionTitleClass}>過去のイベント</h2>
              </div>
              <div className="grid gap-8 md:grid-cols-3">{pastEventItems.map(eventCard)}</div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

export function EventDetailPage({ eventSlug }: { eventSlug?: string }) {
  const event = events.find((item) => item.slug === eventSlug);

  if (!event) {
    return <NotFoundPage />;
  }

  const eventIsPast = event.eventType !== "ongoing" && Boolean(event.date) && getEventCurrentUntilDate(event) < todayIso;
  const noteLinks = event.noteLinks ?? [];
  const noteParts = noteLinks.length
    ? event.notes.split(new RegExp(`(${noteLinks.map((link) => link.text).join("|")})`, "g"))
    : [event.notes];

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrowClass}>イベント</p>
          {event.dateLabel || event.date ? (
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-[#7b8b7f]">{event.dateLabel || event.date}</p>
          ) : null}
          <h1 className="mb-6 max-w-4xl text-4xl leading-tight text-[#203126] sm:text-5xl">{event.title}</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">{event.summary || event.description}</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="overflow-hidden rounded-[32px] border border-[#eef2e7] bg-[#f4f7ef] p-4 shadow-[0_24px_70px_rgba(60,88,65,0.12)]">
            <ImageWithFallback src={getEventImage(event)} alt={event.title} className="max-h-[38rem] w-full object-contain" />
          </div>
          <div>
            <h2 className={sectionTitleClass}>イベントについて</h2>
            <p className="whitespace-pre-line text-sm leading-7 text-[#56645a] sm:text-base">{event.description || event.summary}</p>
            {event.slug === churchLunchEvent.slug ? (
              <aside className="mt-6 rounded-[20px] border border-[#e7d6ae] bg-[#fff8e8] p-5 text-sm leading-7 text-[#604b25]">
                <p className="font-semibold">グレーススクールについて</p>
                <p>11月22日（日）のグレーススクール（子どもクラス）はお休みです。</p>
              </aside>
            ) : null}
            {event.slug === "grace-school" ? <GraceSchoolNotice /> : null}
            {eventIsPast ? (
              <div className="mt-6 rounded-[24px] border border-[#dfe7d6] bg-[#f7f9f4] p-6 text-sm leading-7 text-[#56645a]">
                <p className="font-medium text-[#203126]">このイベントは終了しました。</p>
                <p className="mt-2">
                  今後のイベントや集まりも予定しています。ぜひイベント一覧をご覧ください。
                </p>
              </div>
            ) : null}
            {!eventIsPast && event.notes ? (
              <p className="mt-4 text-sm leading-7 text-[#70825d]">
                {noteParts.map((text, index) => {
                  const link = noteLinks.find((item) => item.text === text);
                  return link ? (
                    <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#304034]">
                      {text}
                    </a>
                  ) : text;
                })}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {!eventIsPast && event.applicationUrl ? (
                <a
                  href={event.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={primaryButtonClass}
                >
                  {event.applicationLabel || "参加申し込み"}
                </a>
              ) : null}
              {!eventIsPast ? (
                <InternalLink
                  href={`/access#contact`}
                  className={event.applicationUrl ? "inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]" : primaryButtonClass}
                >
                  お問い合わせ
                </InternalLink>
              ) : null}
              <InternalLink href="/events" className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-6 py-3 text-sm font-medium text-[#70825d] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b7c8aa] hover:bg-[#f5f8ef]">
                イベント一覧へ
              </InternalLink>
              {!eventIsPast && event.venueUrl ? (
                <a href={event.venueUrl} target="_blank" rel="noreferrer" className={primaryButtonClass}>
                  会場へのアクセス
                </a>
              ) : !eventIsPast ? (
                <InternalLink href="/access" className={primaryButtonClass}>
                  アクセスを見る
                </InternalLink>
              ) : null}
            </div>
          </div>
        </div>
        {event.slug === churchLunchEvent.slug ? (
          <figure className="mx-auto mt-14 max-w-5xl px-6">
            <h2 className={sectionTitleClass}>集合場所の地図</h2>
            <p className="mb-5 text-sm leading-7 text-[#56645a]">羽根木公園の「北の広場」にお集まりください。地図の赤い丸が集合場所です。最寄り駅は京王井の頭線「東松原駅」です。</p>
            <a href={eventKyokaiRanchiMapImg.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-[24px] border border-[#dfe7d6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#70825d]">
              <ImageWithFallback src={eventKyokaiRanchiMapImg} alt="羽根木公園の案内図。公園の北側、東松原駅口近くの「北の広場」が赤い丸と矢印で示されています。" className="h-auto w-full" loading="lazy" />
            </a>
            <figcaption className="mt-3 text-sm text-[#56645a]">地図をタップすると拡大できます。</figcaption>
          </figure>
        ) : null}
      </section>
    </>
  );
}

export function StaffPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrowClass}>スタッフ</p>
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">スタッフ</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            世田谷グレースチャーチで礼拝、学び、音楽、地域への働きを支えているスタッフを紹介します。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {staffMembers.map((member) => (
              <article key={member.email || member.name} className="overflow-hidden rounded-[30px] border border-[#dfe7d6] bg-white shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
                <div className="flex items-center justify-center bg-[#f4f7ef] p-6">
                  <ImageWithFallback src={member.imageUrl || pastorImg} alt={member.name} loading="lazy" decoding="async" className="aspect-square w-full max-w-sm rounded-[24px] object-cover object-top" />
                </div>
                <div className="p-7">
                  <h2 className="text-2xl text-[#203126]">{member.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#56645a]">{member.bio}</p>
                  {member.hobbies ? (
                    <p className="mt-4 text-sm leading-7 text-[#70825d]">趣味：{member.hobbies}</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const beliefPoints = [
  "神は主権を持つ創造主であり王である。神様を世界に反映させ、神様に代わって支配するために、人間を神様のかたちをもらって創造された。神は人類と契約（covenant）を結び、人類は多大な祝福を受けたが、最初の人間アダムは神の言葉に反抗し（罪）、世界を永遠に変えてしまった。",
  "しかし、神は恵み深い神であり、憐れみと愛に満ちておられるので、直ちに人類を罪から救い、堕落した世界を回復させるために救いのご計画を立てられた。神は、いつの日か、世界の罪の問題を解決する救い主を遣わすと約束された。この救い主は、アダムが失敗したすべての方法を成功させ、神が人類と交わした契約を成就させるのである。",
  "旧約聖書に記された神の民の歴史を通して、人類は、神がご自分に対してどんなに親切であっても、主の命令に忠実であり続けることができないことを示したのである。この話では、救い主の必要性が強調され、さらにその救い主を送るという神の恵み深い約束がなされています。",
  "２０００年前、ベツレヘムでイエス・キリストは、神の約束が成就して処女から生まれた。イエスは恵みとまことに満ちておられ、罪のない人生を送られました。３年間の宣教の後、エルサレムにて十字架上でご自分の民のために犠牲的な死を遂げ、彼を信じる者が、一人として滅びることなく、永遠のいのちを持つためである。イエスは新しい契約を成就させ、すべてのご自分の民の救いを確保された。",
  "イエスは、死んでから３日後に墓からよみがえり（イースター）、ご自分がサタン、罪、死よりも強いことを証明された。そして、天に昇り、父の右に座ったとき、ついに民の救いを成し遂げられた。",
  "イエスは去る前に、弟子たちに福音の良い知らせを宣べ伝えるために、すべての国々に行くように命じられた。そして、いつの日かこの世に戻って（再臨）、その回復の行為を完成させることを約束された。",
  "私たちは今、教会時代にあり、福音と教会を広めるというイエスの命令に忠実に従っている。新約聖書で観察されるパターンに従って、私たちの教会は長老達（小会）によって運営され、地域の教会の大きな組織（中会）によって監督され、すべての教会（大会）に服従しています。私たちは、すべての長老が教会を指導する義務、祝福を持っていると信じている。どのような教会に対しても、一人の人間が責任を負うことはない。イエスは教会の大牧者であり、ご自分の教会を建て、よみの門もそれに打ち勝つことはできないと約束された。",
  "私たちは、イエスが洗礼（バプテスマ）と聖餐の２つの聖礼典を出されたことを信じる。使徒ペテロは、使徒２章３９節で、神の約束は神の民全員とその子供たちのためのものであると教えた。このため、私たちはクリスチャンになった人と信者の子供たちに洗礼を授けている。洗礼は、契約に入った人のための儀式であり、礼拝で実践している聖餐式は、キリストがご自分の民を養うための恵みの手段の一つです。この二つの聖礼典は、私たちがキリストとの結合を表わし証印するのです。",
  "イエス・キリストの福音は、キリスト教へ入口ではなく、キリスト教の歩む道である。神は私たちに信じる信仰を与えるだけでなく、聖化において成長する力も与えてくださるのです。クリスチャンは恵みのゆえに、信仰によって救われる。真にクリスチャンである者は、自分の人生を通して教会と共に忠実に歩み、日々、罪の悔い改めを深め、罪人を救うことを喜ばれる神への信仰を新たされる。",
];

export function BeliefsPage() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">信仰告白</h1>
            <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
              私たちは、伝統的なキリスト教の信仰に従うプロテスタントの教会です。
              私たちの信仰告白は１６４０年代にさかのぼり、現在も変わっていません。
              また、私たちは長老派の教会であり、日本長老教会と協力して活動しています。
              私たちの牧師は全員、アメリカ長老教会で按手を受けています。
            </p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/70 shadow-[0_24px_70px_rgba(60,88,65,0.14)]">
            <ImageWithFallback src={beliefsHeroImg} alt="レンブラントの絵画" className="h-full min-h-[320px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[30px] border border-[#edf1e7] bg-[linear-gradient(180deg,#ffffff_0%,#f7f9f4_100%)] p-8 shadow-[0_20px_40px_rgba(91,120,84,0.06)]">
            <h2 className={sectionTitleClass}>私たちが信じていること</h2>
            <p className="text-sm leading-7 text-[#56645a] sm:text-base">
              「長老派とは何を信じている教会ですか？」と思われる方もいるかもしれません。
              名前からはわかりにくいかもしれませんが、長老派であるということは、次の基本的な信条を大切にするということです。
            </p>
            <div className="mt-8 space-y-4">
              {beliefPoints.map((point, index) => (
                <div key={point} className="flex gap-4 rounded-[22px] border border-[#e4ecd9] bg-white p-5">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#83996e] text-sm text-white">{index + 1}</span>
                  <p className="text-sm leading-7 text-[#56645a] sm:text-base">{point}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[24px] bg-[#eff4e8] p-6 text-sm leading-7 text-[#56645a]">
              <p>
                私たちの完全な信仰告白は、ウェストミンスター信仰基準に記載されています。
                私たちの協力教団である日本長老教会については、こちらでご覧いただけます。
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="inline-flex items-center justify-center rounded-full bg-[#83996e] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#70825d]" href="http://www.rcj-net.org/resources/WCF/text/">
                  ウェストミンスター信仰基準
                </a>
                <a className="inline-flex items-center justify-center rounded-full border border-[#cbd8c2] bg-white px-5 py-2 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#f7f9f4]" href="http://cms.chorokyokai.jp/">
                  日本長老教会
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SermonsPage() {
  const [trackSermonPlay] = useState(createSermonPlayTracker);
  const prioritySpeakers = ["ジョー・コンドン牧師", "ジェイソン・シェーファー牧師", "岩崎光男"];
  const allSpeakers = [...new Set(sermons.map((sermon) => sermon.speaker))];
  const speakers = [
    "すべて",
    ...prioritySpeakers.filter((speaker) => allSpeakers.includes(speaker)),
    ...allSpeakers.filter((speaker) => !prioritySpeakers.includes(speaker)),
  ];
  const years = ["すべて", ...new Set(sermons.map((sermon) => sermon.date.slice(0, 4)))];
  const availableBooks = new Set(sermons.map((sermon) => sermon.book).filter(Boolean));
  const books = [
    "すべて",
    ...bibleBookOrder.filter((book) => availableBooks.has(book)),
    ...[...availableBooks].filter((book) => !bibleBookOrder.includes(book)).sort((a, b) => a.localeCompare(b, "ja")),
  ];
  const [selectedSpeaker, setSelectedSpeaker] = useState("すべて");
  const [selectedYear, setSelectedYear] = useState("すべて");
  const [selectedBook, setSelectedBook] = useState("すべて");
  const [visibleCount, setVisibleCount] = useState(12);
  const [openYoutubeId, setOpenYoutubeId] = useState<number | null>(null);
  const filteredSermons = sermons.filter((sermon) => {
    const speakerMatch = selectedSpeaker === "すべて" ? true : sermon.speaker === selectedSpeaker;
    const yearMatch = selectedYear === "すべて" ? true : sermon.date.startsWith(selectedYear);
    const bookMatch = selectedBook === "すべて" ? true : sermon.book === selectedBook;
    return speakerMatch && yearMatch && bookMatch;
  });
  const visibleSermons = filteredSermons.slice(0, visibleCount);

  useEffect(() => {
    setVisibleCount(12);
    setOpenYoutubeId(null);
  }, [selectedSpeaker, selectedYear, selectedBook]);

  const getYoutubeEmbedUrl = (youtubeUrl: string) => {
    const match = youtubeUrl.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : youtubeUrl;
  };

  return (
    <>
      <section className="bg-[linear-gradient(135deg,#eef4e8_0%,#f8f6f0_100%)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-6 max-w-3xl text-4xl leading-tight text-[#203126] sm:text-5xl">説教</h1>
          <p className="max-w-3xl text-base leading-8 text-[#56645a] sm:text-lg">
            これまでのメッセージを一覧でご覧いただけます。話者や聖書の書ごとに絞り込みながら、音声で聞くことができます。
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#56645a]">話者で絞り込む</span>
              <div className="relative">
                <select
                  value={selectedSpeaker}
                  onChange={(event) => setSelectedSpeaker(event.target.value)}
                  className="w-full appearance-none truncate rounded-[18px] border border-[#d9e3d0] bg-white py-3 pl-4 pr-14 text-sm text-[#304034] shadow-sm outline-none transition-colors focus:border-[#83996e]"
                >
                  {speakers.map((speaker) => (
                    <option key={speaker} value={speaker}>
                      {speaker}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#70825d]"
                  strokeWidth={2}
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#56645a]">年で絞り込む</span>
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(event) => setSelectedYear(event.target.value)}
                  className="w-full appearance-none truncate rounded-[18px] border border-[#d9e3d0] bg-white py-3 pl-4 pr-14 text-sm text-[#304034] shadow-sm outline-none transition-colors focus:border-[#83996e]"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year === "すべて" ? "すべての年" : `${year}年`}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#70825d]"
                  strokeWidth={2}
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#56645a]">聖書の書で絞り込む</span>
              <div className="relative">
                <select
                  value={selectedBook}
                  onChange={(event) => setSelectedBook(event.target.value)}
                  className="w-full appearance-none truncate rounded-[18px] border border-[#d9e3d0] bg-white py-3 pl-4 pr-14 text-sm text-[#304034] shadow-sm outline-none transition-colors focus:border-[#83996e]"
                >
                  {books.map((book) => (
                    <option key={book} value={book}>
                      {book === "すべて" ? "すべての書" : book}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#70825d]"
                  strokeWidth={2}
                />
              </div>
            </label>
          </div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm text-[#6b776e]">
              {selectedSpeaker === "すべて" && selectedYear === "すべて" && selectedBook === "すべて"
                ? `全 ${filteredSermons.length} 件`
                : `${filteredSermons.length} 件`}
            </p>
          </div>
          <div className="mx-auto max-w-5xl space-y-5">
            {visibleSermons.map((sermon) => (
              <div key={sermon.id} className="rounded-[28px] border border-[#e8eee1] bg-[linear-gradient(180deg,#ffffff_0%,#f7f9f4_100%)] p-6 shadow-[0_18px_40px_rgba(89,114,80,0.06)]">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#8a968d]">
                      {sermon.dateLabel} ・ {sermon.speaker}
                    </p>
                    <h2 className="mt-3 text-2xl leading-tight text-[#203126]">{sermon.title}</h2>
                    <div className="mt-4 space-y-2 text-sm leading-7 text-[#56645a]">
                      <p>{sermon.passage}</p>
                      {sermon.series ? <p className="text-[#70825d]">{sermon.series}</p> : null}
                      {sermon.description ? <p>{sermon.description}</p> : null}
                      {sermon.notes ? <p className="text-xs text-[#7f8b82]">{sermon.notes}</p> : null}
                    </div>
                  </div>
                  <div className="w-full lg:max-w-xs">
                    {sermon.mp3Url ? (
                      <div className="rounded-[22px] border border-[#dbe5d5] bg-white p-4">
                        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[#7f8b82]">音声</p>
                        <audio controls preload="none" className="w-full" onPlaying={() => trackSermonPlay(sermon)}>
                          <source src={sermon.mp3Url} type="audio/mpeg" />
                          お使いのブラウザでは音声再生に対応していません。
                        </audio>
                      </div>
                    ) : sermon.youtubeUrl ? (
                      <div className="rounded-[22px] border border-[#dbe5d5] bg-white p-4">
                        <button
                          type="button"
                          onClick={() => setOpenYoutubeId((currentId) => (currentId === sermon.id ? null : sermon.id))}
                          className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#83996e] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_30px_rgba(76,106,82,0.18)] transition-colors hover:bg-[#70825d]"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                          {openYoutubeId === sermon.id ? "再生を閉じる" : "ここで再生"}
                        </button>
                        {openYoutubeId === sermon.id ? (
                          <div className="mt-4 overflow-hidden rounded-[18px] border border-[#dbe5d5]">
                            <iframe
                              src={getYoutubeEmbedUrl(sermon.youtubeUrl)}
                              title={`${sermon.dateLabel} ${sermon.title}`}
                              className="aspect-video w-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="rounded-[22px] border border-dashed border-[#dbe5d5] bg-white p-4 text-sm text-[#7f8b82]">
                        この説教のメディアはまだ登録されていません。
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredSermons.length === 0 ? (
            <p className="mx-auto mt-6 max-w-4xl text-sm text-[#6b776e]">この話者の説教はまだありません。</p>
          ) : null}
          {visibleCount < filteredSermons.length ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 12)}
                className="inline-flex items-center justify-center rounded-full border border-[#cfdbc6] bg-[#f7faf3] px-6 py-3 text-sm font-medium text-[#70825d] transition-colors hover:bg-[#edf4e5]"
              >
                もっと見る
              </button>
            </div>
          ) : null}
        </div>
      </section>

    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="bg-[#f8f6f0] py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className={eyebrowClass}>ページが見つかりません</p>
        <h1 className="mb-6 text-4xl text-[#203126] sm:text-5xl">ページが見つかりません</h1>
        <p className="text-base leading-8 text-[#56645a]">お探しのページは移動したか、存在しない可能性があります。</p>
        <div className="mt-8">
          <InternalLink href="/" className={primaryButtonClass}>
            ホームへ戻る
          </InternalLink>
        </div>
      </div>
    </section>
  );
}

export function PageContent({ page, eventSlug }: { page: PageKey; eventSlug?: string }) {
  if (page === "home") return <HomePage />;
  if (page === "welcome") return <WelcomePage />;
  if (page === "about") return <AboutPage />;
  if (page === "beliefs") return <BeliefsPage />;
  if (page === "staff") return <StaffPage />;
  if (page === "worship") return <WorshipPage />;
  if (page === "giving") return <GivingPage />;
  if (page === "christianity") return <ChristianityPage />;
  if (page === "community") return <CommunityPage />;
  if (page === "events") return <EventsPage />;
  if (page === "eventDetail") return <EventDetailPage eventSlug={eventSlug} />;
  if (page === "sermons") return <SermonsPage />;
  if (page === "access") return <AccessPage />;
  return <NotFoundPage />;
}

export function WebsitePage({
  page,
  currentPath = pagePaths[page],
  eventSlug,
}: {
  page: PageKey;
  currentPath?: string;
  eventSlug?: string;
}) {
  return (
    <SiteLayout currentPath={currentPath}>
      <PageContent page={page} eventSlug={eventSlug} />
    </SiteLayout>
  );
}

export default function App() {
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const handleLocationChange = () => {
      setLocationState({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  useEffect(() => {
    if (locationState.pathname === "/" && locationState.hash) {
      const targetId = locationState.hash.replace("#", "");
      const target = document.getElementById(targetId);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [locationState.hash, locationState.pathname]);

  let content: React.ReactNode;
  if (locationState.pathname === "/") {
    content = <HomePage />;
  } else if (locationState.pathname === "/welcome") {
    content = <WelcomePage />;
  } else if (locationState.pathname === "/aboutourchurch" || locationState.pathname === "/about") {
    content = <AboutPage />;
  } else if (locationState.pathname === "/beliefs") {
    content = <BeliefsPage />;
  } else if (locationState.pathname === "/staff") {
    content = <StaffPage />;
  } else if (locationState.pathname === "/worship") {
    content = <WorshipPage />;
  } else if (locationState.pathname === "/giving") {
    content = <GivingPage />;
  } else if (locationState.pathname === "/christianity") {
    content = <ChristianityPage />;
  } else if (locationState.pathname === "/community") {
    content = <CommunityPage />;
  } else if (locationState.pathname === "/events") {
    content = <EventsPage />;
  } else if (locationState.pathname.startsWith("/events/")) {
    content = <EventDetailPage eventSlug={locationState.pathname.split("/").filter(Boolean)[1]} />;
  } else if (locationState.pathname === "/sermons") {
    content = <SermonsPage />;
  } else if (locationState.pathname === "/access") {
    content = <AccessPage />;
  } else {
    content = <NotFoundPage />;
  }

  return <SiteLayout currentPath={locationState.pathname}>{content}</SiteLayout>;
}
