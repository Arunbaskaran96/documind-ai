import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  generateRefreshToken,
  hashRefreshToken,
} from '../../src/auth/refresh-token.util';

describe('refresh token utility', () => {
  it('generates a non-empty hexadecimal token', () => {
    const token = generateRefreshToken();

    assert.ok(token.length > 0);
    assert.match(token, /^[a-f0-9]+$/);
  });

  it('generates a 128-character token from 64 random bytes', () => {
    const token = generateRefreshToken();

    assert.equal(token.length, 64 * 2);
  });

  it('returns the same hash for the same token', () => {
    const token = 'refresh-token-value';
    const hash = hashRefreshToken(token);

    assert.match(hash, /^[a-f0-9]{64}$/);
    assert.equal(hash, hashRefreshToken(token));
  });

  it('returns different hashes for different tokens', () => {
    assert.notEqual(
      hashRefreshToken('first-refresh-token'),
      hashRefreshToken('second-refresh-token'),
    );
  });
});
