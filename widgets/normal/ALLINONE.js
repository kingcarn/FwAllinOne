/**
 * 全球影视平台 ALL IN ONE (重构版)
 * 核心逻辑: 单一入口自由组合【类型 × 来源/平台 × 地区 × 题材 × 5维排序】
 * 底层基于 TMDB Discover 接口，支持影+剧并发混排与改进后的「近期热门」衰减加权算法
 */

var WidgetMetadata = {
    id: "kc_global_networks",
    title: "KC's 全球影视专区",
    description: "全网聚合筛选（平台 × 地区 × 题材 × 排序）、TMDB 全球热榜趋势、电影公司/厂牌",
    author: "KingCarn",
    version: "2.1.2",
    requiredVersion: "0.0.1",
    site: "NA",
    modules: [
        {
            title: "全网聚合筛选",
            functionName: "loadPlatformList",
            type: "video",
            cacheDuration: 900,
            params: [
                {
                    name: "mediaType",
                    title: "影视类型",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        { title: "🌟 全部 (影+剧)", value: "all" },
                        { title: "🎬 电影 (Movie)", value: "movie" },
                        { title: "📺 剧集 (TV)", value: "tv" }
                    ]
                },
                {
                    name: "provider",
                    title: "来源/平台",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        { title: "🌐 全部来源", value: "all" },
                        { title: "🔴 Netflix (网飞)", value: "netflix" },
                        { title: "🟣 HBO / Max", value: "hbo" },
                        { title: "🔵 Disney+ (迪士尼)", value: "disney" },
                        { title: "🍏 Apple TV+", value: "apple" },
                        { title: "📦 Amazon Prime", value: "amazon" },
                        { title: "🟢 Hulu", value: "hulu" },
                        { title: "🌟 Paramount+", value: "paramount" },
                        { title: "🐧 腾讯视频", value: "tencent" },
                        { title: "🥝 爱奇艺", value: "iqiyi" },
                        { title: "👖 优酷", value: "youku" },
                        { title: "🥭 芒果TV", value: "mango" },
                        { title: "📺 Bilibili", value: "bilibili" },
                        { title: "🇭🇰 TVB (无线电视)", value: "tvb" },
                        { title: "🇭🇰 ViuTV", value: "viutv" },
                        { title: "🇹🇼 LINE TV", value: "linetv" },
                        { title: "🇹🇼 Hami Video", value: "hami" },
                        { title: "🇹🇼 CATCHPLAY", value: "catchplay" },
                        { title: "🇰🇷 tvN", value: "tvn" },
                        { title: "🇰🇷 SBS", value: "sbs" },
                        { title: "🇰🇷 KBS2", value: "kbs2" },
                        { title: "📡 湖南卫视", value: "hunan" },
                        { title: "📡 浙江卫视", value: "zhejiang" },
                        { title: "📡 东方卫视", value: "dragon" },
                        { title: "📡 CCTV-8", value: "cctv8" },
                        { title: "🇺🇸 ABC", value: "abc" },
                        { title: "🌍 国家地理频道", value: "natgeo" }
                    ]
                },
                {
                    name: "region",
                    title: "国家/地区",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        { title: "🌍 全部地区", value: "all" },
                        { title: "🇨🇳 华语 (大陆/港台)", value: "chinese" },
                        { title: "🇨🇳 中国大陆", value: "cn" },
                        { title: "🏮 港台地区", value: "hktw" },
                        { title: "🌎 欧美综合", value: "western" },
                        { title: "🇺🇸 美国", value: "us" },
                        { title: "🇬🇧 英国", value: "gb" },
                        { title: "🇪🇺 欧洲大陆", value: "eu" },
                        { title: "🇯🇵 日本", value: "jp" },
                        { title: "🇰🇷 韩国", value: "kr" },
                        { title: "🇮🇳 印度", value: "in" },
                        { title: "🌏 印泰等亚太", value: "apac" }
                    ]
                },
                {
                    name: "genre",
                    title: "题材流派",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        { title: "🌈 全部题材", value: "all" },
                        { title: "🎭 剧情 (Drama)", value: "drama" },
                        { title: "😂 喜剧 (Comedy)", value: "comedy" },
                        { title: "💥 动作 (Action)", value: "action" },
                        { title: "🧭 冒险 (Adventure)", value: "adventure" },
                        { title: "🛸 科幻 (Sci-Fi)", value: "scifi" },
                        { title: "🐉 奇幻 (Fantasy)", value: "fantasy" },
                        { title: "🔍 悬疑 (Mystery)", value: "mystery" },
                        { title: "😱 惊悚 (Thriller)", value: "thriller" },
                        { title: "👻 恐怖 (Horror)", value: "horror" },
                        { title: "🔪 犯罪 (Crime)", value: "crime" },
                        { title: "❤️ 爱情 (Romance)", value: "romance" },
                        { title: "🎨 动画 (Animation)", value: "animation" },
                        { title: "🎥 纪录片 (Documentary)", value: "documentary" },
                        { title: "🎤 综艺/真人秀", value: "variety" },
                        { title: "⚔️ 战争 (War)", value: "war" },
                        { title: "📜 历史 (History)", value: "history" },
                        { title: "👨‍👩‍👧 家庭 (Family)", value: "family" },
                        { title: "🎵 音乐 (Music)", value: "music" }
                    ]
                },
                {
                    name: "sort_by",
                    title: "排序方式",
                    type: "enumeration",
                    value: "popularity",
                    enumOptions: [
                        { title: "🔥 热门趋势", value: "popularity" },
                        { title: "🌟 近期热门", value: "recent_hot" },
                        { title: "📅 本周热榜 (TMDB)", value: "trending_week" },
                        { title: "⚡ 今日热榜 (TMDB)", value: "trending_day" },
                        { title: "⭐ 评分最高", value: "rating" },
                        { title: "↑ 时间倒序", value: "time_desc" },
                        { title: "↓ 时间正序", value: "time_asc" }
                    ]
                },
                { name: "page", title: "页码", type: "page", startPage: 1 }
            ]
        },
        {
            title: "🌐 全球热榜趋势",
            functionName: "loadTrendingList",
            type: "video",
            cacheDuration: 900,
            params: [
                {
                    name: "mediaType",
                    title: "影视类型",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        { title: "🌟 全部 (影+剧)", value: "all" },
                        { title: "🎬 电影 (Movie)", value: "movie" },
                        { title: "📺 剧集 (TV)", value: "tv" }
                    ]
                },
                {
                    name: "timeWindow",
                    title: "榜单周期",
                    type: "enumeration",
                    value: "week",
                    enumOptions: [
                        { title: "📅 本周全球热榜", value: "week" },
                        { title: "⚡ 今日全球热榜", value: "day" }
                    ]
                },
                { name: "page", title: "页码", type: "page", startPage: 1 }
            ]
        },
        {
            title: "🏛️ 电影公司 / 厂牌",
            functionName: "loadStudioList",
            type: "video",
            cacheDuration: 1800,
            params: [
                {
                    name: "mediaType",
                    title: "影视类型",
                    type: "enumeration",
                    value: "movie",
                    enumOptions: [
                        { title: "🎬 电影 (Movie)", value: "movie" },
                        { title: "📺 剧集 (TV)", value: "tv" },
                        { title: "🌟 全部 (影+剧)", value: "all" }
                    ]
                },
                {
                    name: "company",
                    title: "制作公司/厂牌",
                    type: "enumeration",
                    value: "universal",
                    enumOptions: [
                        { title: "🌍 环球影业 (Universal)", value: "universal" },
                        { title: "⛰️ 派拉蒙 (Paramount)", value: "paramount" },
                        { title: "🗽 哥伦比亚 (Columbia)", value: "columbia" },
                        { title: "🦸 漫威影业 (Marvel)", value: "marvel" },
                        { title: "🏰 迪士尼 (Disney)", value: "disney" },
                        { title: "🎞️ 索尼影业 (Sony)", value: "sony" },
                        { title: "🛡️ 华纳兄弟 (Warner Bros.)", value: "warner" },
                        { title: "📽️ 二十世纪影业 (20th Century)", value: "fox20" },
                        { title: "💡 皮克斯 (Pixar)", value: "pixar" },
                        { title: "🎬 A24", value: "a24" },
                        { title: "🌙 梦工厂 (DreamWorks)", value: "dreamworks" },
                        { title: "🟡 照明娱乐 (Illumination)", value: "illumination" },
                        { title: "🦁 狮门影业 (Lionsgate)", value: "lionsgate" },
                        { title: "⚡ 传奇影业 (Legendary)", value: "legendary" },
                        { title: "🍃 吉卜力工作室 (Ghibli)", value: "ghibli" },
                        { title: "🌸 京都动画 (Kyoto Animation)", value: "kyoto" }
                    ]
                },
                {
                    name: "sort_by",
                    title: "排序方式",
                    type: "enumeration",
                    value: "popularity",
                    enumOptions: [
                        { title: "🔥 热门趋势", value: "popularity" },
                        { title: "🌟 近期热门", value: "recent_hot" },
                        { title: "⭐ 评分最高", value: "rating" },
                        { title: "↑ 时间倒序", value: "time_desc" },
                        { title: "↓ 时间正序", value: "time_asc" }
                    ]
                },
                { name: "page", title: "页码", type: "page", startPage: 1 }
            ]
        }
    ]
};

