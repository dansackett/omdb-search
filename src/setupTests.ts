import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'node:util'

jest.mock('axios', () => ({
  create: () => ({
    get: jest.fn(),
  }),
  isAxiosError: () => false,
}));

if (!global.TextEncoder) {
  global.TextEncoder = TextEncoder
}

if (!global.TextDecoder) {
  global.TextDecoder = TextDecoder
}
