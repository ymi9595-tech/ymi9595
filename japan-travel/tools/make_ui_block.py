#!/usr/bin/env python3
"""한국 data.js 의 UI 블록을 일본용으로 바꿔 tools/ui_block.js 를 만듭니다."""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KO = os.path.join(ROOT, '..', 'korea-travel', 'assets', 'data.js')
OUT = os.path.join(ROOT, 'tools', 'ui_block.js')

src = open(KO, encoding='utf-8').read()
i = src.index('const UI = {')
j = src.index('const CITIES = [')
block = src[i:j].rstrip() + '\n'

KO_NEW = {
    'brandSub': '바로 출발, 일본 하루 코스',
    'kicker': '일본 한 바퀴',
    'heroSub': '바로 출발, 일본 하루 코스',
    'lede': '역에 내려서부터 하루. 도쿄역, 오사카 난바, 교토역, 하카타역, 삿포로역처럼 내리는 자리에서 시작해 저녁 야경까지 이어지는 당일치기 코스로 일본 다섯 도시를, 그리고 온천·료칸, 미식·시장, 야경, 애니메이션 성지, 고도(古都), 첫 일본 여행, 후지산, 홋카이도까지 여덟 가지 테마로 소개합니다. 안쪽에는 그 동네에서 먹는 음식까지 담았어요.',
    'trust1': '도시 5곳',
    'trust2': '도착역에서 시작',
    'trust3': '테마 8가지',
    'findPlaceholder': '지역·테마·키워드 — 예: 온천, 교토, 라멘',
    'findNone': '맞는 곳이 없습니다. “온천”, “라멘”, “야경”처럼 짧게 써 보세요.',
    'pracNote': '요금과 운행 시간은 출발지·시기에 따라 달라집니다. 떠나기 전에 한 번 더 확인하세요. 식당·카페 이름은 싣지 않습니다.',
    'naver': '애플 지도',
    'creditsNote': '이 사진들은 위키미디어 공용(Wikimedia Commons)에서 가져왔습니다. 사진마다 촬영자와 라이선스를 적었습니다.',
    'footer': '단비랩이 만든 무료 여행 노트 · 제휴 링크 포함 · 개인정보 수집 없음',
    'stripB': '도착하는 역에서 시작합니다.',
    'strip': '도쿄역, 난바역, 교토역, 하카타역, 삿포로역처럼 내리는 자리에서 코스가 열리고, 저녁에는 다시 그 역으로 돌아옵니다. 테마 코스도 출발역·공항이 정해져 있어요.',
    'booksTitle': '📚 단비랩 여행 책',
    'booksSub': '이 사이트에 담은 길과 동네를 더 깊이 다룬 단비랩 전자책입니다.',
    'booksSideHint': '여행·일본 체험 전자책'
}

EN_NEW = {
    'brandSub': 'Japan on a one-day course',
    'kicker': 'A round of Japan',
    'heroSub': 'Japan on a one-day course',
    'lede': 'From the station you step out of. One-day courses that begin at Tokyo Station, Namba in Osaka, Kyoto Station, Hakata Station or Sapporo Station and run to the night view — five Japanese cities, plus eight themes: hot springs and ryokan, food markets, night views, anime districts, old capitals, a first trip to Japan, Mount Fuji and Hokkaido. Each course ends with what that town eats.',
    'trust1': '5 cities',
    'trust2': 'Starting at the station',
    'trust3': '8 themes',
    'findPlaceholder': 'Place, theme or keyword — e.g. onsen, Kyoto, ramen',
    'findNone': 'Nothing matches. Try a short word like “onsen”, “ramen” or “night view”.',
    'pracNote': 'Fares and timetables change with the origin and the season. Check once more before you go. No restaurant or café names are listed.',
    'naver': 'Apple Maps',
    'creditsNote': 'These photographs come from Wikimedia Commons. Photographer and licence are listed for each.',
    'footer': 'A free travel notebook by Danbi Lab · some booking links are affiliate · no data collected',
    'stripB': 'Every route starts where you arrive.',
    'strip': 'At Tokyo Station, Namba, Kyoto Station, Hakata Station or Sapporo Station — the course opens at the exit you walk out of, and comes back there in the evening.',
    'booksTitle': '📚 DanbiLab Books',
    'booksSub': 'DanbiLab e-books that go deeper into the routes and towns on this site.',
    'booksSideHint': 'Travel & Japan experience e-books'
}

ja_patch = {
    'brandSub': 'すぐ出発、日本日帰りコース',
    'kicker': '日本をひと回り',
    'heroSub': 'すぐ出発、日本日帰りコース',
    'trust1': '5つの都市',
    'trust2': '到着駅からスタート',
    'trust3': '8つのテーマ',
}


def patch(block, lang_start, table):
    """lang_start 이후 첫 등장만 바꿉니다."""
    k = block.index(lang_start)
    head, tail = block[:k], block[k:]
    for key, val in table.items():
        pat = re.compile(r"(^    %s: ')[^']*(')" % key, re.M)
        tail, n = pat.subn(lambda m: m.group(1) + val.replace("'", "\\'") + m.group(2), tail, count=1)
        if n == 0:
            print('  !! key not found:', key)
    return head + tail


block = patch(block, '  ko: {', KO_NEW)
block = patch(block, '  en: {', EN_NEW)

# 언어별 함수 문구 안의 "도시 N곳" 같은 것은 키 함수라 그대로 둡니다.
open(OUT, 'w', encoding='utf-8').write(block)
print('wrote', OUT, len(block))