// ================= 1. 核心映射配置 =================

const PLATFORM_MAP = {
    all:       { network: null, provider: null, region: null, name: "全部" },
    netflix:   { network: "213", provider: "8", region: "US", name: "Netflix" },
    hbo:       { network: "49|3186", provider: "1899|384|118", region: "US", name: "HBO" },
    disney:    { network: "2739", provider: "337", region: "US", name: "Disney+" },
    apple:     { network: "2552", provider: "350", region: "US", name: "Apple TV+" },
    amazon:    { network: "1024", provider: "119", region: "US", name: "Amazon" },
    hulu:      { network: "453", provider: "15", region: "US", name: "Hulu" },
    paramount: { network: "4330", provider: "531", region: "US", name: "Paramount+" },
    tencent:   { network: "2007|3353", provider: "138", region: "CN", name: "腾讯" },
    iqiyi:     { network: "1330", provider: "238", region: "CN", name: "爱奇艺" },
    youku:     { network: "1419", provider: "331", region: "CN", name: "优酷" },
    mango:     { network: "1631", provider: "1944", region: "CN", name: "芒果" },
    bilibili:  { network: "1605", provider: "2280", region: "CN", name: "B站" },
    tvb:       { network: "193", provider: "553", region: "HK", name: "TVB" },
    viutv:     { network: "2146", provider: null, region: "HK", name: "ViuTV" },
    linetv:    { network: "1671", provider: null, region: "TW", name: "LINE TV" },
    hami:      { network: "4571", provider: null, region: "TW", name: "Hami" },
    catchplay: { network: "5002", provider: null, region: "TW", name: "CATCHPLAY" },
    tvn:       { network: "866", provider: null, region: "KR", name: "tvN" },
    sbs:       { network: "156", provider: null, region: "KR", name: "SBS" },
    kbs2:      { network: "342", provider: null, region: "KR", name: "KBS2" },
    hunan:     { network: "952", provider: null, region: "CN", name: "湖南卫视" },
    zhejiang:  { network: "989", provider: null, region: "CN", name: "浙江卫视" },
    dragon:    { network: "1056", provider: null, region: "CN", name: "东方卫视" },
    cctv8:     { network: "521", provider: null, region: "CN", name: "CCTV-8" },
    abc:       { network: "2", provider: null, region: "US", name: "ABC" },
    natgeo:    { network: "43", provider: null, region: "US", name: "国家地理" }
};

const REGION_MAP = {
    all:     "",
    chinese: "CN|HK|TW",
    cn:      "CN",
    hktw:    "HK|TW",
    western: "US|GB|FR|DE|IT|ES|SE|NL|DK|NO|FI|BE|CH|AT|IE|PL",
    us:      "US",
    gb:      "GB",
    eu:      "FR|DE|IT|ES|SE|NL|DK|NO|FI|BE|CH|AT|IE|PL",
    jp:      "JP",
    kr:      "KR",
    in:      "IN",
    apac:    "IN|TH|SG|MY|PH|VN|ID|AU"
};

