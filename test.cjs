const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const core = source.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {tcToFrames, framesToTc, duration} = vm.runInNewContext(core + ';({tcToFrames, framesToTc, duration})');
test('25 fps: 30 frames, then 31 with inclusive OUT', () => {
  const a=tcToFrames('10:00:00:00','25'), b=tcToFrames('10:00:01:05','25');
  assert.equal(duration(a,b,'25',false).frames,30);
  assert.equal(duration(a,b,'25',true).timecode,'00:00:01:06');
});
test('NDF labels versus real seconds', () => {
  const d=duration(0,24,'23.976',false);
  assert.equal(d.timecode,'00:00:01:00');
  assert.ok(Math.abs(d.seconds-1.001)<1e-10);
});
test('hour boundary and varied rates', () => {
  for (const fps of ['24','25','30','50','60']) {
    assert.equal(framesToTc(tcToFrames('00:59:59:00',fps)+Number(fps),fps),'01:00:00:00');
  }
});
test('invalid inputs and reversed OUT', () => {
  assert.throws(()=>tcToFrames('00:00:01:25','25'));
  assert.throws(()=>tcToFrames('00:01:60:00','25'));
  assert.throws(()=>tcToFrames('00:00:00;00','25'));
  assert.throws(()=>duration(5,4,'25',true),/OUT liegt vor IN/);
});
test('equal endpoints', () => {
  assert.equal(duration(30,30,'25',false).frames,0);
  assert.equal(duration(30,30,'25',true).frames,1);
});
