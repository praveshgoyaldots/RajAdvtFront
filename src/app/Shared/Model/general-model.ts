
export class IndexModel {
  Page: number;
  PageSize: number;
  Search: string;
  OrderBy: string;
  OrderByAsc: number;
  IsPostBack: boolean;
  AdvanceSearchModel?: any;
  constructor() {
    this.PageSize = 10;
    this.IsPostBack = false;
    this.OrderByAsc = 0;
    this.Page = 1;
  }
}


export class DocumentUrlModel {
  Url: string;
  Extension: string;
  DisplayName: string;
  IsNew: boolean;
}

export class DdlItemModel {
  Value: any;
  Text: string;
}

export class DDLModel {
  ddlEntry: DdlItemModel[];
  ddlDepartment: DdlItemModel[];
  ddlService: DdlItemModel[];
  ddlBeneficiarytype: DdlItemModel[];
  ddlExecutiveDepartment: DdlItemModel[];
  ddlConcernedDepartment: DdlItemModel[];
  ddlNodel: DdlItemModel[];
  ddlTypeScheme: DdlItemModel[];
  ddlOrderSector: DdlItemModel[];
  ddlBeneficiaryCategory: DdlItemModel[];
  ddlCategoryScheme: DdlItemModel[];
  ddlOrderType: DdlItemModel[];
  orderIssueBy: DdlItemModel[];
  OrderModuleName: DdlItemModel[];
  ddlModeOfDelivery: DdlItemModel[];
  ddlSchemeType: DdlItemModel[];
  ddlCategory: DdlItemModel[];
  ddPaymentThrough: DdlItemModel[];
  ddlModeofPayment: DdlItemModel[];
  ddlPaymentDisbursementMode: DdlItemModel[];
  ddlSchemeArea: DdlItemModel[];
  ddlSchemeOutput: DdlItemModel[];
  ddlSchemeMaster: DdlItemModel[];
  ddlDistrict: DdlItemModel[];
  ddlLookUpType: DdlItemModel[];
  ddlAdvCategory: DdlItemModel[];
  ddlAdvSubCategory: DdlItemModel[];
  ddlAdvertisementNotification: DdlItemModel[];

  ddlUserType: DdlItemModel[];
  ddlTitle: DdlItemModel[];
  ddlDesignation: DdlItemModel[];
  ddlUserGroup: DdlItemModel[];
  ddlAdminDepartment: DdlItemModel[];
  ddlDivision: DdlItemModel[];
  ddlParliamentConstituency: DdlItemModel[];
  ddlAssemblyConstituency: DdlItemModel[];
  ddlBlock: DdlItemModel[];
  ddlTehsil: DdlItemModel[];
  ddlGender: DdlItemModel[];
  ddlCommonMaster: DdlItemModel[];

  ddlOrderModuleName: DdlItemModel[];
  ddlWidgetMaster: DdlItemModel[];
  ddlOrderIssueBy: DdlItemModel[];
}

export class loginModel{
  UserName: string;
  PassWord: string;
}