const STUDIO_MAP = {
    universal:    { ids: "33", name: "环球影业" },
    paramount:    { ids: "4", name: "派拉蒙" },
    columbia:     { ids: "5", name: "哥伦比亚" },
    marvel:       { ids: "420", name: "漫威影业" },
    disney:       { ids: "2|6125", name: "迪士尼" },
    sony:         { ids: "34", name: "索尼影业" },
    warner:       { ids: "174", name: "华纳兄弟" },
    fox20:        { ids: "25|127928", name: "二十世纪影业" },
    pixar:        { ids: "3", name: "皮克斯" },
    a24:          { ids: "41077", name: "A24" },
    dreamworks:   { ids: "521", name: "梦工厂" },
    illumination: { ids: "6704", name: "照明娱乐" },
    lionsgate:    { ids: "1632", name: "狮门影业" },
    legendary:    { ids: "923", name: "传奇影业" },
    ghibli:       { ids: "10342", name: "吉卜力工作室" },
    kyoto:        { ids: "5438", name: "京都动画" }
};

const GENRE_ID_MAP = {
    drama:       { movie: "18", tv: "18" },
    comedy:      { movie: "35", tv: "35" },
    action:      { movie: "28", tv: "10759" },
    adventure:   { movie: "12", tv: "10759" },
    scifi:       { movie: "878", tv: "10765" },
    fantasy:     { movie: "14", tv: "10765" },
    mystery:     { movie: "9648", tv: "9648" },
    thriller:    { movie: "53", tv: "80|9648" },
    horror:      { movie: "27", tv: "9648" },
    crime:       { movie: "80", tv: "80" },
    romance:     { movie: "10749", tv: "10749" },
    animation:   { movie: "16", tv: "16" },
    documentary: { movie: "99", tv: "99" },
    variety:     { movie: null, tv: "10764|10767", tvExclude: "18,16,10766" },
    war:         { movie: "10752", tv: "10768" },
    history:     { movie: "36", tv: "36|10768" },
    family:      { movie: "10751", tv: "10751" },
    music:       { movie: "10402", tv: "10402" }
};

const GENRE_TEXT_MAP = {
    28: "动作", 12: "冒险", 16: "动画", 35: "喜剧", 80: "犯罪", 99: "纪录片",
    18: "剧情", 10751: "家庭", 14: "奇幻", 36: "历史", 27: "恐怖", 10402: "音乐",
    9648: "悬疑", 10749: "爱情", 878: "科幻", 10770: "电视电影", 53: "惊悚",
    10752: "战争", 37: "西部", 10759: "动作冒险", 10764: "真人秀", 10765: "科幻奇幻",
    10767: "脱口秀", 10768: "战争政治"
};

const ASIAN_REGIONS = new Set(["chinese", "cn", "hktw", "jp", "kr", "in", "apac"]);
const ASIAN_CHANNELS = new Set([
    "tencent", "iqiyi", "youku", "mango", "bilibili",
    "tvb", "viutv", "linetv", "hami", "catchplay",
    "tvn", "sbs", "kbs2", "hunan", "zhejiang", "dragon", "cctv8"
]);

const RECENT_HOT_WINDOW_DAYS = 180;
const RECENT_HOT_HALF_LIFE_DAYS = 90;
const BAYESIAN_PRIOR_MEAN = 6.5;
const BAYESIAN_PRIOR_WEIGHT = 20;

// ================= 2. 辅助工具与卡片构建 =================

function formatDate(dateObj) {
    return dateObj.toISOString().split("T")[0];
}

function getDateWindow(daysAgo) {
    const now = new Date();
    const past = new Date(now.getTime() - daysAgo * 86400000);
    return { today: formatDate(now), floor: formatDate(past) };
}

function extractGenreIds(item) {
    if (Array.isArray(item?.genre_ids) && item.genre_ids.length > 0) {
        return item.genre_ids.map(Number).filter(Boolean);
    }
    if (Array.isArray(item?.genres) && item.genres.length > 0) {
        return item.genres.map(g => Number(g && g.id != null ? g.id : g)).filter(Boolean);
    }
    return [];
}

function getGenreText(ids) {
    if (!ids || !Array.isArray(ids)) return "影视";
    const genres = ids.map(id => GENRE_TEXT_MAP[id]).filter(Boolean);
    return genres.length > 0 ? genres.slice(0, 2).join(" / ") : "影视";
}

