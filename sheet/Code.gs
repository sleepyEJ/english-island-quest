/**
 * 영어 섬 탐험: 학생 결과를 이 구글 시트에 모으는 코드
 * 시트의 [확장 프로그램] > [Apps Script]에 전체를 붙여 넣고 웹 앱으로 배포합니다.
 *
 * '결과' 시트: 학생이 한 단계를 마칠 때마다 한 줄씩 쌓입니다.
 * '명단' 시트: 선생님이 닉네임과 이름을 적으면 '결과'의 이름 칸이 자동으로 채워집니다.
 * @OnlyCurrentDoc
 */
const HEAD = ['닉네임', '일시', '이름', '단원', '단계', '도전 차수', '점수', '통과 여부', '틀린 문제', '기록 번호'];
const STAGES = ['단어', '문장 배열하기', '문장 뜻 맞히기', '문장 쓰기'];
const MAX_ROWS = 30000; // 이보다 많이 쌓이면 더 받지 않습니다.

/** 배포한 주소를 열면 시트를 준비하고 연결 상태를 알려 줍니다. */
function doGet() {
  prepare_();
  return ContentService.createTextOutput('영어 섬 탐험 결과 시트가 연결되었습니다.');
}

/** 게임이 보낸 결과를 받아 적습니다. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const list = JSON.parse(e.postData.contents).rows;
    if (!Array.isArray(list) || list.length > 30) return json_({ok: false});
    lock.waitLock(25000);
    const sheet = prepare_();
    const last = sheet.getLastRow();
    if (last + list.length > MAX_ROWS) return json_({ok: false});
    // 같은 기록이 다시 오면 한 번만 적습니다.
    const from = Math.max(2, last - 1999);
    const seen = new Set(last < 2 ? [] : sheet.getRange(from, 10, last - from + 1, 1).getValues().map(r => String(r[0])));
    const rows = list.filter(ok_).filter(r => !seen.has(r.id) && seen.add(r.id)).map(row_);
    if (rows.length) {
      const at = last + 1;
      sheet.getRange(at, 1, rows.length, HEAD.length).setValues(rows);
      sheet.getRange(at, 3, rows.length, 1).setFormulas(rows.map((r, i) =>
        [`=IFERROR(XLOOKUP(A${at + i},'명단'!A:A,'명단'!B:B,""),"")`]));
      SpreadsheetApp.flush();
    }
    return json_({ok: true});
  } catch (err) {
    console.error(err);
    return json_({ok: false});
  } finally {
    lock.releaseLock();
  }
}

/** 형식이 맞는 기록만 받습니다. */
function ok_(r) {
  const int = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
  return r && typeof r.id === 'string' && /^[\w-]{6,40}$/.test(r.id)
    && typeof r.nick === 'string' && r.nick.length > 0 && r.nick.length <= 12
    && int(r.unit, 1, 12) && int(r.stage, 1, 4) && int(r.att, 0, 999) && int(r.score, 0, 100)
    && typeof r.pass === 'boolean'
    && Array.isArray(r.miss) && r.miss.length <= 30 && r.miss.every(m => typeof m === 'string' && m.length <= 120);
}

function row_(r) {
  const now = new Date();
  let at = new Date(r.at);
  // 기기 시계가 크게 틀리면 받은 시각을 적습니다.
  if (isNaN(at) || at > now.getTime() + 600000 || at < now.getTime() - 60 * 86400000) at = now;
  return [text_(r.nick), at, '', r.unit, STAGES[r.stage - 1], r.att || '다시 하기', r.score,
    r.pass ? '통과' : '미통과', text_(r.miss.join(' / ')), r.id];
}

/** 학생이 쓴 글자가 수식으로 바뀌지 않게 합니다. */
function text_(s) {
  return /^[=+\-@']/.test(s) ? "'" + s : s;
}

function prepare_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let list = book.getSheetByName('명단');
  if (!list) {
    list = book.insertSheet('명단');
    list.getRange('A:B').setNumberFormat('@');
    list.getRange(1, 1, 1, 2).setValues([['닉네임', '이름']]).setFontWeight('bold');
    list.setFrozenRows(1);
  }
  let sheet = book.getSheetByName('결과');
  if (!sheet) {
    sheet = book.insertSheet('결과', 0);
    sheet.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sheet.getRange('A2:A').setNumberFormat('@');
    sheet.getRange('B2:B').setNumberFormat('yyyy-mm-dd hh:mm');
    sheet.getRange('I2:J').setNumberFormat('@');
    sheet.setColumnWidth(2, 140).setColumnWidth(5, 120).setColumnWidth(9, 420);
    sheet.setFrozenRows(1);
    sheet.hideColumns(10);
  }
  return sheet;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
