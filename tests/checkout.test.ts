import assert from 'node:assert/strict';
import test from 'node:test';
import {parseCheckout,testKey} from '../lib/checkout.ts';
test('Checkout adapter derives product and price on the server',()=>{assert.deepEqual(parseCheckout({lines:[{id:'lamp',quantity:2,price:1}]}),[{quantity:2,price_data:{currency:'usd',unit_amount:4800,product_data:{name:'Arc lamp'}}}]);});
test('Checkout refuses invalid quantities, duplicate ids and unknown products',()=>{for(const lines of [[],[{id:'somewhere',quantity:1}],[{id:'lamp',quantity:0}],[{id:'lamp',quantity:1.1}],[{id:'lamp',quantity:10}],[{id:'lamp',quantity:1},{id:'lamp',quantity:1}]])assert.equal(parseCheckout({lines}),null);});
test('Checkout adapter cannot use live keys',()=>{assert.equal(testKey(undefined),false);assert.equal(testKey('sk_live_ABC0123456789'),false);assert.equal(testKey('sk_test_ABC0123456789'),true);});
