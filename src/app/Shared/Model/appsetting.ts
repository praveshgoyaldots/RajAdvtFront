import { environment } from 'src/environments/environment';

export class AppSetting {

  static BaseApiUrl: string = environment.ApiBaseUrl;
  static GetDDlUrl: string = AppSetting.BaseApiUrl + 'api/CommonDropDown/AllDropDown?keys=';

  //#region  <Advertisement>
  static AdvertisementGetAllUrl: string = AppSetting.BaseApiUrl + 'WebServices/AdvertisementService/ServiceForGetAllAdvertisement_Front';
  //static AdvertisementGetAllUrl: string = AppSetting.BaseApiUrl + 'WebServices/AdvertisementService/ServiceForGetAllAdvertisement';
  static GovermentAchivementGetAllUrl: string = AppSetting.BaseApiUrl + 'WebServices/AdvertisementService/GetAllGovermentAchivement_Front';
  //static GovermentAchivementGetAllUrl: string = AppSetting.BaseApiUrl + 'WebServices/AdvertisementService/GetAllGovermentAchivement';
  static CreateRajAdvtPortalLog = environment.RWApiBaseUrl + 'WebServices/AdvertisementService/CreateRajAdvtPortalLog';
  static RajAdvtPledgeRegisterURL = AppSetting.BaseApiUrl + 'WebServices/AdvertisementService/RajAdvtPledgeRegister';
  //#endregion  GetAllGovermentAchivement

  //#region <Common>
  static GetBase64Url = environment.ApiBaseUrl + 'api/OrderPortal/GetBase64UrlByURL?url=';
  static GetDistrictByStateUrl = AppSetting.BaseApiUrl + 'api/CommonDropDown/GetDistrictByState?Code=';
  static GetSingleDDlUrl = AppSetting.BaseApiUrl + 'api/CommonDropDown/GetDropDown?key=';
  static DDLKey = 'ddlState';
  static GetAllJankalyanAdvertisement = AppSetting.BaseApiUrl + "CMDashboard/JankalyanAdvertisement/GetAllJankalyanAdvertisement";
  //#endregion

  //#region Social Media
  static GetAchievementListBySearchFilter = AppSetting.BaseApiUrl + "/api/JankalyanHome/GetAchievementListBySearchFilter";
  //#endregion

  static GetSideBarDataUrl = AppSetting.BaseApiUrl + "api/JankalyanHome/GetRajAdvtSideBarData";

  static GetRajAdvtAdvertisementPopupDataUrl = AppSetting.BaseApiUrl + "/WebServices/AdvertisementService/GetRajAdvtAdvertisementPopupData";


}
