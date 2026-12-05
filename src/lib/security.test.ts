import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { signAdminToken, verifyAdminToken } from './adminAuth';
import { isValidSameOrigin } from './csrf';

describe('adminAuth security', () => {
  it('signs and verifies tokens using ADMIN_SESSION_SECRET', () => {
    const prevSecret = process.env.ADMIN_SESSION_SECRET;
    const prevPass = process.env.ADMIN_PASSWORD;
    try {
      process.env.ADMIN_SESSION_SECRET = 'test-session-secret-32-bytes-long!';
      process.env.ADMIN_PASSWORD = 'admin-login-password';

      const token = signAdminToken();
      assert.equal(verifyAdminToken(token), true);

      // Token must NOT verify if signed directly with raw ADMIN_PASSWORD
      const ts = Date.now().toString();
      const rawSig = crypto.createHmac('sha256', 'admin-login-password').update(ts).digest('hex');
      assert.equal(verifyAdminToken(`${ts}.${rawSig}`), false);
    } finally {
      process.env.ADMIN_SESSION_SECRET = prevSecret;
      process.env.ADMIN_PASSWORD = prevPass;
    }
  });

  it('derives a domain-separated key when ADMIN_SESSION_SECRET is unset', () => {
    const prevSecret = process.env.ADMIN_SESSION_SECRET;
    const prevPass = process.env.ADMIN_PASSWORD;
    try {
      delete process.env.ADMIN_SESSION_SECRET;
      process.env.ADMIN_PASSWORD = 'fallback-password-test';

      const token = signAdminToken();
      assert.equal(verifyAdminToken(token), true);

      // Raw password HMAC must fail (key derivation is active)
      const ts = Date.now().toString();
      const rawSig = crypto.createHmac('sha256', 'fallback-password-test').update(ts).digest('hex');
      assert.equal(verifyAdminToken(`${ts}.${rawSig}`), false);
    } finally {
      process.env.ADMIN_SESSION_SECRET = prevSecret;
      process.env.ADMIN_PASSWORD = prevPass;
    }
  });

  it('rejects malformed, wrong-length, and expired tokens without throwing', () => {
    process.env.ADMIN_SESSION_SECRET = 'test-session-secret-32-bytes-long!';
    assert.equal(verifyAdminToken(null), false);
    assert.equal(verifyAdminToken(undefined), false);
    assert.equal(verifyAdminToken('invalid'), false);
    assert.equal(verifyAdminToken('12345.short'), false);

    const expiredTs = (Date.now() - 8 * 24 * 60 * 60 * 1000).toString();
    const sig = crypto
      .createHmac('sha256', Buffer.from(process.env.ADMIN_SESSION_SECRET, 'utf-8'))
      .update(expiredTs)
      .digest('hex');
    assert.equal(verifyAdminToken(`${expiredTs}.${sig}`), false);
  });
});

describe('CSRF same-origin validation', () => {
  it('allows matching origin and host', () => {
    const req = new Request('https://www.compixor-ai.cloud/api/admin/auth', {
      method: 'POST',
      headers: {
        host: 'www.compixor-ai.cloud',
        origin: 'https://www.compixor-ai.cloud',
      },
    });
    assert.equal(isValidSameOrigin(req), true);
  });

  it('rejects mismatched cross-site origin', () => {
    const req = new Request('https://www.compixor-ai.cloud/api/admin/auth', {
      method: 'POST',
      headers: {
        host: 'www.compixor-ai.cloud',
        origin: 'https://evil.example',
      },
    });
    assert.equal(isValidSameOrigin(req), false);
  });

  it('rejects mismatched referer when origin is absent', () => {
    const req = new Request('https://www.compixor-ai.cloud/api/admin/auth', {
      method: 'POST',
      headers: {
        host: 'www.compixor-ai.cloud',
        referer: 'https://evil.example/attack.html',
      },
    });
    assert.equal(isValidSameOrigin(req), false);
  });

  it('allows non-browser requests without origin or referer', () => {
    const req = new Request('https://www.compixor-ai.cloud/api/feedback', {
      method: 'POST',
      headers: {
        host: 'www.compixor-ai.cloud',
      },
    });
    assert.equal(isValidSameOrigin(req), true);
  });
});
