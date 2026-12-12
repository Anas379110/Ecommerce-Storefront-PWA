import assert from 'node:assert/strict';
import test from 'node:test';
import { readCatalog } from '../lib/catalog.ts';
test('catalog pages do not repeat or omit items',()=>{const a=readCatalog({})!;assert.equal(a.total,12);const b=readCatalog({cursor:a.nextCursor!})!;assert.equal(b.nextCursor,null);assert.equal(new Set([...a.products,...b.products].map(p=>p[0])).size,12);});
test('Arabic and English search and category are composable',()=>{assert.equal(readCatalog({q:' قارورة ',category:'carry'})!.products[0][0],'bottle');assert.equal(readCatalog({q:'Steel',category:'home'})!.total,0);assert.equal(readCatalog({q:'ARC'})!.products[0][0],'lamp');});
test('invalid and unsupported filters fail safely',()=>{for(const cursor of ['NaN','-6','1','99','1e1','6.0'])assert.equal(readCatalog({cursor}),null);assert.equal(readCatalog({category:'unknown'}),null);});
