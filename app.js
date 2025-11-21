// ============ 配置与基础数据 ============

// 痛经类型数据（可按你 PRD 再细化）
const DYS_TYPES = [
  {
    typeId: "QZXY",
    name: "气滞血瘀型",
    desc: "多与情绪郁结、压力相关，常见胀痛、刺痛感。",
    tags: ["爱生闷气", "胸闷易怒", "角调"],
  },
  {
    typeId: "HNXY",
    name: "寒凝血瘀型",
    desc: "怕冷、遇寒加重，常常喜欢用热水袋捂肚子。",
    tags: ["手脚冰凉", "痛经剧烈", "徵调"],
  },
  {
    typeId: "SRYZ",
    name: "湿热瘀阻型",
    desc: "下腹坠胀，常伴口苦、烦躁，带下量偏多、颜色偏黄。",
    tags: ["易心烦", "口苦口黏", "商调"],
  },
  {
    typeId: "QXXR",
    name: "气血虚弱型",
    desc: "容易疲倦、乏力，月经量偏少或颜色较淡。",
    tags: ["乏力犯困", "懒得动", "宫调"],
  },
  {
    typeId: "GSBZ",
    name: "肝肾不足型",
    desc: "久病体虚或长期熬夜人群常见，腰酸腿软，经期不规律。",
    tags: ["熬夜党", "腰膝酸软", "羽调"],
  },
];

/**
 * ====================== 歌曲数据说明 ======================
 * 现在假定歌曲都已经由你在【后台/CMS】维护好。
 * 前端只用渲染你给的数据。
 *
 * 你可以：
 * 1）直接改这里的 INITIAL_MUSIC；
 * 2）或者在 index.html 里通过后端模板注入 window.__MUSIC_DATA__，
 *    然后在下面用它覆盖 INITIAL_MUSIC。
 */
