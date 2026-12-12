import assert from 'node:assert/strict';
import test from 'node:test';
import {validPushEndpoint} from '../lib/push-policy.ts';
test('Only documented fixed HTTPS push service endpoint patterns are allowed',()=>{assert.equal(validPushEndpoint('https://fcm.googleapis.com/fcm/send/example'),true);for(const candidate of ['https://fcm.googleapis.com.evil.invalid/fcm/send/','https://example.org/','http://fcm.googleapis.com/fcm/send/','https://fcm.googleapis.com/fcm/send/test?extra=1','https://user@fcm.googleapis.com/fcm/send/a','https://fcm.googleapis.com:444/fcm/send/a','https://127.0.0.1/','https://fcm.googleapis.com/'])assert.equal(validPushEndpoint(candidate),false);});
