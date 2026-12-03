const test = require('node:test');
const assert = require('node:assert');
const centerMean = require('../index.js').centerMean;
test('two pins sit halfway in coordinate space', () => {
  const fc = { type:'FeatureCollection', features:[
    { type:'Feature', properties:{}, geometry:{ type:'Point', coordinates:[0,0] } },
    { type:'Feature', properties:{}, geometry:{ type:'Point', coordinates:[4,0] } }
  ]};
  const out = centerMean(fc);
  assert.deepStrictEqual(out.geometry.coordinates, [2, 0]);
});
