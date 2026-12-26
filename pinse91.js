/*
 * 91PinSe source for HentaiPark.
 *
 * The site was unreachable from this development machine (TLS connection was
 * reset), so selectors and endpoints are ported from the public spider
 * dee-lii/91pron_python (spider_91pinse.py). The parser is deliberately
 * defensive: only public HTTPS URLs for this site, its numeric /v/<id> pages,
 * and media URLs containing the video address are accepted.
 */
(() => {
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function decodeBase64(input) {
    let s = String(input || '')
      .replace(/\\u003[dD]/g, '=')
      .replace(/\\\//g, '/')
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    let buffer = 0;
    let bits = 0;
    let out = '';
    for (let i = 0; i < s.length; i += 1) {
      const value = B64.indexOf(s[i]);
      if (value < 0) continue;
      buffer = (buffer << 6) | value;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out += String.fromCharCode((buffer >> bits) & 0xff);
        buffer &= (1 << bits) - 1;
      }
    }
    return out;
  }

  Park.register({
    i18n: {
      'zh-Hant': {
        '中文成人视频，支持最新、热门、排行榜与搜索': '中文成人影片，支援最新、熱門、排行榜與搜尋',
        '影片不存在': '影片不存在',
        '请求被拒绝或过于频繁，请稍后重试': '請求被拒絕或過於頻繁，請稍後重試',
        '站点请求失败，请稍后重试': '站點請求失敗，請稍後重試',
        '站点需要在浏览器中确认后访问': '站點需要在瀏覽器中確認後訪問',
        '影片页面过大': '影片頁面過大',
        '影片列表解析失败': '影片列表解析失敗',
        '影片编号无效': '影片編號無效',
        '影片详情解析失败': '影片詳情解析失敗',
        '此影片没有可用的视频地址': '此影片沒有可用的影片網址',
      },
      'ja': {
        '中文成人视频，支持最新、热门、排行榜与搜索': '中国語の成人向け動画。新着・人気・ランキング・検索に対応',
        '请求被拒绝或过于频繁，请稍后重试': 'リクエストが拒否されたか多すぎます。しばらくしてから再試行してください',
        '站点请求失败，请稍后重试': 'サイトへのリクエストに失敗しました。しばらくしてから再試行してください',
        '站点需要在浏览器中确认后访问': 'ブラウザで確認してからサイトにアクセスする必要があります',
        '影片列表解析失败': '動画一覧を解析できませんでした',
        '影片详情解析失败': '動画の詳細を解析できませんでした',
        '此影片没有可用的视频地址': 'この動画には再生可能な動画 URL がありません',
      },
      'ko': {
        '中文成人视频，支持最新、热门、排行榜与搜索': '중국어 성인 동영상. 최신, 인기, 랭킹 및 검색 지원',
        '请求被拒绝或过于频繁，请稍后重试': '요청이 거부되었거나 너무 많습니다. 잠시 후 다시 시도하세요',
        '站点请求失败，请稍后重试': '사이트 요청에 실패했습니다. 잠시 후 다시 시도하세요',
        '站点需要在浏览器中确认后访问': '브라우저에서 사이트를 확인한 후 접속해야 합니다',
        '影片列表解析失败': '동영상 목록을 분석하지 못했습니다',
        '影片详情解析失败': '동영상 상세 정보를 분석하지 못했습니다',
        '此影片没有可用的视频地址': '이 동영상에는 재생 가능한 동영상 URL이 없습니다',
      },
      'en': {
        '中文成人视频，支持最新、热门、排行榜与搜索': 'Chinese-language adult videos with latest, hot, ranking and search feeds',
        '影片不存在': 'Video not found',
        '请求被拒绝或过于频繁，请稍后重试': 'Request refused or too frequent. Try again later.',
        '站点请求失败，请稍后重试': 'Site request failed. Try again later.',
        '站点需要在浏览器中确认后访问': 'Confirm access in a browser to continue',
        '影片页面过大': 'Video page is too large',
        '影片列表解析失败': 'Could not parse the video list',
        '影片编号无效': 'Invalid video ID',
        '影片详情解析失败': 'Could not parse video details',
        '此影片没有可用的视频地址': 'No playable video URL was found for this work',
      },
      'es': {
        '中文成人视频，支持最新、热门、排行榜与搜索': 'Vídeos para adultos en chino con novedades, populares, rankings y búsqueda',
        '请求被拒绝或过于频繁，请稍后重试': 'Solicitud rechazada o demasiado frecuente. Inténtalo más tarde.',
        '站点请求失败，请稍后重试': 'Error al solicitar el sitio. Inténtalo más tarde.',
        '站点需要在浏览器中确认后访问': 'Confirma el acceso en un navegador para continuar',
        '影片列表解析失败': 'No se pudo analizar la lista de vídeos',
        '影片详情解析失败': 'No se pudieron analizar los detalles del vídeo',
        '此影片没有可用的视频地址': 'No se encontró una URL de vídeo reproducible para esta obra',
      },
      'ru': {
        '中文成人视频，支持最新、热门、排行榜与搜索': 'Китайские взрослые видео: новые, популярные, рейтинги и поиск',
        '请求被拒绝或过于频繁，请稍后重试': 'Запрос отклонён или слишком частый. Повторите попытку позже.',
        '站点请求失败，请稍后重试': 'Не удалось запросить сайт. Повторите попытку позже.',
        '站点需要在浏览器中确认后访问': 'Подтвердите доступ в браузере, чтобы продолжить',
        '影片列表解析失败': 'Не удалось разобрать список видео',
        '影片详情解析失败': 'Не удалось разобрать сведения о видео',
        '此影片没有可用的视频地址': 'Для этой работы не найден воспроизводимый URL видео',
      },
      'ar': {
        '中文成人视频，支持最新、热门、排行榜与搜索': 'فيديوهات للبالغين باللغة الصينية مع الأحدث والرائج والتصنيفات والبحث',
        '请求被拒绝或过于频繁，请稍后重试': 'تم رفض الطلب أو أنه متكرر جدًا. حاول مرة أخرى لاحقًا.',
        '站点请求失败，请稍后重试': 'فشل طلب الموقع. حاول مرة أخرى لاحقًا.',
        '站点需要在浏览器中确认后访问': 'أكّد الوصول في المتصفح للمتابعة',
        '影片列表解析失败': 'تعذّر تحليل قائمة الفيديوهات',
        '影片详情解析失败': 'تعذّر تحليل تفاصيل الفيديو',
        '此影片没有可用的视频地址': 'لم يُعثر على رابط فيديو قابل للتشغيل لهذا العمل',
      },
    },
    key: 'pinse91',
    name: '91PinSe',
    version: '0.1.2',
    minAppVersion: '0.13.6',
    type: 'video',
    category: 'adult',
    color: '#C62828',
    description: '中文成人视频，支持最新、热门、排行榜与搜索',
    homepage: 'https://91pinse.com',
    domains: ['91pinse.com'],
    language: 'zh',
    network: {mode: 'auto', vpnHint: true},
    imageHeaders: {Referer: 'https://91pinse.com/'},
    media: {mode: 'native', scope: 'session', origin: 'https://91pinse.com'},
    linkPatterns: ['91pinse\\.com/v/(\\d{1,20})(?:[/?#]|$)'],
    idPattern: '^\\d{1,20}$',
    idExample: '439002',
    defaultFeed: 'latest',
    feeds: [
      {key: 'latest', label: '最新'},
      {key: 'hot', label: '热门'},
      {key: 'rank-current-hot', label: '当前热门'},
      {key: 'rank-month-hot', label: '月度趋势'},
      {key: 'rank-month-favorite', label: '月度收藏'},
      {key: 'rank-recently-featured', label: '精选视频'},
      {key: 'rank-popular-now', label: '大家都在看'},
    ],
    searchHint: '搜索视频关键词',
    BASE: 'https://91pinse.com',

    validId(id) {
      const value = String(id == null ? '' : id);
      if (!/^\d{1,20}$/.test(value)) throw Park.error('NOT_FOUND', '影片编号无效');
      return value;
    },

    siteUrl(u) {
      return !!u && u.protocol === 'https:' && (u.hostname === '91pinse.com' || u.hostname === 'www.91pinse.com') &&
        !u.port && !u.username && !u.password;
    },

    coverUrl(raw, base) {
      try {
        let value = String(raw == null ? '' : raw).trim();
        if (!value || /^data:/i.test(value)) return null;
        if (value.startsWith('//')) value = 'https:' + value;
        const u = new URL(value, base || this.BASE + '/');
        if (u.protocol !== 'https:' || u.port || u.username || u.password) return null;
        const checked = Park.url.parse(u.href, u.href);
        return checked ? checked.href : null;
      } catch (_) {
        return null;
      }
    },

    async getPage(url) {
      let r;
      try {
        r = await this.http.get(url, {timeout: 30000});
      } catch (e) {
        // Keep the framework's classified errors (TIMEOUT/NETWORK/etc.).
        throw e;
      }
      const finalUrl = r.url || url;
      let parsed;
      try {
        parsed = new URL(finalUrl);
      } catch (_) {
        throw Park.error('BLOCKED', '站点返回了无效地址');
      }
      if (!this.siteUrl(parsed)) throw Park.error('BLOCKED', '站点跳转到了未授权地址');
      const body = typeof r.body === 'string' ? r.body : '';
      if (body.length > 4 * 1024 * 1024) throw Park.error('PARSE', '影片页面过大');
      // Only treat the response as an interstitial when the title or challenge-only
      // markup is present. Normal Cloudflare sites also load challenge-platform
      // scripts and may embed Turnstile widgets, so those alone are not evidence
      // that the page is blocked.
      const head = body.slice(0, 262144);
      const title = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const challengeTitle = /^(?:just a moment(?:\.{3}|…)?|attention required!?\s*\|\s*cloudflare|checking your browser.*|请稍候.*|請稍候.*|请稍等.*|請稍等.*|安全验证|安全驗證|人机验证|人機驗證)$/i.test(title);
      const challengeMarkup = /(?:_cf_chl_opt\s*=|id\s*=\s*["'](?:challenge-form|cf-challenge-running|cf-please-wait|challenge-stage|challenge-error-text)["']|cf-mitigated\s*[:=]\s*["']?challenge)/i.test(head);
      if (challengeTitle || challengeMarkup) {
        throw Park.error('CONFIRM_REQUIRED', '站点需要在浏览器中确认后访问', {url: finalUrl});
      }
      if (r.status === 404) throw Park.error('NOT_FOUND', '影片不存在');
      if (r.status === 403 || r.status === 429) {
        throw Park.error('BLOCKED', '请求被拒绝或过于频繁，请稍后重试', {status: r.status});
      }
      if (!r.ok) throw Park.error('HTTP', '站点请求失败，请稍后重试', {status: r.status});
      return {html: body, doc: Park.html.parse(body), url: finalUrl};
    },

    cards(doc, baseUrl) {
      const base = baseUrl || this.BASE + '/';
      const groups = new Map();
      for (const a of doc.querySelectorAll('a[href]')) {
        const href = (a.getAttribute('href') || '').trim();
        if (!href || href.startsWith('#') || /^(?:javascript|data|mailto|tel):/i.test(href)) continue;
        let u;
        try {
          u = new URL(href, base);
        } catch (_) {
          continue;
        }
        if (!this.siteUrl(u)) continue;
        const match = /^\/v\/(\d{1,20})\/?$/.exec(u.pathname);
        if (!match) continue;
        const id = match[1];
        let group = groups.get(id);
        if (!group) {
          group = {links: [], title: '', duration: '', coverRaw: ''};
          groups.set(id, group);
        }
        group.links.push(a);
      }

      const items = [];
      for (const [id, group] of groups) {
        for (const a of group.links) {
          const text = (Park.html.text(a) || '').replace(/\s+/g, ' ').trim();
          const titleAttr = (a.getAttribute('title') || '').trim();
          if (titleAttr && titleAttr.length > group.title.length) group.title = titleAttr;
          const img = a.querySelector('img');
          if (img && !group.coverRaw) {
            for (const key of ['data-src', 'data-original', 'data-lazy-src', 'src']) {
              const raw = (img.getAttribute(key) || '').trim();
              if (raw && !/^data:/i.test(raw)) {
                group.coverRaw = raw;
                break;
              }
            }
          }
          const dm = /^(\d{1,2}(?::\d{2}){1,2})/.exec(text);
          if (dm) {
            if (!group.duration) group.duration = dm[1];
            continue;
          }
          if (!group.title && text && !/^\d+$/.test(text) && !/^\d{1,2}:\d{2}/.test(text)) {
            group.title = text;
          }
        }
        // Some cards put the image next to the title link rather than inside it.
        if (!group.coverRaw && group.links[0].parentElement) {
          const img = group.links[0].parentElement.querySelector('img');
          if (img) {
            for (const key of ['data-src', 'data-original', 'data-lazy-src', 'src']) {
              const raw = (img.getAttribute(key) || '').trim();
              if (raw && !/^data:/i.test(raw)) {
                group.coverRaw = raw;
                break;
              }
            }
          }
        }
        const cover = this.coverUrl(group.coverRaw, base);
        if (!cover) continue;
        const item = {
          id,
          title: group.title.trim() || '视频 ' + id,
          cover,
          coverAspect: 16 / 9,
        };
        if (group.duration) item.duration = group.duration;
        items.push(item);
      }
      return items;
    },

    async listing(url, req, kind) {
      const page = Math.max(1, Math.floor(Number(req && req.page) || 1));
      if (page > 1000) throw Park.error('CONFIG', '分页参数无效');
      const target = new URL(url);
      target.searchParams.set('page', String(page));
      const {doc} = await this.getPage(target.href);
      const items = this.cards(doc, target.href);
      if (!items.length && kind === 'feed' && page === 1) {
        throw Park.error('PARSE', '影片列表解析失败');
      }
      return {items, page, hasNext: items.length > 0 && page < 1000};
    },

    async feed(key, req) {
      const routes = {
        'latest': '/v/?sort=last',
        'hot': '/v/hot/',
        'rank-current-hot': '/rank/current-hot',
        'rank-month-hot': '/rank/month-hot',
        'rank-month-favorite': '/rank/month-favorite',
        'rank-recently-featured': '/rank/recently-featured',
        'rank-popular-now': '/rank/popular-now',
      };
      if (!Object.prototype.hasOwnProperty.call(routes, key)) throw Park.error('CONFIG', '未知视频列表');
      const page = Math.max(1, Math.floor(Number(req && req.page) || 1));
      // listing() adds the single validated page parameter for every route.
      return this.listing(this.BASE + routes[key], req, 'feed');
    },

    async search(req) {
      const keyword = String(req && req.keyword != null ? req.keyword : '').trim();
      if (!keyword) return {items: [], page: 1, hasNext: false};
      const page = Math.max(1, Math.floor(Number(req && req.page) || 1));
      const url = this.BASE + '/v/search?keyword=' + encodeURIComponent(keyword) + '&page=' + page;
      return this.listing(url, req, 'search');
    },

    parseDetail(doc, url, preview) {
      const meta = (property) => {
        const node = doc.querySelector('meta[property="' + property + '"]');
        return node ? (node.getAttribute('content') || '').trim() : '';
      };
      const titleNode = doc.querySelector('h1[class*="watch-title"]') || doc.querySelector('h1');
      let title = Park.html.text(titleNode).replace(/\s+/g, ' ').trim();
      if (!title && preview && String(preview.id) === String(this.validIdFromUrl(url)) && preview.title) {
        title = String(preview.title).trim();
      }
      let coverRaw = '';
      const poster = doc.querySelector('video[poster]');
      if (poster) coverRaw = (poster.getAttribute('poster') || '').trim();
      if (!coverRaw) coverRaw = meta('og:image');
      if (!coverRaw) {
        const twitter = doc.querySelector('meta[name="twitter:image"]');
        if (twitter) coverRaw = (twitter.getAttribute('content') || '').trim();
      }
      let cover = this.coverUrl(coverRaw, url);
      if (!cover && preview && preview.id != null && String(preview.id) === String(this.validIdFromUrl(url)) && preview.cover) {
        cover = this.coverUrl(preview.cover, url);
      }
      if (!title || !cover) throw Park.error('PARSE', '影片详情解析失败');
      const authorLink = doc.querySelector('a[href*="/v/author/"]');
      let author = '';
      if (authorLink) {
        const span = authorLink.querySelector('span[class*="truncate"]') || authorLink.querySelector('span');
        author = (Park.html.text(span || authorLink) || '').replace(/\s+/g, ' ').trim();
      }
      const descNode = doc.querySelector('meta[property="og:description"]') || doc.querySelector('meta[name="description"]');
      const description = descNode ? (descNode.getAttribute('content') || '').trim() : '';
      const id = this.validIdFromUrl(url);
      return {
        id,
        title,
        cover,
        coverAspect: 16 / 9,
        url,
        description,
        authors: author ? [author] : [],
        tags: [],
        related: this.cards(doc, url).filter((item) => item.id !== id),
      };
    },

    validIdFromUrl(url) {
      try {
        const match = /^\/v\/(\d{1,20})\/?$/.exec(new URL(url).pathname);
        return match ? match[1] : '';
      } catch (_) {
        return '';
      }
    },

    async detail(id, preview) {
      const value = this.validId(id);
      const url = this.BASE + '/v/' + value;
      const {doc, url: finalUrl} = await this.getPage(url);
      return this.parseDetail(doc, finalUrl, preview);
    },

    mediaUrl(raw) {
      try {
        const value = String(raw == null ? '' : raw).trim();
        if (!value || value.length > 16384) return null;
        const u = new URL(value);
        if (u.protocol !== 'https:' || u.port || u.username || u.password) return null;
        if (!/\.(?:m3u8|mp4)$/i.test(u.pathname)) return null;
        const checked = Park.url.parse(u.href, u.href, [u.hostname]);
        return checked ? checked.href : null;
      } catch (_) {
        return null;
      }
    },

    decodeMedia(doc) {
      const candidates = [];
      const add = (value) => {
        const decoded = decodeBase64(value);
        if (decoded && /^https?:\/\//i.test(decoded) && candidates.length < 64) candidates.push(decoded);
      };
      for (const script of doc.querySelectorAll('script')) {
        const text = script.textContent || '';
        if (!text || text.length > 2 * 1024 * 1024 || !/\batob\b/.test(text)) continue;
        // Pattern used by the public 91PinSe spider: two obfuscated variables
        // followed by atob(...) in the same inline script.
        const pair = /var\s+_\w+\s*=\s*'([A-Za-z0-9+/=\\]+)'\s*,\s*_\w+\s*=\s*'([A-Za-z0-9+/=\\]+)'/.exec(text);
        if (pair) {
          add(pair[1]);
          add(pair[2]);
        }
        if (!candidates.length) {
          const direct = /atob\(\s*['"]([A-Za-z0-9+/=_-]{16,16384})['"]\s*\)/g;
          let m;
          while ((m = direct.exec(text)) && candidates.length < 32) add(m[1]);
        }
        if (!candidates.length) {
          const assigned = /=\s*['"]([A-Za-z0-9+/=_-]{24,16384})['"]/g;
          let m;
          while ((m = assigned.exec(text)) && candidates.length < 48) add(m[1]);
        }
      }
      for (const candidate of candidates) {
        const valid = this.mediaUrl(candidate);
        if (valid) return valid;
      }
      return null;
    },

    // Kept only as a reference helper. The inline scripts on the live site can
    // resolve to protected or per-session HLS URLs, which the host's
    // credential-less native player cannot reliably fetch. Do not expose this
    // as videos(): when both videos() and webVideo() exist the host prefers
    // native playback and only falls back on an UNSUPPORTED plugin error.
    async nativeVideos(id) {
      const value = this.validId(id);
      const referer = this.BASE + '/v/' + value;
      const {doc, url} = await this.getPage(referer);
      const media = this.decodeMedia(doc);
      if (!media) throw Park.error('UNSUPPORTED', '此影片没有可用的视频地址');
      const isHls = /\.m3u8$/i.test(new URL(media).pathname);
      return [{
        quality: 0,
        label: '原画',
        url: media,
        format: isHls ? 'hls' : 'mp4',
        preferred: true,
        headers: {Referer: url || referer},
      }];
    },

    // Let the site's own player run in the host's isolated in-app browser.
    // This is the primary playback path: it stays on the same origin as the
    // detail page and can use the site's normal session instead of the
    // host's cookie-less native media client. Only webVideo() is exported, so
    // HentaiPark selects its in-app web playback route without first handing
    // the extracted stream to the native HLS player.
    async webVideo(id) {
      const value = this.validId(id);
      return {url: this.BASE + '/v/' + value};
    },
  });
})();
