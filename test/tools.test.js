import test from 'node:test';import assert from 'node:assert/strict';import {toolsFor} from '../src/tools.js';
test('writes disabled by default',()=>{const t=toolsFor({});assert.equal(t.length,4);assert.ok(t.every(x=>x.annotations.readOnlyHint));assert.equal(toolsFor({},{writes:true}).length,7);});
test('commitment status',async()=>{const t=toolsFor({status:async()=>({status:'reserved'})}).find(x=>x.name==='verify_commitment');assert.deepEqual(await t.run({id:'a'}),{id:'a',active:true,status:'reserved',mode:'simulation'});});
