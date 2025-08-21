import { Buffer } from "buffer";
import CryptoJS from 'crypto-js';
import Config from "react-native-config";

function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export function generateJwt({ external_id, name, email }) {
  const header = {
    alg: "HS256",
    typ: "JWT",
    kid: Config.JWT_KID,
  };

  const payload = {
    external_id,
    // email,
    // name,
    scope: "user",
    // exp: Math.floor(Date.now() / 1000) + 300,
  };

  const headerBase64 = base64UrlEncode(JSON.stringify(header));
  const payloadBase64 = base64UrlEncode(JSON.stringify(payload));


  const signature = CryptoJS
  .HmacSHA256(`${headerBase64}.${payloadBase64}`, Config.JWT_SECRET)
  .toString(CryptoJS.enc.Base64);


  const signatureBase64Url = signature
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${headerBase64}.${payloadBase64}.${signatureBase64Url}`;
}
