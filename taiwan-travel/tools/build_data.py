#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""당장 가볼까? 대만 — assets/data.js · themes.js · practical.js · credits.js 를 만듭니다.

  1) tools/cities/*.json, tools/themes/*.json, tools/practical.json 을 읽습니다 (ko / en).
  2) ja / zh 가 비어 있으면 구글 번역 공개 엔드포인트로 채웁니다
     (tools/tr_cache.json 에 저장 — 다시 돌려도 같은 결과).
  3) assets/*.js 를 씁니다.

  python3 tools/build_data.py            # 번역 + 생성
  python3 tools/build_data.py --report   # 아직 비어 있는 ja/zh 개수만
"""
import json, os, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ASSETS = os.path.join(ROOT, 'assets')
CACHE_PATH = os.path.join(HERE, 'tr_cache.json')
UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'

sys.path.insert(0, HERE)
from ui_tw import UI_KO, UI_EN, UI_FN_JA, UI_FN_ZH, PHASE

LANGS = ('ja', 'zh')
cache = json.load(open(CACHE_PATH, encoding='utf-8')) if os.path.exists(CACHE_PATH) else {}


# ----------------------------------------------------------------- 번역
def is_i18n(node):
    return isinstance(node, dict) and 'ko' in node and 'en' in node


def collect(node, lang, out):
    if isinstance(node, dict):
        if is_i18n(node) and not node.get(lang):
            txt = node['ko'].strip()
            if txt and txt not in out:
                out.append(txt)
        for v in node.values():
            collect(v, lang, out)
    elif isinstance(node, list):
        for v in node:
            collect(v, lang, out)


def translate_batch(texts, lang):
    q = '\n'.join(texts)
    url = ('https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=ko&tl=' +
           lang + '&q=' + urllib.parse.quote(q))
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    raw = urllib.request.urlopen(req, timeout=60).read().decode('utf-8')
    data = json.loads(raw)
    if isinstance(data, list) and len(data) == 1 and isinstance(data[0], str):
        parts = data[0].split('\n')
    elif isinstance(data, list):
        parts = [p if isinstance(p, str) else '' for p in data]
    else:
        return None
    if len(parts) != len(texts):
        return None
    return parts


def run_translate(roots):
    for lang in LANGS:
        todo = []
        for r in roots:
            collect(r, lang, todo)
        todo = [t for t in todo if lang + '|' + t not in cache]
        print(lang, 'to translate:', len(todo))
        for i in range(0, len(todo), 10):
            batch = todo[i:i + 10]
            out = None
            for attempt in range(3):
                try:
                    out = translate_batch(batch, lang)
                    if out:
                        break
                except Exception as e:
                    print('  batch retry', lang, i, e)
                    time.sleep(1.5 + attempt)
            if not out:
                out = []
                for t in batch:
                    try:
                        one = translate_batch([t], lang)
                        out.append(one[0] if one else t)
                    except Exception:
                        out.append(t)
                    time.sleep(0.2)
            for t, tr in zip(batch, out):
                cache[lang + '|' + t] = tr
            if i % 100 == 0:
                json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)
            time.sleep(0.15)
    json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)


def fill(node, lang):
    if isinstance(node, dict):
        if is_i18n(node) and not node.get(lang):
            tr = cache.get(lang + '|' + node['ko'].strip())
            if tr:
                node[lang] = tr
        for v in node.values():
            fill(v, lang)
    elif isinstance(node, list):
        for v in node:
            fill(v, lang)


# ------------------------------------------------------- 손으로 고친 번역
# 기계 번역이 어색한 곳만. 키는 한국어 원문 그대로.
OVERRIDES = {
    # 도시·테마 이름과 한 줄 소개 (카드에 그대로 보이는 문구)
    '타이베이 · 신베이 시내': {'ja': '台北・新北', 'zh': '台北・新北'},
    '지우펀·예스진지': {'ja': '九份・平渓', 'zh': '九份・平溪'},
    '지우펀 · 스펀 · 핑시선': {'ja': '九份・十分・平渓線', 'zh': '九份、十分、平溪线'},
    '타이중 시내 · 가오메이': {'ja': '台中市内・高美', 'zh': '台中市区・高美'},
    '가오슝 항 · 치진 · 롄츠탄': {'ja': '高雄港・旗津・蓮池潭', 'zh': '高雄港・旗津・蓮池潭'},
    '화롄·타이루거': {'ja': '花蓮・太魯閣', 'zh': '花莲・太鲁阁'},
    '화롄 · 타이루거 · 치싱탄': {'ja': '花蓮・太魯閣・七星潭', 'zh': '花莲・太鲁阁・七星潭'},
    '용산사에서 라오허 야시장까지, 한 도시의 하루': {'ja': '龍山寺から饒河夜市まで、ひとつの街の一日', 'zh': '从龙山寺到饶河夜市，一座城市的一天'},
    '산 위의 홍등 골목, 철길 위의 천등': {'ja': '山の上の赤提灯の路地、線路の上の天灯', 'zh': '山上的红灯笼巷，铁轨上的天灯'},
    '옛 안과 건물 아이스크림, 그리고 바다 위 일몰': {'ja': '旧眼科の建物でアイス、そして海に沈む夕日', 'zh': '旧眼科楼里的冰淇淋，海上的日落'},
    '바다를 건너는 5분, 항구 도시의 하루': {'ja': '海を渡る5分、港町の一日', 'zh': '跨海5分钟，港口城市的一天'},
    '대리석 협곡 입구에서 태평양 해변까지': {'ja': '大理石の峡谷の入口から太平洋の浜辺まで', 'zh': '从大理石峡谷入口到太平洋海滨'},
    '첫 대만 클래식': {'ja': 'はじめての台湾定番', 'zh': '初次到访台湾经典'},
    '고궁박물원 · 101 · 스린 · 라오허': {'ja': '故宮博物院・101・士林・饒河', 'zh': '故宫博物院・101・士林・饶河'},
    '처음이라면 이 하루면 대만의 얼굴을 다 봅니다': {'ja': 'はじめてなら、この一日で台湾の顔がわかります', 'zh': '第一次来，这一天就能看完台湾的门面'},
    '야시장 미식': {'ja': '夜市グルメ', 'zh': '夜市美食'},
    '닝샤 · 화시제 · 라오허 · 스린': {'ja': '寧夏・華西街・饒河・士林', 'zh': '宁夏・华西街・饶河・士林'},
    '네 곳을 걸으며 저녁을 네 번 먹는 하루': {'ja': '四つの夜市を歩き、夕食を四回', 'zh': '走四个夜市，吃四顿晚饭'},
    '차와 감성 골목': {'ja': '茶と路地', 'zh': '茶与巷弄'},
    '디화제 · 화산1914 · 마오콩': {'ja': '迪化街・華山1914・猫空', 'zh': '迪化街・华山1914・猫空'},
    '한 잔씩 마시며 오래 걷는 하루': {'ja': '一杯ずつ飲みながらゆっくり歩く一日', 'zh': '一杯一杯地喝茶，慢慢走一天'},
    '지우펀·스펀 천등': {'ja': '九份・十分の天灯', 'zh': '九份・十分天灯'},
    '스펀 폭포 · 천등 · 지우펀 야경': {'ja': '十分の滝・天灯・九份の夜景', 'zh': '十分瀑布・天灯・九份夜景'},
    '오후에 출발해 등불만 보고 오는 코스': {'ja': '午後に出て、灯りだけ見て帰るコース', 'zh': '下午出发，只看灯火的路线'},
    '온천 · 힐링': {'ja': '温泉・癒やし', 'zh': '温泉・疗愈'},
    '베이터우 · 지열곡': {'ja': '北投・地熱谷', 'zh': '北投・地热谷'},
    '지하철로 닿는 유황 온천, 하루 반나절': {'ja': '地下鉄で行ける硫黄温泉、半日', 'zh': '坐地铁就能到的硫磺温泉，半天'},
    '항구와 야경 · 지룽': {'ja': '港と夜景・基隆', 'zh': '港口与夜景・基隆'},
    '지룽 · 정빈 · 허핑다오': {'ja': '基隆・正浜・和平島', 'zh': '基隆・正滨・和平岛'},
    '타이베이에서 기차로 50분, 바다 도시 하루': {'ja': '台北から汽車で50分、海の町の一日', 'zh': '从台北坐火车50分钟，海边小城的一天'},
    '가족 · 체험': {'ja': '家族・体験', 'zh': '亲子・体验'},
    '잉거 도자기 · 싼샤 염색': {'ja': '鶯歌の陶芸・三峡の藍染', 'zh': '莺歌陶艺・三峡蓝染'},
    '아이 손으로 만드는 하루 — 도자기와 쪽빛 염색': {'ja': '子どもの手でつくる一日 — 陶芸と藍染', 'zh': '用孩子的手做出来的一天——陶艺与蓝染'},
    # 화면 문구
    '바로 출발, 대만 하루 코스': {'ja': 'すぐ出発、台湾一日コース', 'zh': '马上出发，台湾一日游'},
    '대만 한 바퀴': {'ja': '台湾ひと回り', 'zh': '环游台湾'},
    '다섯 곳': {'ja': '五つの街', 'zh': '五个地方'},
    '도착역에서 시작': {'ja': '到着駅からスタート', 'zh': '从到达车站开始'},
    '실제 촬영 사진': {'ja': '実際に撮った写真', 'zh': '真实拍摄的照片'},
    '도착하는 역에서 시작합니다.': {'ja': '到着する駅から始まります。', 'zh': '从你下车的车站开始。'},
    '탄베이역, 루이팡역, 타이중역, 가오슝역, 화롄역처럼 내리는 자리에서 코스가 열리고, 저녁에는 다시 그 역으로 돌아옵니다. 테마 코스도 출발역이 정해져 있어요.': {'ja': '台北駅、瑞芳駅、台中駅、高雄駅、花蓮駅のように降りた場所からコースが始まり、夜にはまたその駅に戻ります。テーマコースも出発駅が決まっています。', 'zh': '从台北站、瑞芳站、台中站、高雄站、花莲站下车的地方开始，晚上再回到同一个车站。主题路线也定好了出发车站。'},
    '지역·테마·키워드 — 예: 야시장, 지우펀, 버블티': {'ja': '地域・テーマ・キーワード — 例：夜市、九份、タピオカ', 'zh': '地区・主题・关键词——例：夜市、九份、珍珠奶茶'},
    '맞는 곳이 없습니다. “야시장”, “온천”, “지우펀”처럼 짧게 써 보세요.': {'ja': '見つかりません。「夜市」「温泉」「九份」のように短く入れてみてください。', 'zh': '没有符合的。试试「夜市」「温泉」「九份」这样的短词。'},
    '무엇을 하러 갈까요?': {'ja': '何をしに行きますか？', 'zh': '想去做什么？'},
    '야시장 미식, 차와 골목, 지우펀·스펀 천등, 온천, 항구 야경, 가족 체험, 첫 대만 — 일곱 가지 테마마다 대표 코스가 있습니다.': {'ja': '夜市グルメ、茶と路地、九份・十分の天灯、温泉、港の夜景、家族で体験、はじめての台湾 — 七つのテーマにそれぞれ一日コースがあります。', 'zh': '夜市美食、茶与巷弄、九份十分天灯、温泉、港口夜景、亲子体验、第一次来台湾——七个主题各有一条一日路线。'},
    '도시별 여행': {'ja': '街から選ぶ', 'zh': '按城市逛'},
    '테마별 당일 코스': {'ja': 'テーマ別の一日コース', 'zh': '主题一日路线'},
    '가고 싶은 곳을 누르면 하루 코스가 바로 열립니다.': {'ja': '行きたい場所を押すと一日コースが開きます。', 'zh': '点想去的地方，一日路线马上打开。'},
    '이 코스에서 만나는 곳': {'ja': 'このコースで出会う場所', 'zh': '这条路线上的地方'},
    '이 테마에 맞는 때와 조건': {'ja': 'このテーマに合う時期と条件', 'zh': '适合这个主题的时机与条件'},
    '그날의 동선': {'ja': 'その日の流れ', 'zh': '当天的动线'},
}


def apply_overrides(node):
    if isinstance(node, dict):
        if 'ko' in node and node['ko'].strip() in OVERRIDES:
            for lang, txt in OVERRIDES[node['ko'].strip()].items():
                node[lang] = txt
        for v in node.values():
            apply_overrides(v)
    elif isinstance(node, list):
        for v in node:
            apply_overrides(v)


# ----------------------------------------------------------------- JS 쓰기
def js(obj, indent=0):
    return json.dumps(obj, ensure_ascii=False, indent=1)


def ui_block(ko_en, fn_ja=None, fn_zh=None):
    """UI 한 언어를 JS 객체 본문으로. 값이 튜플이면 화살표 함수."""
    out = []
    for key, val in ko_en.items():
        if isinstance(val, tuple):
            args, tmpl = val
            body = tmpl
            for a in args:
                body = body.replace('{' + a + '}', '${' + a + '}')
            out.append('    %s: (%s) => `%s`' % (key, ', '.join(args), body))
        else:
            out.append('    %s: %s' % (key, json.dumps(val, ensure_ascii=False)))
    return '  {\n' + ',\n'.join(out) + '\n  }'


def lang_block(ko_en, lang):
    """ja / zh: 문자열은 번역 캐시에서, 함수는 손으로 쓴 문구에서."""
    src = {}
    for key, val in ko_en.items():
        if isinstance(val, tuple):
            continue
        tr = cache.get(lang + '|' + val.strip())
        src[key] = tr or val
    fn = UI_FN_JA if lang == 'ja' else UI_FN_ZH
    for key, val in fn.items():
        src[key] = val
    return src


def main():
    cities = []
    for name in ('taipei', 'jiufen', 'taichung', 'kaohsiung', 'hualien'):
        cities.append(json.load(open(os.path.join(HERE, 'cities', name + '.json'), encoding='utf-8')))
    themes = []
    for name in ('first', 'nightmarket', 'tea', 'lantern', 'hotspring', 'harbour', 'family'):
        themes.append(json.load(open(os.path.join(HERE, 'themes', name + '.json'), encoding='utf-8')))
    practical = json.load(open(os.path.join(HERE, 'practical.json'), encoding='utf-8'))

    # UI 문구도 같은 번역 캐시를 씁니다
    ui_pairs = [{'ko': v, 'en': UI_EN.get(k, '')} for k, v in UI_KO.items() if isinstance(v, str)]

    if '--report' in sys.argv:
        for lang in LANGS:
            todo = []
            for r in (cities, themes, practical, ui_pairs):
                collect(r, lang, todo)
            left = [t for t in todo if lang + '|' + t not in cache]
            print(lang, 'missing', len(left), 'of', len(todo))
        return

    run_translate([cities, themes, practical, ui_pairs])
    for lang in LANGS:
        for node in (cities, themes, practical):
            fill(node, lang)
    for node in (cities, themes, practical):
        apply_overrides(node)
    # UI 문자열도 같은 규칙으로
    for k, v in list(UI_KO.items()):
        if isinstance(v, str) and v.strip() in OVERRIDES:
            for lang, txt in OVERRIDES[v.strip()].items():
                cache[lang + '|' + v.strip()] = txt

    regions = [
        {'id': 'all', 'ko': '전체', 'en': 'All', 'ja': 'すべて', 'zh': '全部'},
        {'id': 'north', 'ko': '북부', 'en': 'North', 'ja': '北部', 'zh': '北部'},
        {'id': 'central', 'ko': '중부', 'en': 'Central', 'ja': '中部', 'zh': '中部'},
        {'id': 'south', 'ko': '남부', 'en': 'South', 'ja': '南部', 'zh': '南部'},
        {'id': 'east', 'ko': '동부', 'en': 'East', 'ja': '東部', 'zh': '东部'},
    ]
    tastes = [
        {'id': 'first', 'emoji': '🎒', 'ko': '첫 대만', 'en': 'First visit', 'ja': '初めての台湾', 'zh': '初次到访'},
        {'id': 'nightmarket', 'emoji': '🍢', 'ko': '야시장', 'en': 'Night market', 'ja': '夜市', 'zh': '夜市'},
        {'id': 'tea', 'emoji': '🍵', 'ko': '차·골목', 'en': 'Tea & lanes', 'ja': '茶と路地', 'zh': '茶与巷弄'},
        {'id': 'lantern', 'emoji': '🏮', 'ko': '천등', 'en': 'Lanterns', 'ja': '天灯', 'zh': '天灯'},
        {'id': 'hotspring', 'emoji': '♨️', 'ko': '온천', 'en': 'Hot spring', 'ja': '温泉', 'zh': '温泉'},
        {'id': 'harbour', 'emoji': '⚓', 'ko': '항구', 'en': 'Harbour', 'ja': '港', 'zh': '港口'},
        {'id': 'family', 'emoji': '🧺', 'ko': '가족·체험', 'en': 'Family', 'ja': '家族・体験', 'zh': '亲子体验'},
    ]

    ui_ja = lang_block(UI_KO, 'ja')
    ui_zh = lang_block(UI_KO, 'zh')
    ui_ja.update({
        'lede': '駅に降りたところから一日。台北駅、瑞芳駅、台中駅、高雄駅、花蓮駅のように降りる場所から始まり、夜の夜市まで続く日帰りコースで台湾の五つの街を、そして夜市グルメ、茶と路地、九份・十分の天灯、温泉、港の夜景、家族で体験、はじめての台湾まで七つのテーマで紹介します。中にはその街で食べるものも入っています。',
        'strip': '台北駅、瑞芳駅、台中駅、高雄駅、花蓮駅のように降りる場所からコースが始まり、夜にはまたその駅に戻ります。テーマコースも出発駅が決まっています。',
        'findLead': '地名ややってみたいことを一言で。好みのチップを押すと、そのテーマのコースだけが残ります。',
        'heroSub': 'すぐ出発、台湾一日コース',
    })
    ui_zh.update({
        'lede': '从车站下车的那一刻开始一天。台北站、瑞芳站、台中站、高雄站、花莲站这样下车的地方出发，一直走到夜晚夜市的一日路线：台湾五个地方，加上夜市美食、茶与巷弄、九份十分天灯、温泉、港口夜景、亲子体验、第一次来台湾七个主题。里面也写了那个地方吃什么。',
        'strip': '从台北站、瑞芳站、台中站、高雄站、花莲站下车的地方开始，晚上再回到同一个车站。主题路线也定好了出发车站。',
        'findLead': '把地名或想做的事写成一个词。按口味标签，只留下那个主题的路线。',
        'heroSub': '马上出发，台湾一日游',
    })
    for lang, blk in (('ja', ui_ja), ('zh', ui_zh)):
        blk['phase'] = PHASE[lang]
    ko_blk = dict(UI_KO)
    ko_blk['phase'] = PHASE['ko']
    en_blk = dict(UI_EN)
    en_blk['phase'] = PHASE['en']

    header = '''/* ==========================================================================
   당장 가볼까? · 대만 하루 코스 (Taiwan Day-Trip Courses)
   data.js — 다섯 곳, 한 곳에 하루 코스 하나씩. KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/cities/*.json 을 고친 뒤 tools/build_data.py 를 다시 돌립니다.
   ========================================================================== */
