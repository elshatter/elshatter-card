var API = 'https://script.google.com/macros/s/AKfycbx4XXMlWQOsbhroJp1MN8aOAzwHYlNjnR5kMItBtjf4JcsZn9-XQMbIDRRe_FR_ZvBs/exec';

// The shop's own copy of the data lives in Supabase. MemberPass stays the source of the
// number on the wallet pass; Supabase keeps the record the shop owns.
var SB_URL = 'https://xhldbraabjgonhwcxujl.supabase.co';
var SB_KEY = 'sb_publishable_FhWCwEqI_on-DntB2aGWZg_NUHERTNq';

function call(action, payload) {
  var body = { action: action };
  if (payload) { for (var k in payload) { body[k] = payload[k]; } }
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    redirect: 'follow'
  }).then(function (r) { return r.json(); });
}

function sbRpc(fn, args) {
  return fetch(SB_URL + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SB_KEY,
      'Authorization': 'Bearer ' + SB_KEY
    },
    body: JSON.stringify(args || {})
  }).then(function (r) { return r.json(); });
}

function normPhone(p) {
  p = String(p || '').replace(/[^0-9]/g, '');
  if (p.length === 11 && p.charAt(0) === '0') return '20' + p.slice(1);
  if (p.length === 12 && p.indexOf('20') === 0) return p;
  return p;
}

// fire and forget: the customer never waits for the shop's own copy
function sbStamp(phone, name, points) {
  try {
    sbRpc('record_stamp', { p_phone: normPhone(phone), p_name: name || '', p_points: Number(points || 0), p_mp_id: null });
  } catch (e) {}
}
