import { hasImmediateLowPerformanceHint } from './useAdaptivePerformance';

const originalDeviceMemory = Object.getOwnPropertyDescriptor(navigator, 'deviceMemory');
const originalHardwareConcurrency = Object.getOwnPropertyDescriptor(navigator, 'hardwareConcurrency');
const originalMatchMedia = window.matchMedia;

function setHardware({ memory, cores, compactMobile = false, compactLaptop = false }) {
  Object.defineProperty(navigator, 'deviceMemory', { configurable: true, value: memory });
  Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, value: cores });
  window.matchMedia = jest.fn(query => ({
    matches: (compactMobile && query === '(max-width: 900px)')
      || (compactLaptop && query === '(min-width: 901px) and (max-width: 1440px) and (max-height: 900px)'),
    media: query,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));
}

afterEach(() => {
  window.history.replaceState({}, '', '/');
  window.matchMedia = originalMatchMedia;
  if (originalDeviceMemory) Object.defineProperty(navigator, 'deviceMemory', originalDeviceMemory);
  else delete navigator.deviceMemory;
  if (originalHardwareConcurrency) Object.defineProperty(navigator, 'hardwareConcurrency', originalHardwareConcurrency);
  else delete navigator.hardwareConcurrency;
});

test('starts low mode immediately on a four-gigabyte laptop', () => {
  setHardware({ memory: 4, cores: 4 });
  expect(hasImmediateLowPerformanceHint()).toBe(true);
});

test('starts low mode immediately on a compact eight-gigabyte laptop', () => {
  setHardware({ memory: 8, cores: 8, compactLaptop: true });
  expect(hasImmediateLowPerformanceHint()).toBe(true);
});

test('keeps full mode on capable desktop hardware', () => {
  setHardware({ memory: 8, cores: 8 });
  expect(hasImmediateLowPerformanceHint()).toBe(false);
});

test('honors the explicit low-performance preview parameter', () => {
  setHardware({ memory: 8, cores: 8 });
  window.history.replaceState({}, '', '/?performance=low');
  expect(hasImmediateLowPerformanceHint()).toBe(true);
});
