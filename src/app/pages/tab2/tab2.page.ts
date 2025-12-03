import { Component, inject } from "@angular/core";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonText,
  IonCol,
  IonRow,
  IonGrid,
  IonIcon,
} from "@ionic/angular/standalone";
import { QRCodeComponent } from "angularx-qrcode";
import { Coupon } from "src/app/models/coupon.model";
import { CouponService } from "src/app/services/coupon.service";
import {
  ScreenBrightness,
  GetBrightnessReturnValue,
} from "@capacitor-community/screen-brightness";
import { Platform } from "@ionic/angular";
import { App } from "@capacitor/app";

@Component({
  selector: "app-tab2",
  templateUrl: "tab2.page.html",
  styleUrls: ["tab2.page.scss"],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    QRCodeComponent,
    IonText,
    IonCol,
    IonRow,
    IonGrid,
    IonIcon,
  ],
})
export class Tab2Page {
  private couponService: CouponService = inject(CouponService);
  private currentBrightness!: GetBrightnessReturnValue;
  private platform: Platform = inject(Platform);

  QRCode!: string;

  async ionViewWillEnter() {
    if (!this.platform.is("desktop")) {
      this.currentBrightness = await ScreenBrightness.getBrightness();
      this.setMaxBrightness();
      if (this.platform.is("ios")) {
        App.addListener("appStateChange", (state) => {
          if (state.isActive) this.setMaxBrightness();
          else this.restoreBrightness();
        });
      }
    }
    const coupons: Coupon[] = await this.couponService.getCoupons();
    const couponsActive: Coupon[] = coupons.filter(
      (coupon: Coupon) => coupon.active
    );
    this.QRCode = couponsActive.length > 0 ? JSON.stringify(couponsActive) : "";
  }

  ionViewDidLeave() {
    if (!this.platform.is("desktop")) {
      this.restoreBrightness();
      App.removeAllListeners();
    }
  }

  setMaxBrightness() {
    ScreenBrightness.setBrightness({ brightness: 1 });
  }

  restoreBrightness() {
    ScreenBrightness.setBrightness({
      brightness: this.currentBrightness.brightness,
    });
  }
  constructor() {}
}
