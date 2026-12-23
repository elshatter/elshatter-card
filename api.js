var API = 'https://script.google.com/macros/s/AKfycbx4XXMlWQOsbhroJp1MN8aOAzwHYlNjnR5kMItBtjf4JcsZn9-XQMbIDRRe_FR_ZvBs/exec';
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
