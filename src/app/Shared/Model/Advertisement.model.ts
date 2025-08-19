import { SafeResourceUrl } from "@angular/platform-browser";
import { IndexModel } from "./general-model";

export class AdvertisementViewModel {
  DocumentUrl: string;
  PdfUrl: string;
}

export class GovermentAchievementViewModel {
  Id: number;
  ImageUrl: string;
  departmentCode: string;
  UploadAttachment: string;
  description1: string;
  description2: string;
  description3: string;
  description4: string;
  DepartmentTitle: string;
  DepartmentTitleHindi: string;
  DetailText: any;
}

export class AdvertisementAchievementModel {
  AdvertismentDataList: AdvertisementViewModel[] = [];
  GovAchievementDataList: GovermentAchievementViewModel[] = [];
  IsAdvertisementorGovermentAchivement: number;
}

export class RajAdvtPortalLogModel {
  WebSitUrl: string;
}


//#region <RajAdvt Register>

export class RajAdvtPledgeRegisterModel {
  Id: number;
  Title: string;
  Name: string;
  Gender: number;
  DOB: Date;
  PinCode: string;
  State: number;
  District: number;
  Email: string;
  Mobile: string;
  OTP: number;
}

//#endregion

//#region <Common Model>

export class DDLModel {
  ddlState: DdlItemModel[];
  constructor() {
    this.ddlState = [];
  }
}


export class DdlItemModel {
  Value: any;
  Text: string;
}

export class ADVTJankalyanAdvertisementModel {
  Id: number;
  ImageIcon: string;
  ButtonName: string;
  ImageUrl: string;
  IsArrow: boolean | null;
  DisplayOrder: number | null;
  AdvertisementPopupCode: number | string;
}
//#endregion

//#region Social Medio Section Facebook and twitter
export class AchievementAllSearchModel {
  AdmDepartmentCode: number | string = 0;
  DepartmentCode: number | string = 0;
  CategoryCode: number | string = 0;
  SubCategoryCode: number | string = 0;
  ToDate: string = "";
  FromDate: string = "";
  SearchKeyword: string = "";
  IsURLRequired: boolean = false;
  IsImageRequired: boolean = false;
  IsPDFRequired: boolean = false;
  IsActive: boolean | null = true;
  IsVisibleInHome: boolean | null = null;
  IsVisibleInFront: boolean | null = null;
  IndexModel = new IndexModel();
  IsPostBack: any;
  Page: any;
  PageSize: number;
  OrderBy: string;
  OrderByAsc: number;
}

export class AchievementViewModel {
  Id: number;
  Achievement: string;
  AchievementHindi: string;
  AchievementCategoryCode: number;
  DepartmentCode: number;
  Description: string;
  DescriptionHindi: string;
  Priority: number;
  PdfFIleName: string;
  Url: string;
  AchievementDate: Date;
  AchievementDateHindi: string;
  CreatedBy: number;
  ModifiedBy: number;
  CreatedDate: Date;
  ModifiedDate: Date;
  IsActive: boolean;
  IsDeleted: boolean;
  IsVisible: boolean;
  AchievementSubCategoryCode: number;
  ImagePath: string;
  ThumbnailPath: string;
  AchievementCategory: string;
  AchievementCategoryHindi: string;
  AchievementCategoryIsVisible: boolean;
  AchievementCategoryImagePath: string;
  AchievementSubCategory: string;
  AchievementSubCategoryHindi: string;
  AchievementSubCategoryImagePath: string;
  Department: string;
  DepartmentHindi: string;
  ImageFiles: string[];
  SafeUrl: SafeResourceUrl;


}
//#endregion


//#region RajAdvt Side-Bar 
export class SideBarModel {
  Achievement: string;
  AchievementHindi: string;
  Url: string;
  AchievementSubCategoryCode: number | null;
  AchievementDate: Date | null;
  AchievementDateHindi: string;
  PdfFIleName: string;
  ImagePath: string;
  ThumbnailImagePath: string;
  TotalRows: Number;
}
//#endregion


//#region Advertisment Poppup Model

export class SectorWiseAdvertisementPoppupModel {
  ImageUrl: string;
  DetailText: string;
  UploadAttachment: string;
}
export class DisplayNewspaperAdvertisementPoppupModel {
  PdfUrl: string;
  DocumentUrl: string;
}

export class EbookletAndDisplayNewspaperAdvertisementPoppupModel {
  ButtonName: string;
  ImageIcon: string;
  IsArrow: boolean;
  DisplayOrder: number;
  AdvertisementPopupCode: number;
  ImageUrl: string;
}
export class SocialMediaAndEbookletAdvertisementPoppupModel {
  Achievement: string;
  AchievementHindi: string;
  Url: string;
  AchievementSubCategoryCode: number;
  AchievementDate: Date;
  PdfFIleName: string;
  ImagePath: string;
}

export class GetAdvertisementPoppupDataModel {
  DisplayNewspaperAdvertisementPoppupList: DisplayNewspaperAdvertisementPoppupModel[] = [];
  SectorWiseAdvertisementPoppupList: SectorWiseAdvertisementPoppupModel[] = [];
  EbookletAndDisplayNewspaperAdvertisementPoppupList: EbookletAndDisplayNewspaperAdvertisementPoppupModel[] = [];
  SocialMediaAndEbookletAdvertisementPoppupList: SocialMediaAndEbookletAdvertisementPoppupModel[] = [];
  IsAdvertisementorGovermentAchivement: number;
  AdvtPopupHeaderUrl: string;
}
//#endregion