const INITIAL_MUSIC = [
  // ===== 示例：你可以直接替换为真实地址 =====
  {
    id: "qxxr-01",
    title: "四面楚歌",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-01.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-02",
    title: "月儿高",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-02.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-03",
    title: "月光奏鸣曲",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-03.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-04",
    title: "高山",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-04.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-05",
    title: "阳春",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-05.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-06",
    title: "流水",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-06.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-07",
    title: "春江花月夜",
    artist: "宫调曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-07.mp3", // TODO: 换成你的地址
    style: "古典音乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-08",
    title: "Energy Flow",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-08.mp3", // TODO: 换成你的地址
    style: "流行乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-09",
    title: "东风破",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-09.mp3", // TODO: 换成你的地址
    style: "流行乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "qxxr-10",
    title: "青花瓷",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qxxr-10.mp3", // TODO: 换成你的地址
    style: "流行乐",
    typeId: "QXXR",
    isLocal: false,
  },
  {
    id: "hnxy-01",
    title: "步步高",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-01.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
    {
    id: "hnxy-02",
    title: "文王操",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-02.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-03",
    title: "出水莲",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-03.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-04",
    title: "紫竹调",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-04.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-05",
    title: "山居吟",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-05.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-06",
    title: "渔歌",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-06.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-07",
    title: "姑苏行",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-07.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-08",
    title: "蕉窗夜雨",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-08.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-09",
    title: "枇杷泉",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-09.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-10",
    title: "樵歌",
    artist: "痛愈乐章官方曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-10.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-11",
    title: "喜相逢",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-11.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-12",
    title: "喜洋洋",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-12.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-13",
    title: "百鸟朝凤（独奏版）",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-13.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-14",
    title: "花好月圆",
    artist: "徴调曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-14.mp3",
    style: "古典音乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-15",
    title: "霍元甲",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-15.mp3",
    style: "流行乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-16",
    title: "龙拳",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-16.mp3",
    style: "流行乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-17",
    title: "派对动物",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-17.mp3",
    style: "流行乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "hnxy-18",
    title: "阳光宅男",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/hnxy-18.mp3",
    style: "流行乐",
    typeId: "HNXY",
    isLocal: false,
  },
  {
    id: "qzxy-01",
    title: "江南好",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-01.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-02",
    title: "春风得意",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-02.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-03",
    title: "灯月交辉",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-03.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-04",
    title: "流水",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-04.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-05",
    title: "寒鸦戏水",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-05.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-06",
    title: "江南丝竹乐《三六》",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-06.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-07",
    title: "胡笳十八拍",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-07.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-08",
    title: "庄周梦蝶（古琴）",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-08.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-09",
    title: "列子御风",
    artist: "角调曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-09.mp3",
    style: "古典音乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-10",
    title: "Complicated",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-10.mp3",
    style: "流行乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-11",
    title: "Uptown Funk",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-11.mp3",
    style: "流行乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-12",
    title: "菊花台",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-12.mp3",
    style: "流行乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "qzxy-13",
    title: "兰亭序",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/qzxy-13.mp3",
    style: "流行乐",
    typeId: "QZXY",
    isLocal: false,
  },
  {
    id: "sryz-01",
    title: "阳春白雪",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-01.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-02",
    title: "阳关三叠（古琴版）",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-02.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-03",
    title: "慨古吟",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-03.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-04",
    title: "长清",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-04.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-05",
    title: "广陵散",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-05.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-06",
    title: "绣金匾（纯音乐）",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-06.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-07",
    title: "鹤鸣九皋",
    artist: "商调曲库",
    duration: 0,
    filePath: "assets/audio/sryz-07.mp3",
    style: "古典音乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "sryz-08",
    title: "起风了",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/sryz-08.mp3",
    style: "流行乐",
    typeId: "SRYZ",
    isLocal: false,
  },
  {
    id: "gsbz-01",
    title: "梅花三弄（古筝独奏）",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-01.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-02",
    title: "秋风词",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-02.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-03",
    title: "乌夜啼",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-03.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-04",
    title: "梁祝（古筝独奏）",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-04.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-05",
    title: "一人静",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-05.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-06",
    title: "稚朝飞",
    artist: "羽调曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-06.mp3",
    style: "古典音乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-07",
    title: "Only Time",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-07.mp3",
    style: "流行乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-08",
    title: "贝加尔湖畔",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-08.mp3",
    style: "流行乐",
    typeId: "GSBZ",
    isLocal: false,
  },
  {
    id: "gsbz-09",
    title: "千里之外（独唱版）",
    artist: "官方曲库",
    duration: 0,
    filePath: "assets/audio/gsbz-09.mp3",
    style: "流行乐",
    typeId: "GSBZ",
    isLocal: false,
  },
];

// 如你在 index.html 中注入 window.__MUSIC_DATA__，这里可以使用：
const BACKEND_MUSIC = Array.isArray(window.__MUSIC_DATA__)
  ? window.__MUSIC_DATA__
  : INITIAL_MUSIC;

// 收藏在 localStorage 的 key
const FAVORITES_KEY = "tyyz_favorites_v2";

// ============ 全局状态 ============

const state = {
  view: "home", // 'home' | 'type-select' | 'music-list' | 'collection'
  selectedTypeId: null,
  filterStyle: "all",
  musicList: [...BACKEND_MUSIC], // 所有音乐（由后台注入）
  favorites: new Set(),
  playlist: [],
  currentMusicId: null,
  isPlaying: false,
};

const dom = {};

// ============ 工具函数 ============

function formatTime(seconds) {
  if (!seconds || !isFinite(seconds)) return "00:00";
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function getTypeById(typeId) {
  return DYS_TYPES.find((t) => t.typeId === typeId);
}

function getMusicById(id) {
  return state.musicList.find((m) => m.id === id);
}

function saveFavorites() {
  try {
    const arr = Array.from(state.favorites);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(arr));
  } catch (e) {
    console.warn("保存收藏失败：", e);
  }
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      state.favorites = new Set(arr);
    }
  } catch (e) {
    console.warn("读取收藏失败：", e);
  }
}

function setView(view) {
  state.view = view;
  render();
}

// ============ 播放控制相关 ============

