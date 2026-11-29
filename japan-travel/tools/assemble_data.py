#!/usr/bin/env python3
"""REGIONS + UI + CITIES + TASTES 를 모아 assets/data.js 를 만듭니다."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
r = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

head = '''/* ==========================================================================
   당장 가볼까? · Japan Day-Trip Courses
   data.js — 5 cities, one 1-day course each (ko / en, ja / zh 는 tools/i18n_build.py)
   --------------------------------------------------------------------------
   Adding a new city: copy one block into CITIES.
   Course steps use phase: start | morning | lunch | afternoon | evening | return
   Every place needs a `q` — the words typed into Google Maps.
   Food entries are dishes only (no shop names), as the user asked.
   ========================================================================== */

const REGIONS = [
  { id: 'all',      ko: '전체', en: 'All' },
  { id: 'kanto',    ko: '간토', en: 'Kanto' },
  { id: 'kansai',   ko: '간사이', en: 'Kansai' },
  { id: 'kyushu',   ko: '규슈', en: 'Kyushu' },
  { id: 'hokkaido', ko: '홋카이도', en: 'Hokkaido' }
];

'''

tastes = '''
/* ───────────── 취향 칩 (홈 통합 찾기) ─────────────
   id 는 themes.js 의 테마 id 와 같습니다. 칩을 누르면 그 테마만 남습니다. */
const TASTES = [
  { id: 'onsen',    emoji: '♨️', ko: '온천', en: 'Onsen' },
  { id: 'food',     emoji: '🍜', ko: '먹거리', en: 'Food' },
  { id: 'night',    emoji: '🌃', ko: '야경', en: 'Night views' },
  { id: 'anime',    emoji: '🎮', ko: '애니', en: 'Anime' },
  { id: 'heritage', emoji: '⛩️', ko: '고도', en: 'Old capitals' },
  { id: 'fuji',     emoji: '🗻', ko: '후지산', en: 'Mount Fuji' },
  { id: 'hokkaido', emoji: '❄️', ko: '홋카이도', en: 'Hokkaido' },
  { id: 'first',    emoji: '🎒', ko: '첫 여행', en: 'First trip' }
];
'''

out = head + r('tools/ui_block.js').rstrip() + '\n\n' + r('tools/cities_jp.js').strip() + '\n' + tastes
open(os.path.join(ROOT, 'assets/data.js'), 'w', encoding='utf-8').write(out)
print('data.js', len(out))

themes = '''/* ==========================================================================
   당장 가볼까? · Japan Day-Trip Courses
   themes.js — 8 one-day themes (ko / en; ja / zh 는 tools/i18n_build.py)
   --------------------------------------------------------------------------
   Every theme: name / tag / intro / hub (station or airport), one day course,
   key conditions (conds), representative places (places), local dishes only,
   photographs from Wikimedia Commons.
   ========================================================================== */

''' + r('tools/themes_jp.js').strip() + '\n'
open(os.path.join(ROOT, 'assets/themes.js'), 'w', encoding='utf-8').write(themes)
print('themes.js', len(themes))