'''
    with open(os.path.join(ASSETS, 'data.js'), 'w', encoding='utf-8') as f:
        f.write(header)
        f.write('const REGIONS = ' + js(regions) + ';\n\n')
        f.write('const UI = {\n')
        f.write('  ko: ' + ui_block(ko_blk) + ',\n')
        f.write('  en: ' + ui_block(en_blk) + ',\n')
        f.write('  ja: ' + ui_block(ui_ja) + ',\n')
        f.write('  zh: ' + ui_block(ui_zh) + '\n};')
        f.write('\n\n')
        f.write('const CITIES = ' + js(cities) + ';\n\n')
        f.write('const TASTES = ' + js(tastes) + ';\n')

    with open(os.path.join(ASSETS, 'themes.js'), 'w', encoding='utf-8') as f:
        f.write('/* 테마별 하루 코스 — tools/themes/*.json 에서 생성 (tools/build_data.py) */\n')
        f.write('const THEMES = ' + js(themes) + ';\n')

    for v in practical.values():
        for k in ('budget', 'back'):
            for lang in LANGS:
                if isinstance(v[k], dict) and not v[k].get(lang):
                    tr = cache.get(lang + '|' + v[k].get('ko', '').strip())
                    if tr:
                        v[k][lang] = tr
    with open(os.path.join(ASSETS, 'practical.js'), 'w', encoding='utf-8') as f:
        f.write('/* 하루 실용 정보 — 이동·예산·귀환 (tools/practical.json 에서 생성) */\n')
        f.write('const PRACTICAL = ' + js(practical) + ';\n')

    # ------------------------------------------------------- credits
    used = set()
    for c in cities:
        used.add(c['id'] + '-cover')
        for p in c.get('photos', []):
            used.add(p['file'])
        for s in c['courses'][0]['steps']:
            if s.get('photo'):
                used.add(s['photo'])
    for t in themes:
        used.add('th-' + t['id'])
        for p in t.get('photos', []):
            used.add(p['file'])
        for s in t['course']['steps']:
            if s.get('photo'):
                used.add(s['photo'])
    creds = {}
    missing = []
    for key in sorted(used):
        path = os.path.join(ROOT, 'images', key + '.json')
        if not os.path.exists(path):
            missing.append(key)
            continue
        m = json.load(open(path, encoding='utf-8'))
        creds[key] = {
            'title': m.get('title', ''),
            'author': m.get('author', ''),
            'license': m.get('license', ''),
            'page': m.get('page', ''),
        }
    with open(os.path.join(ASSETS, 'credits.js'), 'w', encoding='utf-8') as f:
        f.write('/* 사진 출처 — 위키미디어 공용 (tools/download.py 로 수집) */\n')
        f.write('const PHOTO_CREDITS = ' + js(creds) + ';\n')
    if missing:
        print('MISSING photos:', len(missing), ', '.join(missing[:20]))
    print('built data.js / themes.js / practical.js / credits.js —',
          len(cities), 'cities,', len(themes), 'themes,', len(creds), '/', len(used), 'credits')


if __name__ == '__main__':
    main()