function initPlayer() {
  dom.audio = document.getElementById("audio");
  dom.btnPrev = document.getElementById("btn-prev");
  dom.btnPlay = document.getElementById("btn-play");
  dom.btnNext = document.getElementById("btn-next");
  dom.progress = document.getElementById("progress");
  dom.volume = document.getElementById("volume");
  dom.currentTime = document.getElementById("current-time");
  dom.duration = document.getElementById("duration");
  dom.playerTitle = document.getElementById("player-title");
  dom.playerArtist = document.getElementById("player-artist");

  dom.btnPrev.addEventListener("click", playPrev);
  dom.btnPlay.addEventListener("click", togglePlay);
  dom.btnNext.addEventListener("click", playNext);

  dom.progress.addEventListener("input", (e) => {
    const audio = dom.audio;
    if (!audio.duration) return;
    const percent = Number(e.target.value) / 100;
    audio.currentTime = audio.duration * percent;
  });

  dom.volume.addEventListener("input", (e) => {
    dom.audio.volume = Number(e.target.value);
  });

  dom.audio.addEventListener("timeupdate", () => {
    const audio = dom.audio;
    dom.currentTime.textContent = formatTime(audio.currentTime);
    if (audio.duration) {
      dom.duration.textContent = formatTime(audio.duration);
      dom.progress.value = ((audio.currentTime / audio.duration) * 100).toFixed(
        0
      );
    }
  });

  dom.audio.addEventListener("loadedmetadata", () => {
    dom.duration.textContent = formatTime(dom.audio.duration);
  });

  dom.audio.addEventListener("ended", () => {
    playNext();
  });
}

function updatePlayerUI() {
  const music = getMusicById(state.currentMusicId);
  if (!music) {
    dom.playerTitle.textContent = "当前未播放";
    dom.playerArtist.textContent = "选择一首歌，让自己慢慢松下来";
    dom.btnPlay.textContent = "▶️";
    return;
  }
  dom.playerTitle.textContent = music.title;
  dom.playerArtist.textContent = music.artist || "";
  dom.btnPlay.textContent = state.isPlaying ? "⏸" : "▶️";
}

function startPlay(musicId, playlistIds) {
  const music = getMusicById(musicId);
  if (!music) return;

  state.currentMusicId = musicId;
  if (Array.isArray(playlistIds) && playlistIds.length > 0) {
    state.playlist = playlistIds;
  } else if (!state.playlist.includes(musicId)) {
    state.playlist = [musicId];
  }

  dom.audio.src = music.filePath;
  dom.audio
    .play()
    .then(() => {
      state.isPlaying = true;
      updatePlayerUI();
    })
    .catch((err) => {
      console.error("播放失败：", err);
      state.isPlaying = false;
      updatePlayerUI();
      alert("音频文件无法播放，请检查链接是否可访问。");
    });
}

function togglePlay() {
  if (!state.currentMusicId) return;
  if (state.isPlaying) {
    dom.audio.pause();
    state.isPlaying = false;
  } else {
    dom.audio
      .play()
      .then(() => {
        state.isPlaying = true;
      })
      .catch((err) => {
        console.error("继续播放失败：", err);
        state.isPlaying = false;
      });
  }
  updatePlayerUI();
}

function playPrev() {
  if (!state.playlist.length || !state.currentMusicId) return;
  const idx = state.playlist.indexOf(state.currentMusicId);
  const prevIdx = (idx - 1 + state.playlist.length) % state.playlist.length;
  startPlay(state.playlist[prevIdx], state.playlist);
}

function playNext() {
  if (!state.playlist.length || !state.currentMusicId) return;
  const idx = state.playlist.indexOf(state.currentMusicId);
  const nextIdx = (idx + 1) % state.playlist.length;
  startPlay(state.playlist[nextIdx], state.playlist);
}

// ============ 视图渲染 ============

function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === state.view);
  });

  switch (state.view) {
    case "home":
      renderHome(app);
      break;
    case "type-select":
      renderTypeSelect(app);
      break;
    case "music-list":
      renderMusicList(app);
      break;
    case "collection":
      renderCollection(app);
      break;
    default:
      renderHome(app);
  }
}

