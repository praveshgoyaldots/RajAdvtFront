import { AchievementAllSearchModel, RajAdvtPledgeRegisterModel } from './../Model/Advertisement.model';
import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { AppSetting } from "../Model/appsetting";
import { IndexModel } from '../Model/general-model';
import { RajAdvtPortalLogModel } from '../Model/Advertisement.model';

@Injectable({
  providedIn: "root"
})

export class AdvertisementService {

  constructor(private readonly _baseService: BaseService) { }

  GetAllAdvertisement() {
    const result = this._baseService.get(AppSetting.AdvertisementGetAllUrl);
    return result;
  }

  GetAllGovermentAchivement(model: IndexModel) {
    const result = this._baseService.post(AppSetting.GovermentAchivementGetAllUrl, model);
    return result;
  }

  CreateRajAdvtPortalLog(model: RajAdvtPortalLogModel) {
    var result = this._baseService.post(AppSetting.CreateRajAdvtPortalLog, model);
    return result;
  }

  GetBase64UrlByUrl(url: string) {
    return this._baseService.get(AppSetting.GetBase64Url + url, null);
  }

  RegisterURL(model: RajAdvtPledgeRegisterModel) {
    return this._baseService.post(AppSetting.RajAdvtPledgeRegisterURL, model);
  }

  //#region Get all jankalyan advertisement
  GetAllJankalyanAdvertisement() {
    return this._baseService.get(`${AppSetting.GetAllJankalyanAdvertisement}?id=0&isBase64=false`);
  }

  GetAchievementListBySearchFilterData(model: AchievementAllSearchModel) {
    return this._baseService.post(AppSetting.GetAchievementListBySearchFilter, model);
  }

  GetSideBarData(deptCode: Number, pageSize: Number) {
    return this._baseService.get(AppSetting.GetSideBarDataUrl + `?deptCode=${deptCode}&pageSize=${pageSize} `);
  }

  GetRajAdvtAdvertisementPopupData() {
    return this._baseService.get(AppSetting.GetRajAdvtAdvertisementPopupDataUrl);
  }
  //#endregion

}