function buildItem(item, endpointType, platformKey, platformLabel) {
    if (!item) return null;

    const isMovie = endpointType === "movie";
    const title = item.title || item.name;
    if (!title) return null;

    const releaseDate = item.release_date || item.first_air_date || "";
    const year = releaseDate ? releaseDate.slice(0, 4) : "";
    const voteAverage = Number(item.vote_average) || 0;
    const voteCount = Number(item.vote_count) || 0;
    const popularity = Number(item.popularity) || 0;
    const scoreText = voteAverage > 0 ? voteAverage.toFixed(1) : "0.0";
    const genreIds = extractGenreIds(item);
    const genreText = getGenreText(genreIds);

    let typeTag = isMovie ? "🎬" : "📺";
    if (genreIds.includes(16)) typeTag = "🐰";
    if (genreIds.includes(10764) || genreIds.includes(10767)) typeTag = "🎤";

    const tagLabel = platformKey === "all" ? (year || "综合") : platformLabel;

    return {
        id: String(item.id),
        tmdbId: parseInt(item.id, 10),
        type: "tmdb",
        mediaType: endpointType,
        title: title,
        genreTitle: genreText,
        description: `${typeTag} ${tagLabel} | ⭐ ${scoreText}`,
        releaseDate: releaseDate,
        posterPath: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "",
        backdropPath: item.backdrop_path ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}` : "",
        rating: scoreText,
        _rating: voteAverage,
        _voteCount: voteCount,
        _popularity: popularity,
        _dateMs: releaseDate ? Date.parse(releaseDate) || 0 : 0
    };
}

// ================= 3. 查询构建与近期热门算法 =================

function resolveVoteFloor(sortBy, { provider, region, genre, company }) {
    const isGlobal = provider === "all" && region === "all" && genre === "all" && !company;
    const isLowVote = genre === "variety"
        || genre === "documentary"
        || ASIAN_CHANNELS.has(provider)
        || ASIAN_REGIONS.has(region);
    const isNarrow = isLowVote || Boolean(company) || (provider !== "all" && region !== "all");

    if (sortBy === "rating") {
        if (isGlobal) return 50;
        return isNarrow ? 5 : 15;
    }
    if (sortBy === "recent_hot") {
        if (isGlobal) return 10;
        // 亚洲/国内新片新综及纪录片在 TMDB 普遍缺评分人数，放开 vote_count 下限避免漏掉热播/近期条目
        if (isLowVote) return 0;
        return isNarrow ? 1 : 3;
    }
    if (sortBy === "popularity") {
        if (isGlobal) return 5;
        if (isLowVote) return 0;
        return isNarrow ? 1 : 2;
    }
    if (sortBy === "time_desc" && isLowVote) {
        return 0;
    }
    // time_desc / time_asc 默认仅过滤完全无票的无效占位条目
    return 1;
}

function canSupportEndpoint(endpointType, { provider, genre }) {
    const platformConfig = PLATFORM_MAP[provider];
    if (provider !== "all" && platformConfig) {
        if (endpointType === "movie" && !platformConfig.provider) return false;
        if (endpointType === "tv" && !platformConfig.network) return false;
    }
    if (genre !== "all") {
        const genreCfg = GENRE_ID_MAP[genre];
        if (genreCfg && !genreCfg[endpointType]) return false;
    }
    return true;
}

function buildDiscoverParams(
    endpointType,
    { provider, region, genre, company, sort_by, page },
    { voteFloorOverride, windowDays = RECENT_HOT_WINDOW_DAYS, useExcludeGenres = true, tvRecentDateMode = "air_date" } = {}
) {
    const isMovie = endpointType === "movie";
    const { today } = getDateWindow(0);
    const dateKey = isMovie ? "primary_release_date" : "first_air_date";

    const qp = {
        language: "zh-CN",
        page: page,
        include_adult: false
    };
    if (isMovie) {
        qp.include_video = false;
    } else {
        qp.include_null_first_air_dates = false;
    }

    // 1. 来源/平台筛选
    const platformConfig = PLATFORM_MAP[provider];
    if (provider !== "all" && platformConfig) {
        if (isMovie && platformConfig.provider) {
            qp.with_watch_providers = platformConfig.provider;
            qp.watch_region = platformConfig.region || "US";
        } else if (!isMovie && platformConfig.network) {
            qp.with_networks = platformConfig.network;
        }
    }

    // 1.5 制作公司/厂牌筛选（电影公司子模块使用）
    if (company && STUDIO_MAP[company]) {
        qp.with_companies = STUDIO_MAP[company].ids;
    }

    // 2. 地区筛选
    const countryCode = REGION_MAP[region];
    if (countryCode) {
        qp.with_origin_country = countryCode;
    }

    // 3. 题材筛选
    if (genre !== "all" && GENRE_ID_MAP[genre]) {
        const genreCfg = GENRE_ID_MAP[genre];
        const genreId = genreCfg[endpointType];
        if (genreId) qp.with_genres = genreId;
        if (useExcludeGenres && !isMovie && genreCfg.tvExclude) {
            qp.without_genres = genreCfg.tvExclude;
        }
    }

    // 4. 排序与时间窗口
    const voteFloor = voteFloorOverride !== undefined
        ? voteFloorOverride
        : resolveVoteFloor(sort_by, { provider, region, genre, company });

    if (voteFloor > 0) {
        qp["vote_count.gte"] = voteFloor;
    }

    if (sort_by === "popularity") {
        qp.sort_by = "popularity.desc";
    } else if (sort_by === "recent_hot") {
        qp.sort_by = "popularity.desc";
        if (windowDays && windowDays > 0) {
            const { floor } = getDateWindow(windowDays);
            if (isMovie) {
                qp["primary_release_date.gte"] = floor;
                qp["primary_release_date.lte"] = today;
            } else if (tvRecentDateMode === "first_air_date") {
                // 新开播流：专门打捞近 180 天全新首播但尚未累积多季老热度的黑马新剧/新综
                qp["first_air_date.gte"] = floor;
                qp["first_air_date.lte"] = today;
            } else {
                // 在更流：用 air_date 卡最近有更新播出的剧集，避免漏掉老牌续播节目
                qp["air_date.gte"] = floor;
                qp["air_date.lte"] = today;
                qp["first_air_date.lte"] = today;
            }
        } else {
            qp[`${dateKey}.lte`] = today;
        }
    } else if (sort_by === "rating") {
        qp.sort_by = "vote_average.desc";
        qp[`${dateKey}.lte`] = today;
    } else if (sort_by === "time_desc") {
        qp.sort_by = `${dateKey}.desc`;
        qp[`${dateKey}.lte`] = today;
    } else if (sort_by === "time_asc") {
        qp.sort_by = `${dateKey}.asc`;
        qp[`${dateKey}.gte`] = isMovie ? "1920-01-01" : "1950-01-01";
        qp[`${dateKey}.lte`] = today;
    } else {
        qp.sort_by = "popularity.desc";
    }

    return qp;
}

/**
 * 近期热门（方案B）：180天已上映窗口 + 对数热度压缩 + 贝叶斯置信评分 + 连续时间衰减
 */
function scoreAndSortRecentHot(items) {
    if (!items || items.length === 0) return items;

    const nowMs = Date.now();
    const maxPop = Math.max(...items.map(i => i._popularity), 0);
    const logPopCap = Math.max(Math.log1p(maxPop), Math.log1p(100));

    items.forEach(item => {
        // 1. 对数热度压缩，避免单部超级大片把其余条目压成0
        const popScore = Math.log1p(Math.max(0, item._popularity)) / logPopCap;

        // 2. 贝叶斯置信评分，防止 1~3 票虚高分抢榜
        const bayes = (item._voteCount > 0 && item._rating > 0)
            ? (item._voteCount * item._rating + BAYESIAN_PRIOR_WEIGHT * BAYESIAN_PRIOR_MEAN)
              / (item._voteCount + BAYESIAN_PRIOR_WEIGHT)
            : 5.5;
        const ratingScore = Math.max(0, Math.min(1, (bayes - 4.0) / 5.0));

        // 3. 连续天数衰减（替代整年阶跃），并用低热度门控防止 0 流量占位词条冲榜
        const daysAgo = item._dateMs > 0
            ? Math.max(0, (nowMs - item._dateMs) / 86400000)
            : RECENT_HOT_WINDOW_DAYS;
        const popGate = Math.min(1, Math.max(0, item._popularity) / 3);
        const freshnessScore = Math.exp(-daysAgo / RECENT_HOT_HALF_LIFE_DAYS) * popGate;

        item._recentScore = 0.45 * popScore + 0.20 * ratingScore + 0.35 * freshnessScore;
    });

    items.sort((a, b) => b._recentScore - a._recentScore);
    return items;
}

function mergeAndSortItems(items, sortBy) {
    if (sortBy === "recent_hot") {
        return scoreAndSortRecentHot(items);
    }
    if (sortBy === "popularity") {
        items.sort((a, b) => b._popularity - a._popularity);
    } else if (sortBy === "rating") {
        items.sort((a, b) => b._rating - a._rating || b._voteCount - a._voteCount);
    } else if (sortBy === "time_desc") {
        items.sort((a, b) => b._dateMs - a._dateMs);
    } else if (sortBy === "time_asc") {
        items.sort((a, b) => (a._dateMs || Number.MAX_SAFE_INTEGER) - (b._dateMs || Number.MAX_SAFE_INTEGER));
    }
    return items;
}

function stripInternalFields(items) {
    return items.map(({ _rating, _voteCount, _popularity, _dateMs, _recentScore, ...publicItem }) => publicItem);
}

// ================= 4. 请求与入口 =================

const VARIETY_EXCLUDED_GENRE_IDS = new Set(
    (GENRE_ID_MAP.variety.tvExclude || "").split(",").map(Number).filter(Boolean)
);

function filterByGenreSanity(results, endpointType, genre) {
    if (endpointType !== "tv" || genre !== "variety") return results;
    return results.filter(item => {
        const ids = extractGenreIds(item);
        // 若宿主适配器未透传 genre_ids，则信任服务端 with_genres/without_genres 结果不误杀
        if (ids.length === 0) return true;
        const hasVarietyTag = ids.includes(10764) || ids.includes(10767);
        const hasDramaTag = ids.some(id => VARIETY_EXCLUDED_GENRE_IDS.has(id));
        return hasVarietyTag && !hasDramaTag;
    });
}

const TMDB_MAX_CONCURRENT = 6;
const TMDB_RAW_CACHE_TTL_MS = 120000;
const TMDB_RAW_CACHE_MAX_ENTRIES = 100;
const TMDB_RAW_CACHE = new Map();
const TMDB_INFLIGHT = new Map();
const TMDB_HIGH_QUEUE = [];
const TMDB_LOW_QUEUE = [];
let tmdbActiveCount = 0;

function waitMs(ms) {
    if (ms > 0 && typeof setTimeout === "function") {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    return Promise.resolve();
}

function buildTmdbRawKey(endpoint, params) {
    const qp = params || {};
    const query = Object.keys(qp)
        .filter(k => qp[k] !== undefined && qp[k] !== null)
        .sort()
        .map(k => `${k}=${qp[k]}`)
        .join("&");
    return `${endpoint}?${query}`;
}

function acquireTmdbSlot(priority) {
    if (tmdbActiveCount < TMDB_MAX_CONCURRENT) {
        tmdbActiveCount += 1;
        return Promise.resolve();
    }
    return new Promise(resolve => {
        if (priority === "low") TMDB_LOW_QUEUE.push(resolve);
        else TMDB_HIGH_QUEUE.push(resolve);
    });
}

function releaseTmdbSlot() {
    const next = TMDB_HIGH_QUEUE.shift() || TMDB_LOW_QUEUE.shift();
    if (next) {
        next();
        return;
    }
    tmdbActiveCount = Math.max(0, tmdbActiveCount - 1);
}

/**
 * 统一托管所有 TMDB 请求：全局限流(最多 6 并发，前台优先于预加载)、同参在途合并、
 * 短时原文缓存、以及短暂服务端异常退避重试，避免首页多行并发触发 TMDB 限流报错。
 */
function tmdbGetQueued(endpoint, qp, priority = "high") {
    const rawKey = buildTmdbRawKey(endpoint, qp);
    const cached = TMDB_RAW_CACHE.get(rawKey);
    if (cached && Date.now() <= cached.expiresAt) {
        return Promise.resolve(cached.data);
    }
    if (cached) TMDB_RAW_CACHE.delete(rawKey);

    const inflight = TMDB_INFLIGHT.get(rawKey);
    if (inflight) return inflight;

    const maxAttempts = priority === "low" ? 1 : 3;
    const task = (async () => {
        let lastError = null;
        for (let attemptIdx = 0; attemptIdx < maxAttempts; attemptIdx++) {
            await acquireTmdbSlot(priority);
            try {
                const res = await Widget.tmdb.get(endpoint, { params: qp });
                if (res && typeof res === "object") {
                    if (TMDB_RAW_CACHE.size >= TMDB_RAW_CACHE_MAX_ENTRIES) {
                        const oldest = TMDB_RAW_CACHE.keys().next().value;
                        if (oldest !== undefined) TMDB_RAW_CACHE.delete(oldest);
                    }
                    TMDB_RAW_CACHE.set(rawKey, {
                        data: res,
                        expiresAt: Date.now() + TMDB_RAW_CACHE_TTL_MS
                    });
                }
                return res;
            } catch (err) {
                lastError = err;
            } finally {
                releaseTmdbSlot();
            }
            if (attemptIdx < maxAttempts - 1) {
                await waitMs(attemptIdx === 0 ? 250 : 600);
            }
        }
        throw lastError;
    })();

    const guarded = task.finally(() => {
        TMDB_INFLIGHT.delete(rawKey);
    });
    TMDB_INFLIGHT.set(rawKey, guarded);
    return guarded;
}

async function queryDiscoverStep(endpoint, endpointType, options, paramOverrides) {
    const qp = buildDiscoverParams(endpointType, options, paramOverrides);
    const priority = options._priority || "high";
    try {
        const res = await tmdbGetQueued(endpoint, qp, priority);
        const raw = res?.results || [];
        const filtered = filterByGenreSanity(raw, endpointType, options.genre);
        const totalPages = (typeof res?.total_pages === "number" && res.total_pages >= 0) ? res.total_pages : null;
        return { qp, raw, filtered, totalPages, error: null };
    } catch (err) {
        const msg = err && err.message ? err.message : String(err);
        return { qp, raw: [], filtered: [], totalPages: null, error: msg };
    }
}

const RESOLVED_MODE_CACHE = {};
const ENDPOINT_MAX_PAGE_CACHE = {};
const TRENDING_MAX_PAGE_CACHE = {};
const PAGE_CACHE_TTL_MS = 180000;
const PAGE_CACHE_MAX_ENTRIES = 60;
const PAGE_RESULT_CACHE = new Map();

function getModeCacheKey(endpointType, { provider, region, genre, company, sort_by }) {
    return `${endpointType}|${provider}|${region}|${genre}|${company || ""}|${sort_by}`;
}

function recordMaxPage(cache, cacheKey, page, rawLength, totalPages) {
    if (totalPages !== null) {
        cache[cacheKey] = totalPages;
        return;
    }
    if (rawLength === 0) {
        const prevMax = Math.max(0, page - 1);
        cache[cacheKey] = cache[cacheKey] !== undefined ? Math.min(cache[cacheKey], prevMax) : prevMax;
    }
}

function dedupeById(items) {
    const seen = new Set();
    const out = [];
    for (const item of items) {
        const key = String(item?.id ?? "");
        if (!key || seen.has(key)) continue;
        seen.add(key);
        out.push(item);
    }
    return out;
}

function clonePublicItems(items) {
    return items.map(item => ({ ...item }));
}

function getCachedPageEntry(cacheKey) {
    const entry = PAGE_RESULT_CACHE.get(cacheKey);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
        PAGE_RESULT_CACHE.delete(cacheKey);
        return null;
    }
    return entry.promise;
}

function storeCachedPagePromise(cacheKey, rawPromise) {
    if (PAGE_RESULT_CACHE.size >= PAGE_CACHE_MAX_ENTRIES) {
        const oldestKey = PAGE_RESULT_CACHE.keys().next().value;
        if (oldestKey !== undefined) PAGE_RESULT_CACHE.delete(oldestKey);
    }
    const guarded = rawPromise.then(payload => {
        if (!payload || payload.shouldCache === false || (payload.items[0] && payload.items[0].type === "text")) {
            PAGE_RESULT_CACHE.delete(cacheKey);
        }
        return payload;
    }, err => {
        PAGE_RESULT_CACHE.delete(cacheKey);
        throw err;
    });
    PAGE_RESULT_CACHE.set(cacheKey, {
        promise: guarded,
        expiresAt: Date.now() + PAGE_CACHE_TTL_MS
    });
    return guarded;
}

/** 命中页缓存（或合流在途预加载），并在 page >= 2 且确定仍有下一页时于返回后静默预热 page + 1 */
async function executeWithPageCache(cacheKey, page, runPage, makeNextKey, runNextPage) {
    let promise = getCachedPageEntry(cacheKey);
    if (!promise) {
        promise = storeCachedPagePromise(cacheKey, runPage());
    }
    const payload = await promise;
    if (page >= 2 && payload.hasMore && payload.items.length > 0 && payload.items[0].type !== "text") {
        const nextPage = page + 1;
        const nextKey = makeNextKey(nextPage);
        Promise.resolve().then(() => {
            if (!getCachedPageEntry(nextKey)) {
                storeCachedPagePromise(nextKey, runNextPage(nextPage)).catch(() => {});
            }
        });
    }
    return clonePublicItems(payload.items);
}

async function fetchEndpoint(endpointType, options) {
    const platformLabel = PLATFORM_MAP[options.provider]?.name || "全部";
    const endpoint = `/discover/${endpointType}`;
    const cacheKey = getModeCacheKey(endpointType, options);

    // 翻页终点剪枝：若首屏/前页已明确 total_pages（或 0 条终点），直接跳过已耗尽端点，避免拖慢另一端或空等 RTT
    const knownMaxPage = ENDPOINT_MAX_PAGE_CACHE[cacheKey];
    if (options.page > 1 && knownMaxPage !== undefined && options.page > knownMaxPage) {
        return { items: [], trace: `eof(${knownMaxPage})`, hasMore: false };
    }

    const baseOverrides = options.page > 1 && RESOLVED_MODE_CACHE[cacheKey]
        ? { ...RESOLVED_MODE_CACHE[cacheKey] }
        : {};
    let winningOverrides = { ...baseOverrides };

    // 剧集「近期热门」首屏将主在更流与新首播流并发发出，省掉一轮串行网络往返
    const preloadedPremPromise = (
        options.page === 1 && options.sort_by === "recent_hot" && endpointType === "tv" && !baseOverrides.windowDays
    )
        ? queryDiscoverStep(endpoint, endpointType, options, { ...baseOverrides, tvRecentDateMode: "first_air_date" })
        : null;

    let [attempt, preloadedPremAttempt] = await Promise.all([
        queryDiscoverStep(endpoint, endpointType, options, baseOverrides),
        preloadedPremPromise
    ]);
    let winningAttempt = attempt;
    let results = attempt.filtered;
    let hasSuccess = !attempt.error;
    let lastError = attempt.error;
    const trace = [
        attempt.error ? `1:err=${attempt.error}` : `1:raw=${attempt.raw.length}/ok=${results.length}`
    ];

    const RECENT_SPARSE_THRESHOLD = 15;
    // 仅当服务端正常返回但无数据时才降级放宽门槛，避免服务端限流/异常时加倍重发扩窗请求导致雪崩
    if (!attempt.error && results.length === 0 && options.page === 1 && (attempt.qp["vote_count.gte"] || 0) > 0) {
        const ov = { ...baseOverrides, voteFloorOverride: 0 };
        attempt = await queryDiscoverStep(endpoint, endpointType, options, ov);
        if (!attempt.error) {
            hasSuccess = true;
            winningAttempt = attempt;
        } else {
            lastError = attempt.error;
        }
        results = attempt.filtered;
        if (results.length > 0) winningOverrides = ov;
        trace.push(attempt.error ? `2:err=${attempt.error}` : `2(v0):raw=${attempt.raw.length}/ok=${results.length}`);
    }
    if (!attempt.error && options.page === 1 && options.sort_by === "recent_hot" && results.length < RECENT_SPARSE_THRESHOLD) {
        for (const days of [365, 0]) {
            const ov = { ...baseOverrides, voteFloorOverride: 0, windowDays: days };
            const fb = await queryDiscoverStep(endpoint, endpointType, options, ov);
            if (!fb.error) hasSuccess = true;
            else lastError = fb.error;
            trace.push(fb.error ? `3(d${days}):err=${fb.error}` : `3(d${days}):raw=${fb.raw.length}/ok=${fb.filtered.length}`);
            if (fb.filtered.length > results.length) {
                results = fb.filtered;
                winningOverrides = ov;
                winningAttempt = fb;
            }
            if (fb.error || results.length >= RECENT_SPARSE_THRESHOLD) break;
        }
    }
    const needExcludeFallback = results.length === 0
        && endpointType === "tv"
        && GENRE_ID_MAP[options.genre]?.tvExclude
        && baseOverrides.useExcludeGenres !== false
        && ((!attempt.error && options.page === 1) || (Boolean(attempt.error) && Boolean(attempt.qp.without_genres)));
    if (needExcludeFallback) {
        const retryWindows = (!attempt.error && options.sort_by === "recent_hot" && options.page === 1)
            ? [180, 0]
            : [baseOverrides.windowDays];
        for (const w of retryWindows) {
            const ov = { ...baseOverrides, voteFloorOverride: 0, windowDays: w, useExcludeGenres: false };
            const ex = await queryDiscoverStep(endpoint, endpointType, options, ov);
            if (!ex.error) hasSuccess = true;
            else lastError = ex.error;
            const tag = w === undefined ? "def" : w;
            trace.push(ex.error ? `4(noExcl,${tag}):err=${ex.error}` : `4(noExcl,${tag}):raw=${ex.raw.length}/ok=${ex.filtered.length}`);
            if (ex.filtered.length > 0) {
                results = ex.filtered;
                winningOverrides = ov;
                winningAttempt = ex;
                break;
            }
            if (ex.error) break;
        }
    }

    if (!hasSuccess && lastError) {
        throw new Error(lastError);
    }

    if (options.page === 1 && results.length > 0) {
        RESOLVED_MODE_CACHE[cacheKey] = winningOverrides;
    }
    if (hasSuccess && !winningAttempt.error) {
        recordMaxPage(ENDPOINT_MAX_PAGE_CACHE, cacheKey, options.page, winningAttempt.raw.length, winningAttempt.totalPages);
    }

    const effectiveWindow = winningOverrides.windowDays !== undefined
        ? winningOverrides.windowDays
        : RECENT_HOT_WINDOW_DAYS;
    if (options.page === 1 && options.sort_by === "recent_hot" && endpointType === "tv" && effectiveWindow > 0) {
        const canReusePreload = Boolean(preloadedPremAttempt)
            && winningOverrides.voteFloorOverride === undefined
            && winningOverrides.windowDays === undefined
            && winningOverrides.useExcludeGenres === undefined;
        const premiereAttempt = canReusePreload
            ? preloadedPremAttempt
            : await queryDiscoverStep(endpoint, endpointType, options, {
                ...winningOverrides,
                tvRecentDateMode: "first_air_date"
            });
        if (!premiereAttempt.error && premiereAttempt.filtered.length > 0) {
            results = dedupeById(results.concat(premiereAttempt.filtered));
            trace.push(`prem:raw=${premiereAttempt.raw.length}/ok=${premiereAttempt.filtered.length}`);
        }
    }

    const updatedMaxPage = ENDPOINT_MAX_PAGE_CACHE[cacheKey];
    const hasMore = updatedMaxPage !== undefined
        ? options.page < updatedMaxPage
        : (results.length > 0 && winningAttempt.raw.length > 0);

    const tagKey = options.company || options.provider;
    const tagLabel = options.company
        ? (STUDIO_MAP[options.company]?.name || options.company)
        : platformLabel;

    const items = results
        .map(item => buildItem(item, endpointType, tagKey, tagLabel))
        .filter(Boolean);
    return { items, trace: trace.join(","), hasMore };
}

function buildUnsupportedMessage(options, debugTrace) {
    const scopeName = options.company
        ? (STUDIO_MAP[options.company]?.name || options.company)
        : (PLATFORM_MAP[options.provider]?.name || options.provider);
    if (options.mediaType === "movie" && options.genre === "variety") {
        return "「综艺/真人秀」仅适用于剧集，请将影视类型切换为「剧集」或「全部」。";
    }
    if (options.mediaType === "movie" && options.provider !== "all" && !PLATFORM_MAP[options.provider]?.provider) {
        return `[${scopeName}] 在 TMDB 仅提供剧集/电视网片单，请将影视类型切换为「剧集」或「全部」。`;
    }
    const base = `在当前筛选条件下（${scopeName}）暂无匹配的影视记录，请尝试放宽筛选条件。`;
    return debugTrace ? `${base} [${options.mediaType}/${options.region}/${options.genre}/${options.sort_by} ${debugTrace}]` : base;
}

/** 获取 TMDB 原生全球趋势榜（日榜/周榜），过滤人物词条并记录终点页 */
async function fetchTrendingItems(mediaType, timeWindow, page, priority = "high") {
    const safeType = mediaType === "movie" || mediaType === "tv" ? mediaType : "all";
    const safeWindow = timeWindow === "day" ? "day" : "week";
    const trendKey = `${safeType}|${safeWindow}`;

    const knownMax = TRENDING_MAX_PAGE_CACHE[trendKey];
    if (page > 1 && knownMax !== undefined && page > knownMax) {
        return { items: [], hasMore: false };
    }

    const res = await tmdbGetQueued(`/trending/${safeType}/${safeWindow}`, { language: "zh-CN", page }, priority);
    const raw = res?.results || [];
    const totalPages = (typeof res?.total_pages === "number" && res.total_pages >= 0) ? res.total_pages : null;
    recordMaxPage(TRENDING_MAX_PAGE_CACHE, trendKey, page, raw.length, totalPages);

    const items = raw
        .filter(item => item && item.media_type !== "person")
        .map(item => {
            const endpointType = safeType === "all"
                ? (item.media_type === "tv" ? "tv" : "movie")
                : safeType;
            return buildItem(item, endpointType, "all", "全部");
        })
        .filter(Boolean);

    const updatedMax = TRENDING_MAX_PAGE_CACHE[trendKey];
    const hasMore = updatedMax !== undefined ? page < updatedMax : raw.length > 0;
    return { items, hasMore };
}

/** 运行单页 Trending 查询（供页缓存与下一页预热共用） */
async function executeTrendingPage(mediaType, timeWindow, page, errorLabel, priority = "high") {
    try {
        const { items, hasMore } = await fetchTrendingItems(mediaType, timeWindow, page, priority);
        if (items.length === 0) {
            return {
                items: page === 1
                    ? [{ id: "empty", type: "text", title: "暂无全球热榜数据", description: "TMDB 趋势榜暂未返回条目，请稍后刷新。" }]
                    : [],
                hasMore: false,
                shouldCache: false
            };
        }
        return { items: stripInternalFields(items), hasMore, shouldCache: true };
    } catch (error) {
        console.error(`${errorLabel}:`, error);
        const errMsg = error && error.message ? error.message : String(error || "未知错误");
        return {
            items: [{ id: "error", type: "text", title: `异常: ${errMsg}`, subTitle: errMsg, description: `请求失败: ${errMsg}` }],
            hasMore: false,
            shouldCache: false
        };
    }
}

/** 统一运行 Trending 趋势榜拉取，支持内存页缓存及翻页预热 */
async function runTrendingPipeline(mediaType, timeWindow, page, errorLabel) {
    const safeType = mediaType === "movie" || mediaType === "tv" ? mediaType : "all";
    const safeWindow = timeWindow === "day" ? "day" : "week";
    const makeKey = p => `trend|${safeType}|${safeWindow}|${p}`;
    return executeWithPageCache(
        makeKey(page),
        page,
        () => executeTrendingPage(safeType, safeWindow, page, errorLabel, "high"),
        makeKey,
        nextPage => executeTrendingPage(safeType, safeWindow, nextPage, errorLabel, "low")
    );
}

/** 运行单页 Discover 筛选管线（供页缓存与下一页预热共用） */
async function executeDiscoverPage(options, errorLabel) {
    const endpoints = options.mediaType === "all"
        ? ["movie", "tv"].filter(type => canSupportEndpoint(type, options))
        : (canSupportEndpoint(options.mediaType, options) ? [options.mediaType] : []);

    if (endpoints.length === 0) {
        return {
            items: options.page === 1
                ? [{ id: "unsupported", type: "text", title: "当前组合暂无数据", description: buildUnsupportedMessage(options) }]
                : [],
            hasMore: false,
            shouldCache: false
        };
    }

    try {
        // 影+剧双端并发时允许部分降级：若一端失败而另一端已有结果，仍正常返回成功端数据，避免整行变成错误提示
        const outcomes = await Promise.all(
            endpoints.map(type => fetchEndpoint(type, options).then(
                res => ({ ok: true, res }),
                err => ({ ok: false, error: err })
            ))
        );
        const succeeded = outcomes.filter(o => o.ok).map(o => o.res);
        const failed = outcomes.filter(o => !o.ok).map(o => o.error);

        if (succeeded.length === 0) {
            throw failed[0];
        }

        const debugTrace = succeeded.map(b => b.trace).filter(Boolean).join(" | ");
        let items = succeeded.reduce((acc, b) => acc.concat(b.items), []);
        const hasMore = succeeded.some(b => b.hasMore);

        if (items.length === 0) {
            if (failed.length > 0) throw failed[0];
            if (options.page !== 1) return { items: [], hasMore: false, shouldCache: false };
            const msg = buildUnsupportedMessage(options, debugTrace);
            return {
                items: [{ id: "empty", type: "text", title: `无数据 (${options.genre}/${options.sort_by})`, subTitle: debugTrace, description: msg }],
                hasMore: false,
                shouldCache: false
            };
        }

        if (endpoints.length > 1 || options.sort_by === "recent_hot") {
            items = mergeAndSortItems(items, options.sort_by);
        }

        return { items: stripInternalFields(items), hasMore, shouldCache: failed.length === 0 };
    } catch (error) {
        console.error(`${errorLabel}:`, error);
        const errMsg = error && error.message ? error.message : String(error || "未知错误");
        return {
            items: [{ id: "error", type: "text", title: `异常: ${errMsg}`, subTitle: errMsg, description: `请求失败: ${errMsg}` }],
            hasMore: false,
            shouldCache: false
        };
    }
}

/** 统一运行 Discover 筛选管线，供「全网聚合筛选」与「电影公司/厂牌」共用，含翻页预热 */
async function runDiscoverPipeline(options, errorLabel) {
    const makeKey = p => `disc|${options.mediaType}|${options.provider}|${options.region}|${options.genre}|${options.company || ""}|${options.sort_by}|${p}`;
    return executeWithPageCache(
        makeKey(options.page),
        options.page,
        () => executeDiscoverPage({ ...options, _priority: "high" }, errorLabel),
        makeKey,
        nextPage => executeDiscoverPage({ ...options, page: nextPage, _priority: "low" }, errorLabel)
    );
}

async function loadPlatformList(params = {}) {
    const options = {
        mediaType: params.mediaType || "all",
        provider: params.provider || "all",
        region: params.region || "all",
        genre: params.genre || "all",
        company: "",
        sort_by: params.sort_by || "popularity",
        page: Math.max(1, parseInt(params.page, 10) || 1)
    };

    const isTrendingSort = options.sort_by === "trending_week" || options.sort_by === "trending_day";
    if (isTrendingSort) {
        // TMDB /trending 接口不支持按地区/平台/题材服务端筛选；仅当未叠加额外过滤时直接走 /trending，否则自动降级为近期热门
        if (options.provider === "all" && options.region === "all" && options.genre === "all") {
            return runTrendingPipeline(
                options.mediaType,
                options.sort_by === "trending_day" ? "day" : "week",
                options.page,
                "加载 TMDB 热榜失败"
            );
        }
        options.sort_by = "recent_hot";
    }

    return runDiscoverPipeline(options, "加载全网聚合筛选失败");
}

/** 模块 2：全球热榜趋势 */
async function loadTrendingList(params = {}) {
    return runTrendingPipeline(
        params.mediaType || "all",
        params.timeWindow || "week",
        Math.max(1, parseInt(params.page, 10) || 1),
        "加载全球热榜趋势失败"
    );
}

/** 模块 3：电影公司 / 厂牌 */
async function loadStudioList(params = {}) {
    const company = STUDIO_MAP[params.company] ? params.company : "universal";
    const options = {
        mediaType: params.mediaType || "movie",
        provider: "all",
        region: "all",
        genre: "all",
        company: company,
        sort_by: params.sort_by || "popularity",
        page: Math.max(1, parseInt(params.page, 10) || 1)
    };
    return runDiscoverPipeline(options, "加载电影公司/厂牌失败");
}