// 首页
// 首页
function renderHome(app) {
  // 顶部主卡片：标题 + 按钮 + 提示
  const topCard = document.createElement("div");
  topCard.className = "card home-main-card";

  topCard.innerHTML = `
    <div class="home-layout">
      <div class="home-hero">
        <div class="hero-badge">💗 经期不止是疼，还值得好好照顾的你</div>
        <h1 class="page-title">痛愈乐章 · 经期疗愈音乐空间</h1>
        <p class="page-subtitle">
          根据不同痛经体质，为你精选对应氛围的音乐与声景。当你有情绪困扰的时候，
          来这里，给自己安静时间。
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="btn-start">
            🌸 立即开始 · 选择痛经类型
          </button>
          <button class="btn btn-secondary btn-sm" id="btn-go-collection">
            ⭐ 查看我的收藏
          </button>
        </div>
        <div class="hero-tips">
        </div>
      </div>

      <div class="home-side glass-card">
        <div class="home-side-inner">
          <div class="home-illustration">
            
            
           
            </div>
          </div>

          <div class="home-side-list">
            <div class="home-chip">
              <div class="home-highlight-title">按痛经类型推荐音乐</div>
              <div class="home-highlight-text">
                不同体质对应不同节奏与情绪氛围，减少“越听越烦躁”的反效果。
              </div>
            </div>
           
            <div class="home-chip">
              <div class="home-highlight-title">匿名收藏 · 自动记忆</div>
              <div class="home-highlight-text">
                喜欢的歌点一颗小星星，下次回来继续听。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  app.appendChild(topCard);

  // 底部扩展卡片：痛经类型快速入口 + 今日推荐歌单
  const bottomCard = document.createElement("div");
  bottomCard.className = "card home-extra-card";

  // 取前 3 个类型做“快速入口”
  const quickTypes = DYS_TYPES.slice(0, 3);

  // 取前 4 首歌做“今日推荐”（没有就空状态）
  const dailyMusic = state.musicList.slice(0, 4);

  bottomCard.innerHTML = `
    <div class="home-extra-layout">
      <!-- 左侧：痛经类型快速入口 -->
      <section>
        <div class="home-section-title">👀 不知道自己是哪一型？先随便点一个试试</div>
        <div class="home-section-sub">
          可以先按「最常见的感受」随便选一型，进到列表里试着听几首，不合适再换。
        </div>
        <div class="home-type-mini-list">
          ${quickTypes
            .map(
              (t) => `
            <div class="home-type-mini" data-type-id="${t.typeId}">
              <div class="home-type-mini-name">${t.name}</div>
              <div class="home-type-mini-tags">
                ${t.tags ? t.tags.join(" · ") : ""}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <!-- 右侧：今日推荐歌单 -->
      <section>
        <div class="home-section-title">🎧 今日推荐 · 先随便听几首</div>
        <div class="home-section-sub">
          随机抽几首曲库里的音乐，让你不用纠结选哪一首，先听着放松一下。
        </div>
        <div class="home-mini-list">
          ${
            dailyMusic.length
              ? dailyMusic
                  .map(
                    (m) => `
              <div class="home-mini-item" data-id="${m.id}">
                <div>
                  <div class="home-mini-title">${m.title}</div>
                  <div class="home-mini-meta">
                    ${(getTypeById(m.typeId)?.name || "未分类") + " · " + (m.style || "疗愈氛围")}
                  </div>
                </div>
                <button class="btn btn-ghost btn-sm" data-action="play-one" data-id="${m.id}">
                  ▶ 播放
                </button>
              </div>
            `
                  )
                  .join("")
              : `<div class="empty-tip">曲库还在准备中，稍后再来看看～</div>`
          }
          ${
            dailyMusic.length
              ? `
          <div class="home-mini-playall">
            <button class="btn btn-primary btn-sm" id="btn-play-daily">
              随机播放这一组
            </button>
          </div>`
              : ""
          }
        </div>
      </section>
    </div>
  `;

  app.appendChild(bottomCard);

  // 事件绑定：顶部按钮
  topCard.querySelector("#btn-start").addEventListener("click", () => {
    setView("type-select");
  });

  topCard.querySelector("#btn-go-collection").addEventListener("click", () => {
    setView("collection");
  });

  // 快速入口：点击某个类型，直接跳到该类型歌单
  bottomCard.querySelectorAll(".home-type-mini").forEach((el) => {
    const typeId = el.dataset.typeId;
    el.addEventListener("click", () => {
      state.selectedTypeId = typeId;
      state.filterStyle = "all";
      setView("music-list");
    });
  });

  // 今日推荐：单首播放
  bottomCard
    .querySelectorAll("[data-action='play-one']")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const ids = dailyMusic.map((m) => m.id);
        if (!ids.length) return;
        startPlay(id, ids);
      });
    });

  // 今日推荐：一键播放整组
  const playDailyBtn = bottomCard.querySelector("#btn-play-daily");
  if (playDailyBtn && dailyMusic.length) {
    const ids = dailyMusic.map((m) => m.id);
    playDailyBtn.addEventListener("click", () => {
      startPlay(ids[0], ids);
    });
  }
}


