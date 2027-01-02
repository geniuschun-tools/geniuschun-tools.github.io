(function (root) {
  // v: field values. An empty text field becomes a [label] gap, so nobody sends an unfinished rule by accident.
  const LABEL = { place: 'place name', max: 'maximum guests', cin: 'check-in time', cout: 'check-out time', q1: 'quiet hours start', q2: 'quiet hours end', petFee: 'pet fee', petMax: 'number of pets', smokeAt: 'smoking area', park: 'parking', contact: 'how to reach you' };
  function build(raw) {
    const v = {};
    for (const k in raw) v[k] = String(raw[k]).trim();
    for (const k in LABEL) if (!v[k]) v[k] = '[' + LABEL[k] + ']';
    const R = [];
    R.push(['Guests', 'The home is for up to ' + v.max + ' guests, counting everyone who stays the night.' +
      (v.visit === 'no' ? ' Please don\'t bring visitors who aren\'t on the booking.' : v.visit === 'ask' ? ' Ask me before you invite visitors.' : ' Daytime visitors are fine. They leave before quiet hours start.'), 'Up to ' + v.max + ' guests']);
    R.push(['Check-in and check-out', 'Check-in is from ' + v.cin + '. Check-out is by ' + v.cout + '. Ask me first if you need a different time.', 'Check-in from ' + v.cin + ', check-out by ' + v.cout]);
    R.push(['Quiet hours', 'Quiet hours are from ' + v.q1 + ' to ' + v.q2 + '. Please keep voices and music low, indoors and outdoors.', 'Quiet hours ' + v.q1 + ' to ' + v.q2]);
    R.push(['Parties', v.party === 'no' ? 'No parties or events.' : 'Small gatherings are possible if I agree in writing before you arrive.', v.party === 'no' ? 'No parties or events' : 'Gatherings only with written approval']);
    R.push(['Pets', v.pet === 'no' ? 'No pets, please.' : v.pet === 'ask' ? 'Ask me before you bring a pet. Tell me what kind it is and how big.' : 'Pets allowed: ' + v.petMax + '. The fee is ' + v.petFee + ' per stay. Please don\'t leave a pet alone in the home.',
      v.pet === 'no' ? 'No pets' : v.pet === 'ask' ? 'Pets only if I agree first' : 'Pets allowed: ' + v.petMax + ', ' + v.petFee + ' per stay']);
    R.push(['Smoking', v.smoke === 'no' ? 'No smoking or vaping anywhere on the property.' : 'No smoking or vaping indoors. You can smoke here: ' + v.smokeAt + '.', v.smoke === 'no' ? 'No smoking or vaping' : 'No smoking or vaping indoors']);
    R.push(['Parking', 'Parking: ' + v.park + '.', '']);
    R.push(['If something breaks', 'Tell me the same day. It\'s easier to fix while you\'re still here.', '']);
    R.push(['Before you leave', 'Close the windows, turn off the lights and lock the door. Then send me a message.', '']);
    return {
      full: 'House rules for ' + v.place + '\n\n' + R.map((r, i) => (i + 1) + '. ' + r[0] + '\n' + r[1]).join('\n\n') + '\n\nQuestions? ' + v.contact,
      short: R.filter(r => r[2]).map(r => '- ' + r[2]).join('\n')
    };
  }
  root.HouseRules = { build, LABEL };
  if (typeof module !== 'undefined') module.exports = root.HouseRules;
})(typeof window !== 'undefined' ? window : globalThis);
