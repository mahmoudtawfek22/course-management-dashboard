import { TestBed } from '@angular/core/testing';

import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
  });

  it('stores and retrieves a serialisable value', () => {
    service.set('key', { a: 1, b: ['x', 'y'] });
    expect(service.get('key', null)).toEqual({ a: 1, b: ['x', 'y'] });
  });

  it('returns the fallback when a key is missing', () => {
    expect(service.get('missing', 'fallback')).toBe('fallback');
  });

  it('removes a stored key', () => {
    service.set('temp', 'value');
    service.remove('temp');
    expect(service.get('temp', null)).toBeNull();
  });
});
