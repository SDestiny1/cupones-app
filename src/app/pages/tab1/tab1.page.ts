import { CapacitorBarcodeScannerScanResult } from "./../../../../node_modules/@capacitor/barcode-scanner/dist/esm/definitions";
import { CouponService } from "./../../services/coupon.service";
import { Component, inject } from "@angular/core";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonSegmentView,
  IonSegmentContent,
  IonGrid,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonCardContent,
  IonRow,
  IonItem,
  IonText,
  IonIcon,
} from "@ionic/angular/standalone";
import { Coupon, ICouponData } from "src/app/models/coupon.model";
import { FilterCouponCategoryPipe } from "src/app/pipes/filter-coupon-category-pipe";
import { JsonPipe } from "@angular/common";
import { NgTemplateOutlet } from "@angular/common";
import { cameraOutline } from "ionicons/icons";
import { addIcons } from "ionicons";
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerTypeHint,
} from "@capacitor/barcode-scanner";
import { Capacitor } from "@capacitor/core";
import { ToastService } from "src/app/toast.service";

@Component({
  selector: "app-tab1",
  templateUrl: "tab1.page.html",
  styleUrls: ["tab1.page.scss"],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonSegmentView,
    IonSegmentContent,
    FilterCouponCategoryPipe,
    JsonPipe,
    IonGrid,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonImg,
    IonCardContent,
    IonRow,
    NgTemplateOutlet,
    IonItem,
    IonText,
    IonIcon,
  ],
})
export class Tab1Page {
  private couponService: CouponService = inject(CouponService);
  private toastService: ToastService = inject(ToastService);

  coupons: Coupon[] = [];

  async ionViewWillEnter() {
    this.coupons = await this.couponService.getCoupons();
    console.log(this.coupons);
  }

  changeActive(coupon: Coupon) {
    coupon.active = !coupon.active;
    this.couponService.saveCoupons(this.coupons);
  }

  startCamera() {
    CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
    }).then((resultBarcode: CapacitorBarcodeScannerScanResult) => {
      console.log(resultBarcode);
      if (resultBarcode.ScanResult) {
        try {
          const couponData: ICouponData = JSON.parse(resultBarcode.ScanResult);
          const coupon = new Coupon(couponData);
          if (coupon.isValid()) {
            const couponExists = this.coupons.some((c: Coupon) =>
              c.isEqual(coupon)
            );
            if (!couponExists) {
              this.coupons = [...this.coupons, coupon];
              this.couponService.saveCoupons(this.coupons);
              this.toastService.showToast("Cupón agregado:");
            } else {
              this.toastService.showToast("El cupón ya existe");
            }
          } else {
            this.toastService.showToast("El cupón no es válido");
          }
        } catch (error) {
          console.error(error);
          console.error("QR error");
        }
      }
    });
  }
}
