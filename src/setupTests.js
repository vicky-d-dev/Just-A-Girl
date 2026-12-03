import '@testing-library/jest-dom';
import { TextEncoder } from 'util';

// React Router needs TextEncoder; the test browser doesn't provide it.
global.TextEncoder = TextEncoder;

beforeEach(() => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});
