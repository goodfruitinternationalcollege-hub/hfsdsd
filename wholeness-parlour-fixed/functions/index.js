// Cloud Functions stubs for Paystack verify & signed URL
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
exports.verifyPaystack = functions.https.onRequest((req,res)=>{ res.send('verifyPaystack stub'); });
exports.getSignedUrl = functions.https.onRequest((req,res)=>{ res.send('getSignedUrl stub'); });
