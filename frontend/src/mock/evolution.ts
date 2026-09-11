import type { EvolutionTrack } from '../types'

/**
 * 发音演化轨迹
 * 阶段顺序：按语系展示（印欧 → 汉藏 → 亚非 → 乌拉尔），
 * 同一语系内部再按年代（year）由远及近排列。
 */
export const EVOLUTION_TRACKS: EvolutionTrack[] = [
  {
    id: 'water',
    title: '「水」的同源词演化之旅',
    root: '*wódr̥ / *h₂ékʷeh₂',
    rootMeaning: '水 / 流水',
    stages: [
      // —— 印欧语系 ——
      { id: 'w-ie-1', family: 'ie', year: -3500, period: '原始印欧语 · 约公元前3500年', language: 'Proto-IE', word: '*wódr̥', meaning: '水', note: '带喉音的原始词根，名词为词根元音交替（ablaut）形式。', key: true },
      { id: 'w-ie-2', family: 'ie', year: -753, period: '拉丁语 · 公元前1世纪', language: '拉丁语', word: 'unda', ipa: '/ˈun.da/', meaning: '波浪、水波', note: '同根词在拉丁支派中词义由「水」偏移为「波浪」，另一词根 *aqua 成为「水」的通用词。', speechLang: 'it-IT', graphLang: '拉丁语', graphWord: 'unda' },
      { id: 'w-ie-3', family: 'ie', year: 800, period: '古英语 · 约800年', language: '古英语', word: 'wæter', ipa: '/ˈwæ.ter/', meaning: '水', note: 'Grimm 定律：PIE *d → 古英语清塞音 t（后弱化）；词尾 -r 为印欧中性名词后缀。', key: true },
      { id: 'w-ie-4', family: 'ie', year: 1400, period: '中古英语 · 约1400年', language: '中古英语', word: 'water', ipa: '/ˈwaːtər/', meaning: '水', note: '元音大推移前夕，aː 随后高化，尾音 -er 弱化为央元音。' },
      { id: 'w-ie-5', family: 'ie', year: 1600, period: '近代英语 · 约1600年', language: '英语', word: 'water', ipa: '/ˈwɔːtə/', meaning: '水', note: '元音大推移后读作 /ˈwɔːtə/，现代标准音为 /ˈwɔːtər/。', speechLang: 'en-US', graphLang: '英语', graphWord: 'water' },
      { id: 'w-ie-6', family: 'ie', year: 900, period: '古高地德语 · 约900年', language: '古高地德语', word: 'wazzar', ipa: '/ˈwat.tar/', meaning: '水', note: '高地德语辅音推移：t → zz（塞擦音），是英语 water 与德语 Wasser 分野的关键。' },
      { id: 'w-ie-7', family: 'ie', year: 1900, period: '现代德语', language: '德语', word: 'Wasser', ipa: '/ˈvasɐ/', meaning: '水', note: 'ss 清化、尾音节弱化为 /ɐ/；与英语 water 仍清晰同源。', speechLang: 'de-DE', graphLang: '德语', graphWord: 'Wasser' },
      // —— 汉藏语系 ——
      { id: 'w-st-1', family: 'st', year: -1200, period: '上古汉语 · 约公元前1200年', language: '上古汉语', word: '*hjulj', meaning: '水', note: '白-沙体系构拟；甲骨文已有「水」字，像水流之形。', key: true },
      { id: 'w-st-2', family: 'st', year: 600, period: '中古汉语 · 约600年（《切韵》）', language: '中古汉语', word: 'ɕwíX', meaning: '水', note: '声母腭化为书母 ɕ，韵母为脂韵合口上声。' },
      { id: 'w-st-3', family: 'st', year: 1900, period: '现代汉语', language: '汉语', word: '水', ipa: '/ʂuɛɪ˨˩˦/', meaning: '水', note: '声母卷舌化、双元音化；北京话上声调值 214。', speechLang: 'zh-CN' },
      { id: 'w-st-4', family: 'st', year: 800, period: '古藏语 · 约9世纪', language: '藏语', word: 'ཆུ (chu)', ipa: '/tɕʰu˥/', meaning: '水', note: '与汉语「水」同属汉藏语古老水部词汇，藏文保留古拼写法。', speechLang: 'bo-CN' },
      // —— 亚非语系 ——
      { id: 'w-aa-1', family: 'aa', year: -3000, period: '原始闪米特语 · 约公元前3000年', language: 'Proto-Semitic', word: '*māy-', meaning: '水（双数/复数）', note: '闪米特语「水」为固有复数名词，词根与 *m-w-h「充盈」相关。', key: true },
      { id: 'w-aa-2', family: 'aa', year: 800, period: '古典阿拉伯语 · 约8世纪', language: '阿拉伯语', word: 'مَاء (māʾ)', ipa: '/maːʔ/', meaning: '水', note: '词尾软腭音 *y 在阿拉伯语中演变为喉塞音 hamza。', speechLang: 'ar-SA' },
      { id: 'w-aa-3', family: 'aa', year: 1950, period: '现代希伯来语', language: '希伯来语', word: 'מַיִם (mayim)', ipa: '/maˈjim/', meaning: '水', note: '保留古代双数形式 -ayim，是「水」为双数名词的活化石。', speechLang: 'he-IL' },
      // —— 乌拉尔语系 ——
      { id: 'w-u-1', family: 'ural', year: -2000, period: '原始乌拉尔语 · 约公元前2000年', language: 'Proto-Uralic', word: '*wete', meaning: '水', note: '乌拉尔语系共同词根，与印欧语 *wódr̥ 仅为类型相似，并不同源。', key: true },
      { id: 'w-u-2', family: 'ural', year: 1900, period: '现代芬兰语', language: '芬兰语', word: 'vesi', ipa: '/ˈʋesi/', meaning: '水', note: '主格 -si 来自古老辅音交替；属格 veden 中仍保留 *-te- 痕迹。', speechLang: 'fi-FI' },
      { id: 'w-u-3', family: 'ural', year: 1900, period: '现代匈牙利语', language: '匈牙利语', word: 'víz', ipa: '/ˈviːz/', meaning: '水', note: '词尾 t 在前元音间浊化为 z，元音拉长；与 vesi 对应一目了然。', speechLang: 'hu-HU' },
    ],
  },
  {
    id: 'father',
    title: '「父亲」的同源词演化之旅',
    root: '*pǝtḗr / *phaˤ',
    rootMeaning: '父亲',
    stages: [
      // —— 印欧语系 ——
      { id: 'f-ie-1', family: 'ie', year: -3500, period: '原始印欧语 · 约公元前3500年', language: 'Proto-IE', word: '*pǝtḗr', meaning: '父亲', note: ' kinship 词干 *pǝter-，重音在第二音节；呼格为 *pǝter。', key: true },
      { id: 'f-ie-2', family: 'ie', year: -100, period: '古典拉丁语 · 公元前1世纪', language: '拉丁语', word: 'pater', ipa: '/ˈpater/', meaning: '父亲', note: '几乎原样保留 PIE 形式，后进入法语、西班牙语等罗曼语。', speechLang: 'it-IT', graphLang: '拉丁语', graphWord: 'pater' },
      { id: 'f-ie-3', family: 'ie', year: 800, period: '古英语 · 约800年', language: '古英语', word: 'fæder', ipa: '/ˈfæ.der/', meaning: '父亲', note: 'Grimm 定律核心例证：PIE *p → 日耳曼 *f；*t → 清擦音 /θ/（写作 þ/d）。', key: true },
      { id: 'f-ie-4', family: 'ie', year: 1400, period: '中古英语 · 约1400年', language: '中古英语', word: 'fader', ipa: '/ˈfaːdər/', meaning: '父亲', note: '中间辅音在西日耳曼语中由 /ð/ 转为 /d/，拼写后来受古诺斯语影响作 father。' },
      { id: 'f-ie-5', family: 'ie', year: 1600, period: '近代英语 · 约1600年', language: '英语', word: 'father', ipa: '/ˈfɑːðə/', meaning: '父亲', note: '元音大推移后 aː 高化；现代读 /ˈfɑːðər/，th 回归擦音拼写但实际曾读 d。', speechLang: 'en-US', graphLang: '英语', graphWord: 'father' },
      { id: 'f-ie-6', family: 'ie', year: 1100, period: '古法语 · 约1100年', language: '古法语', word: 'pedre / pere', ipa: '/ˈpɛðrə/', meaning: '父亲', note: '拉丁 pater 弱化词中元音后失落 t，是法语 père 的来源。' },
      { id: 'f-ie-7', family: 'ie', year: 1900, period: '现代法语', language: '法语', word: 'père', ipa: '/pɛʁ/', meaning: '父亲', note: '尾辅音进一步脱落，小舌音 ʁ 取代古舌尖颤音。', speechLang: 'fr-FR', graphLang: '法语', graphWord: 'père' },
      { id: 'f-ie-8', family: 'ie', year: 1900, period: '现代西班牙语', language: '西班牙语', word: 'padre', ipa: '/ˈpaðɾe/', meaning: '父亲', note: 'pater > padre：t 闪音化为 -dr-；塞音 d 在元音间弱化为擦音 [ð]。', speechLang: 'es-ES', graphLang: '西班牙语', graphWord: 'padre' },
      // —— 汉藏语系 ——
      { id: 'f-st-1', family: 'st', year: -1200, period: '上古汉语 · 约公元前1200年', language: '上古汉语', word: '*paʔ (父)', meaning: '父亲', note: '「父」字甲骨文像手持石斧之形，为成年男性家长的象征；与藏语 pha 同源。', key: true },
      { id: 'f-st-2', family: 'st', year: 600, period: '中古汉语 · 约600年', language: '中古汉语', word: 'bjúX (父)', ipa: '/bʲu˨˩˦/', meaning: '父亲', note: '重唇音 b，未发生后世「轻重唇」分化；上声来自上古 -ʔ 尾。' },
      { id: 'f-st-3', family: 'st', year: 1900, period: '现代汉语', language: '汉语', word: '父 (fù) / 爸 (bà)', ipa: '/fu˥˩/ · /pa˥˩/', meaning: '父亲、爸爸', note: '「父」轻唇化为 f；口语「爸」保留重唇 p，更贴近上古读音。', speechLang: 'zh-CN' },
      { id: 'f-st-4', family: 'st', year: 800, period: '古藏语 · 约9世纪', language: '藏语', word: 'ཕ་ (pha)', ipa: '/pʰa˥/', meaning: '父亲', note: '与上古汉语 *paʔ 对应整齐，是汉藏同源词的经典例证。', speechLang: 'bo-CN' },
      { id: 'f-st-5', family: 'st', year: 1900, period: '现代缅甸语', language: '缅甸语', word: 'ဖ (pha)', ipa: '/pʰa̰˥˧/', meaning: '父亲、爸', note: '带浊送气（吱嘎）声调，与藏语 pha、汉语「爸」遥相呼应。', speechLang: 'my-MM' },
      // —— 亚非语系 ——
      { id: 'f-aa-1', family: 'aa', year: -3000, period: '原始闪米特语 · 约公元前3000年', language: 'Proto-Semitic', word: '*ʾab-', meaning: '父亲', note: '亚非语系共有「父亲」词根，与印欧语 *pater 并不同源，属人类语言中常见的唇音亲属词。', key: true },
      { id: 'f-aa-2', family: 'aa', year: 800, period: '古典阿拉伯语 · 约8世纪', language: '阿拉伯语', word: 'أَب (ʾab)', ipa: '/ʔab/', meaning: '父亲', note: '首音为喉塞音 hamza，构词中常接属格代词后缀（abū-）。', speechLang: 'ar-SA' },
      { id: 'f-aa-3', family: 'aa', year: 1950, period: '现代希伯来语', language: '希伯来语', word: 'אַב (av)', ipa: '/av/', meaning: '父亲', note: '古典 ʾāb 的长元音单元音化，读 /av/。', speechLang: 'he-IL' },
      // —— 乌拉尔语系 ——
      { id: 'f-u-1', family: 'ural', year: -2000, period: '原始乌拉尔语 · 约公元前2000年', language: 'Proto-Uralic', word: '*äčä / *ičä', meaning: '父亲、长辈', note: '乌拉尔语族内部对「父亲」说法并不统一，此为常用的构拟形式之一。', key: true },
      { id: 'f-u-2', family: 'ural', year: 1900, period: '现代芬兰语', language: '芬兰语', word: 'isä', ipa: '/ˈisæ/', meaning: '父亲', note: '由 *äčä 经辅音演变而来（č → s）；与印欧 pater 无词源关系。', speechLang: 'fi-FI' },
      { id: 'f-u-3', family: 'ural', year: 1900, period: '现代匈牙利语', language: '匈牙利语', word: 'apa', ipa: '/ˈɒpɒ/', meaning: '父亲', note: '匈牙利语走了独立的儿语词路线（apa），与芬兰语 isä 已不对应。', speechLang: 'hu-HU' },
    ],
  },
  {
    id: 'home',
    title: '「家」的同源词演化之旅',
    root: '*dʰegʷom- / *dəm-',
    rootMeaning: '家宅、屋舍',
    stages: [
      // —— 印欧语系 ——
      { id: 'h-ie-1', family: 'ie', year: -3500, period: '原始印欧语 · 约公元前3500年', language: 'Proto-IE', word: '*dṓm / *dem-', meaning: '房屋、家户', note: '动词根 *dem-「建造」派生名词 *dṓm；同源概念还包括拉丁语 domus。', key: true },
      { id: 'h-ie-2', family: 'ie', year: -100, period: '古典拉丁语 · 公元前1世纪', language: '拉丁语', word: 'domus', ipa: '/ˈdomus/', meaning: '房屋、家', note: '第二变格与第四变格混合的古老名词；英语 domestic、domain 均由此派生。', speechLang: 'it-IT' },
      { id: 'h-ie-3', family: 'ie', year: 1100, period: '古法语 · 约12世纪', language: '古法语', word: 'maisnil / maison', ipa: '/mɛjˈzũː/', meaning: '宅邸、家', note: '借自拉丁 mansio「停留、居所」（manere「停留」），取代了民间拉丁语的 domus。' },
      { id: 'h-ie-4', family: 'ie', year: 1900, period: '现代法语', language: '法语', word: 'maison', ipa: '/mɛzɔ̃/', meaning: '家、房屋', note: '鼻化元音保留古法语特征，词内 s 早已失落。', speechLang: 'fr-FR', graphLang: '法语', graphWord: 'maison' },
      { id: 'h-ie-5', family: 'ie', year: 1300, period: '中古英语 · 约1300年', language: '中古英语', word: 'dome', ipa: '/ˈdoːm/', meaning: '房屋、宅邸', note: '经古法语 dome / 拉丁语 domus 借入英语，彼时仍指「房屋」。' },
      { id: 'h-ie-6', family: 'ie', year: 1700, period: '近代英语 · 约18世纪', language: '英语', word: 'dome', ipa: '/ˈdoʊm/', meaning: '穹顶、圆顶建筑', note: '意大利语 duomo（「教堂、圆顶」）影响下，词义由「宅邸」窄化为「穹顶」。', speechLang: 'en-US', graphLang: '英语', graphWord: 'dome' },
      { id: 'h-ie-7', family: 'ie', year: 1900, period: '现代德语', language: '德语', word: 'Dom', ipa: '/doːm/', meaning: '主教座堂', note: '同源词在德语中专指「大教堂」（如 Kölner Dom），与英语 dome 词义平行偏移。', speechLang: 'de-DE', graphLang: '德语', graphWord: 'Dom' },
      { id: 'h-ie-8', family: 'ie', year: 1900, period: '现代俄语', language: '俄语', word: 'дом', ipa: '/dom/', meaning: '家、房屋', note: '直接继承共同斯拉夫语 *domъ，与拉丁语 domus 最为贴近地保留了「家」的本义。', key: true, speechLang: 'ru-RU', graphLang: '俄语', graphWord: 'дом' },
      // —— 汉藏语系 ——
      { id: 'h-st-1', family: 'st', year: -1200, period: '上古汉语 · 约公元前1200年', language: '上古汉语', word: '*kˤraːʔ (家)', meaning: '家、居所', note: '「家」字从「宀」（屋）从「豕」（猪），反映定居畜牧的生活形态。', key: true },
      { id: 'h-st-2', family: 'st', year: 600, period: '中古汉语 · 约600年', language: '中古汉语', word: 'kˠa (家)', meaning: '家', note: '见母二等开口麻韵，软腭声母尚未腭化。' },
      { id: 'h-st-3', family: 'st', year: 1900, period: '现代汉语', language: '汉语', word: '家', ipa: '/tɕja˥/', meaning: '家、家庭', note: '见母在细音前腭化为 tɕ；北京话读高平阴平调。', speechLang: 'zh-CN' },
      { id: 'h-st-4', family: 'st', year: 800, period: '古藏语 · 约9世纪', language: '藏语', word: 'ཁྱིམ (khyim)', ipa: '/cʰim˥/', meaning: '家、房屋', note: '古藏语「家」，与汉语 *kˤraːʔ 同属汉藏语早期居处词汇。', speechLang: 'bo-CN' },
      // —— 亚非语系 ——
      { id: 'h-aa-1', family: 'aa', year: -3000, period: '原始闪米特语 · 约公元前3000年', language: 'Proto-Semitic', word: '*bayt-', meaning: '房屋、家', note: '闪米特语共同词根 b-y-t，广泛见于希伯来语、阿拉伯语及地名（Bet- / Beit-）。', key: true },
      { id: 'h-aa-2', family: 'aa', year: 800, period: '古典阿拉伯语 · 约8世纪', language: '阿拉伯语', word: 'بَيْت (bayt)', ipa: '/bajt/', meaning: '房屋、家；诗句', note: '派生义扩展到诗歌的「一联、一屋」，是阿拉伯诗学的术语。', speechLang: 'ar-SA' },
      { id: 'h-aa-3', family: 'aa', year: 1950, period: '现代希伯来语', language: '希伯来语', word: 'בַּיִת (bayit)', ipa: '/baˈjit/', meaning: '房屋、家', note: '常见于复合地名：Bethlehem（בֵּית לֶחֶם）即「面包之家」。', speechLang: 'he-IL' },
      // —— 乌拉尔语系 ——
      { id: 'h-u-1', family: 'ural', year: -2000, period: '原始乌拉尔语 · 约公元前2000年', language: 'Proto-Uralic', word: '*kota', meaning: '窝棚、居所', note: '原指狩猎民族的锥形棚屋（lavvu/kota），是芬兰-乌戈尔语族共同的居处词。', key: true },
      { id: 'h-u-2', family: 'ural', year: 1900, period: '现代芬兰语', language: '芬兰语', word: 'koti', ipa: '/ˈkoti/', meaning: '家', note: '由 *kota 演变并加上方位词尾痕迹；kota 在芬兰语中仍指「锥顶帐篷」。', speechLang: 'fi-FI' },
      { id: 'h-u-3', family: 'ural', year: 1900, period: '现代匈牙利语', language: '匈牙利语', word: 'ház', ipa: '/ˈhaːz/', meaning: '房屋、家', note: '同源对应词：乌拉尔 *kota → 古匈牙利语 hod → ház，尾辅音清化。', speechLang: 'hu-HU' },
    ],
  },
]
