import { expect, spyOn, test } from 'bun:test';
import { fetchBuildId } from '../app/utils/buildUpdate';

const assets = new URL('https://millwright.example.test/instance/assets/');

test('fetches fresh manifest', async () => {
  const fetch = spyOn(globalThis, 'fetch').mockImplementation(async (input, options) => {
    const url = new URL(String(input));
    if (
      url.pathname === '/instance/assets/builds/latest.json' &&
      url.searchParams.has('t') &&
      options?.cache === 'no-store'
    ) {
      return Response.json({ id: 'new-build' });
    }
    return Response.json({ id: 'cached-build' });
  });
  try {
    expect(await fetchBuildId(assets, new AbortController().signal)).toBe('new-build');
  } finally {
    fetch.mockRestore();
  }
});

test('rejects missing build ID', async () => {
  const fetch = spyOn(globalThis, 'fetch').mockImplementation(async () =>
    Response.json({ timestamp: 123456 }),
  );
  try {
    await expect(fetchBuildId(assets, new AbortController().signal)).rejects.toThrow(
      'Invalid build manifest.',
    );
  } finally {
    fetch.mockRestore();
  }
});
