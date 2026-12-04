/**
 * 스터디카페 OG 원격 안내방송 트리거 (og-broadcast)
 * - 폴링:  ?action=poll&callback=cb      (JSONP)
 * - 방송:  ?action=trigger&track=lounge|laptop|hallway|studyroom|park|smoke|cafe|close&k=비밀키
 * - 상태:  ?action=status&callback=cb
 * ScriptProperties: SECRET, seq, track, ts, updated
 */
var TRACKS = {
  lounge: '라운지',
  laptop: '노트북존·2인석',
  hallway: '복도',
  studyroom: '스터디룸',
  park: '외부차량 주차금지',
  smoke: '주차장 금연',
  cafe: '무인카페 1인1메뉴·정숙',
  close: '무인카페 새벽2시 마감'
};

/** 허용 트랙 목록(오류 응답용) */
function trackIds() {
  var ids = [];
  for (var k in TRACKS) {
    if (TRACKS.hasOwnProperty(k)) { ids.push(k); }
  }
  return ids;
}

var DEFAULT_SECRET = 'ogb-change-me-0000';

function props() {
  return PropertiesService.getScriptProperties();
}

function nowKst() {
  return Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
}

function readState() {
  var all = props().getProperties() || {};
  var seq = Number(all.seq || 0);
  if (!seq) { seq = 0; }
  return {
    ok: true,
    seq: seq,
    track: all.track || '',
    ts: all.ts || '',
    updated: all.updated || ''
  };
}

function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  var action = String(p.action || 'poll');
  var cb = String(p.callback || '');
  var res;
  try {
    if (action === 'trigger') {
      res = handleTrigger(p);
    } else if (action === 'status') {
      res = readState();
      res.tracks = TRACKS;
    } else {
      res = readState();
      res.tracks = TRACKS;
      res.now = nowKst();
    }
  } catch (err) {
    res = { ok: false, error: String(err) };
  }
  return out(res, cb);
}

function handleTrigger(p) {
  var sp = props();
  var all = sp.getProperties() || {};
  var secret = all.SECRET || DEFAULT_SECRET;
  if (String(p.k || '') !== secret) {
    return { ok: false, error: 'bad_key' };
  }
  var track = String(p.track || '');
  if (!TRACKS[track]) {
    return { ok: false, error: 'bad_track', allowed: trackIds() };
  }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return { ok: false, error: 'busy' };
  }
  try {
    var seq = Number(all.seq || 0) + 1;
    var stamp = nowKst();
    sp.setProperties({
      seq: String(seq),
      track: track,
      ts: stamp,
      updated: stamp
    }, false);
    return { ok: true, seq: seq, track: track, label: TRACKS[track], ts: stamp };
  } finally {
    lock.releaseLock();
  }
}

function out(obj, cb) {
  var json = JSON.stringify(obj);
  if (cb) {
    if (!/^[A-Za-z_$][A-Za-z0-9_$.]{0,60}$/.test(cb)) { cb = 'cb'; }
    return ContentService
      .createTextOutput(cb + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 최초 1회: 편집기에서 직접 실행하면 비밀키를 난수로 만들고 seq를 초기화합니다.
 * (이미 값이 있으면 덮어쓰지 않습니다.)
 */
function setupOnce() {
  var sp = props();
  if (!sp.getProperty('SECRET')) {
    var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var s = '';
    for (var i = 0; i < 24; i++) { s += chars.charAt(Math.floor(Math.random() * chars.length)); }
    sp.setProperty('SECRET', 'ogb-' + s);
  }
  if (!sp.getProperty('seq')) { sp.setProperty('seq', '0'); }
  Logger.log('SECRET=' + sp.getProperty('SECRET') + ' seq=' + sp.getProperty('seq'));
}
