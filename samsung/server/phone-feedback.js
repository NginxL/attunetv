(function () {
  'use strict';
  function byId(id) { return document.getElementById(id); }
  var shareUrl = location.origin + '/get/friend';
  byId('share-project').onclick = async function () {
    try {
      if (navigator.share) await navigator.share({title:'AttuneTV', text:'Ask about the show from your phone.', url:shareUrl});
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        byId('share-result').textContent = 'Friend link copied.';
      } else byId('share-result').textContent = shareUrl;
    } catch (err) { if (err.name !== 'AbortError') byId('share-result').textContent = shareUrl; }
  };
  async function save(payload) {
    try {
      var response = await fetch('/api/tester', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      var data = await response.json();
      byId('tester-result').textContent = response.ok ? (payload.remove ? 'Tester entry removed.' : 'Tester entry saved.') : (data.error || 'Please try again.');
      if (response.ok) byId('tester-checkin').reset();
    } catch (err) { byId('tester-result').textContent = 'Could not reach AttuneTV. Please try again.'; }
  }
  byId('tester-checkin').onsubmit = function (event) {
    event.preventDefault();
    save({nickname:byId('tester-name').value.trim(), consent:byId('tester-consent').checked});
  };
  byId('remove-tester').onclick = function () { save({remove:true}); };
}());
