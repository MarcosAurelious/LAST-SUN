/* The Last Sun: the look of each stage. The lighting itself is in movie-look.js. */
(() => {
  'use strict';
  const jungle = { glow: [.7, .85], rays: [1, .84, .48, .2], mist: [.6, .85, .6, .16, .5], lo: [0, .012, .012], hi: [1.08, 1.01, .88], con: 1.14, sat: 1.14, exp: 1.02, relief: 1, dust: 'fireflies' };
  const O = Object.assign;
  window.SunLook = window.MovieLook.create({
    store: 'lastsun-movie',
    looks: {
      s1: O({}, jungle, { dust: 'pollen' }), s2: jungle,
      s3: O({}, jungle, { rays: [.55, .85, 1, .18], mist: [.5, .82, 1, .24, .45], lo: [-.004, .01, .035], hi: [1.03, 1.01, .95], dust: 'mist' }),
      s4: O({}, jungle, { dust: 'motes' }),
      s5: O({}, jungle, { glow: [.55, 1.2], rays: [1, .5, .25, .14], mist: [1, .48, .26, .24, .45], lo: [.014, .003, .02], hi: [1.12, .98, .86], dust: 'embers' }),
      s6: O({}, jungle, { glow: [.5, 1.3], rays: [.5, 1, .5, .1], mist: [.45, 1, .5, .24, .45], lo: [-.004, .016, .014], hi: [1.03, 1.05, .9], dust: 'spores' })
    }
  });
})();
