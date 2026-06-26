import { FormControl } from '@angular/forms';

import { greaterThan } from './app-validators';

describe('greaterThan validator', () => {
  const validator = greaterThan(0);

  it('passes for values greater than the threshold', () => {
    expect(validator(new FormControl(1))).toBeNull();
    expect(validator(new FormControl(0.5))).toBeNull();
  });

  it('fails for values equal to or below the threshold', () => {
    expect(validator(new FormControl(0))).toEqual({ greaterThan: { min: 0 } });
    expect(validator(new FormControl(-5))).toEqual({ greaterThan: { min: 0 } });
  });

  it('passes for empty values (presence is handled by required)', () => {
    expect(validator(new FormControl(null))).toBeNull();
    expect(validator(new FormControl(''))).toBeNull();
  });
});
