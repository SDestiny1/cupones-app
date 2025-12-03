import { TestBed } from "@angular/core/testing";

import { CouponService } from "./coupon.service";

describe("Coupon", () => {
  let service: CouponService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CouponService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