// 痛经类型选择页
function renderTypeSelect(app) {
  const card = document.createElement("div");
  card.className = "card";

  const hasSelected = !!state.selectedTypeId;
  const selectedType = hasSelected ? getTypeById(state.selectedTypeId) : null;

  card.innerHTML = `
    <div class="page-header-row">
      <div>
        <h1 class="page-title">先了解一下，自己大概属于哪一型</h1>
        <p class="page-subtitle">
          不需要完全精准，只要选一个「最贴近你」的描述就好。之后你随时可以换类型再试。
        </p>
      </div>
      <button class="btn btn-ghost btn-sm" id="btn-back-home">返回首页</button>
    </div>
    <div class="type-grid"></div>
    ${
      hasSelected
        ? `<div style="margin-top:18px;font-size:13px;color:#777;">
            当前选择：<strong>${selectedType?.name || ""}</strong>。
            你可以重新尝试其它类型，或者
            <button class="btn btn-primary btn-sm" id="btn-enter-list">直接进入对应音乐列表</button>
          </div>`
        : ""
    }
  `;

  app.appendChild(card);

  const grid = card.querySelector(".type-grid");

  DYS_TYPES.forEach((t) => {
    const div = document.createElement("div");
    div.className = "type-card";
    div.innerHTML = `
      <div class="type-name">${t.name}</div>
      <div class="type-desc">${t.desc}</div>
      ${
        t.tags?.length
          ? `<div class="type-tag-row">
               ${t.tags
                 .map((tag) => `<span class="type-tag">${tag}</span>`)
                 .join("")}
             </div>`
          : ""
      }
    `;
    div.addEventListener("click", () => {
      state.selectedTypeId = t.typeId;
      state.filterStyle = "all";
      setView("music-list");
    });
    grid.appendChild(div);
  });

  card.querySelector("#btn-back-home").addEventListener("click", () => {
    setView("home");
  });

  const btnEnter = card.querySelector("#btn-enter-list");
  if (btnEnter) {
    btnEnter.addEventListener("click", () => {
      if (!state.selectedTypeId) return;
      setView("music-list");
    });
  }
}

// 音乐列表页（只展示曲库，不提供上传）
function renderMusicList(app) {
  if (!state.selectedTypeId) {
    setView("type-select");
    return;
  }

  const type = getTypeById(state.selectedTypeId);

  const card = document.createElement("div");
  card.className = "card";

  const allMusicOfType = state.musicList.filter(
    (m) => m.typeId === state.selectedTypeId
  );

  const styles = Array.from(
    new Set(allMusicOfType.map((m) => m.style).filter(Boolean))
  );

  const listToShow = allMusicOfType.filter((m) => {
    if (state.filterStyle === "all") return true;
    return m.style === state.filterStyle;
  });

  card.innerHTML = `
    <div class="page-header-row">
      <div>
        <h2 class="page-title" style="font-size:22px;">${type.name} · 对应疗愈音轨</h2>
        <p class="page-subtitle" style="margin-bottom:4px;">
          以下歌曲均已由后台统一配置，你可以随意试听、收藏，找出最适合自己的那几首。
        </p>
      </div>
      <button class="btn btn-ghost btn-sm" id="btn-reselect-type">切换痛经类型</button>
    </div>
    <div class="filter-row">
      <div style="font-size:13px;color:#777;">
        已为你准备 <strong>${allMusicOfType.length}</strong> 首音乐，
        当前筛选结果：<strong>${listToShow.length}</strong> 首
      </div>
      <div style="flex:1;"></div>
      <label style="font-size:13px;color:#777;">
        氛围筛选：
        <select id="select-style">
          <option value="all">全部氛围</option>
          ${styles
            .map(
              (s) =>
                `<option value="${s}" ${
                  s === state.filterStyle ? "selected" : ""
                }>${s}</option>`
            )
            .join("")}
        </select>
      </label>
    </div>
    <div class="music-list" id="music-list"></div>
  `;

  app.appendChild(card);

  card.querySelector("#btn-reselect-type").addEventListener("click", () => {
    setView("type-select");
  });

  const selectStyle = card.querySelector("#select-style");
  selectStyle.addEventListener("change", (e) => {
    state.filterStyle = e.target.value;
    render();
  });

  const listEl = card.querySelector("#music-list");
  if (!listToShow.length) {
    listEl.innerHTML = `<div class="empty-tip">
      当前类型暂时还没有配置歌曲，稍后可以再来看看，或者先去试试其他类型。
    </div>`;
  } else {
    listToShow.forEach((m) => {
      const isFav = state.favorites.has(m.id);
      const item = document.createElement("div");
      item.className = "music-card";
      item.innerHTML = `
        <div class="music-main">
          <div class="music-cover">
            <div class="music-cover-inner">♪</div>
          </div>
          <div class="music-info">
            <div class="music-title">${m.title}</div>
            <div class="music-artist">${m.artist || "疗愈音乐"}</div>
            <div class="music-meta">
              ${
                m.style
                  ? `<span class="music-meta-tag">${m.style}</span>`
                  : ""
              }
              <span class="music-meta-tag">已预设曲库</span>
            </div>
          </div>
        </div>
        <div class="music-actions">
          <button class="btn btn-primary btn-sm" data-action="play" data-id="${
            m.id
          }">▶ 播放</button>
          <button class="btn btn-ghost btn-sm" data-action="fav" data-id="${
            m.id
          }">${isFav ? "★ 已收藏" : "☆ 收藏"}</button>
        </div>
      `;
      listEl.appendChild(item);
    });
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (!id) return;

    if (action === "play") {
      const playlistIds = listToShow.map((x) => x.id);
      startPlay(id, playlistIds);
    } else if (action === "fav") {
      toggleFavorite(id);
      const isFav = state.favorites.has(id);
      btn.textContent = isFav ? "★ 已收藏" : "☆ 收藏";
    }
  });
}

