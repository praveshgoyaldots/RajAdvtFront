import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { AppSetting } from "../Model/appsetting";

@Injectable({
  providedIn: "root",
})

export class CommonService {

  constructor(
    private readonly _baseService: BaseService
  ) { }

  IsGovernmentPortal() {
    let isGovtPortal: boolean = true;

    let originUrl = window.location !== window.parent.location ? document.referrer : document.location.href;
    if (originUrl && originUrl.toLowerCase().includes('.translate.goog')) {
      isGovtPortal = false;
    }
    return isGovtPortal;
  }

  GetAllDDL(model: any, usertype = "", userId = 0) {
    return this._baseService.get(AppSetting.GetDDlUrl + model + "&userType=" + usertype + "&userid=" + userId);
  }

  GetDDL(key: any, id: any = 0, id2: any = 0) {
    return this._baseService.get(AppSetting.GetSingleDDlUrl + key + "&id=" + id + "&id2=" + id2);
  }

  GetDistrictByState(code: number) {
    return this._baseService.get(AppSetting.GetDistrictByStateUrl + code);
  }

  // getGenerateRandom(length = 7): Number {
  //   return Math.random(length);
  // }

  getGenerateRandom(length = 7) {
    return Math.floor(Math.pow(10, length - 1) + Math.random() * (Math.pow(10, length) - Math.pow(10, length - 1) - 1));
  }

}
