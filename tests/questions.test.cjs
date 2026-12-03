const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const bank=source.slice(source.indexOf('const rnd='),source.indexOf('function exprText'));
const run=code=>vm.runInNewContext(`const K='#3b2f4a';${bank}\n${code}`,{assert});

test('inline script is syntactically valid',()=>new vm.Script(source));
test('all five stages generate valid choices and explanations',()=>run(`
  for(let stage=1;stage<=5;stage++)for(let i=0;i<5000;i++){
    const p=makeProblem(stage);
    assert.equal(p.stage,stage);assert.ok(p.fig);assert.ok(p.hintMsg);
    assert.ok(p.choices.includes(p.ans));assert.ok(p.choices.length>=2&&p.choices.length<=4);
    assert.equal(new Set(p.choices).size,p.choices.length);
  }
`));
test('generated shapes match the requested quadrilateral category',()=>run(`
  for(const [kind,name] of Object.entries({trap:'사다리꼴',rtrap:'사다리꼴',para:'평행사변형',rect:'직사각형',rhombus:'마름모',square:'정사각형',rsquare:'정사각형',one:'사각형',gen:'사각형'}))for(let i=0;i<1000;i++){
    const info=quadInfo(mkShape(kind));assert.equal(info.name,name);assert.ok(info.convex);assert.ok(info.L.every(n=>n>1.9));
  }
`));