// 收藏列表页
function renderCollection(app) {
  const card = document.createElement("div");
  card.className = "card";

  const favIds = Array.from(state.favorites);
  const favMusic = favIds
    .map((id) => getMusicById(id))
    .filter((m) => !!m);

  card.innerHTML = `
    <div class="page-header-row">
      <div>
        <h1 class="page-title" style="font-size:22px;">我的收藏</h1>
        <p class="page-subtitle">
          这里会记录你点过星标的歌曲，只在当前设备生效，不需要登录账号。
        </p>
      </div>
      <button class="btn btn-ghost btn-sm" id="btn-go-home">返回首页</button>
    </div>
    <div class="music-list" id="collection-list"></div>
  `;

  app.appendChild(card);

  card.querySelector("#btn-go-home").addEventListener("click", () => {
    setView("home");
  });

  const listEl = card.querySelector("#collection-list");
  if (!favMusic.length) {
    listEl.innerHTML = `<div class="empty-tip">
      你还没有任何收藏。可以先从首页选择痛经类型，再把喜欢的几首歌点上星标。
    </div>`;
    return;
  }

  favMusic.forEach((m) => {
    const type = getTypeById(m.typeId);
    const item = document.createElement("div");
    item.className = "music-card";
    item.innerHTML = `
      <div class="music-main">
        <div class="music-cover">
          <div class="music-cover-inner">♡</div>
        </div>
        <div class="music-info">
          <div class="music-title">${m.title}</div>
          <div class="music-artist">${m.artist || "疗愈音乐"}</div>
          <div class="music-meta">
            ${
              type
                ? `<span class="music-meta-tag">${type.name}</span>`
                : ""
            }
            ${m.style ? `<span class="music-meta-tag">${m.style}</span>` : ""}
          </div>
        </div>
      </div>
      <div class="music-actions">
        <button class="btn btn-primary btn-sm" data-action="play" data-id="${
          m.id
        }">▶ 播放</button>
        <button class="btn btn-ghost btn-sm" data-action="unfav" data-id="${
          m.id
        }">取消收藏</button>
      </div>
    `;
    listEl.appendChild(item);
  });

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (!id) return;

    if (action === "play") {
      const playlistIds = favMusic.map((x) => x.id);
      startPlay(id, playlistIds);
    } else if (action === "unfav") {
      toggleFavorite(id);
      render();
    }
  });
}

// ============ 业务动作 ============

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  saveFavorites();
}

// ============ 初始化 ============

function initNav() {
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      if (!view) return;
      setView(view);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadFavorites();
  initNav();
  initPlayer();
  render();
  updatePlayerUI();
});
