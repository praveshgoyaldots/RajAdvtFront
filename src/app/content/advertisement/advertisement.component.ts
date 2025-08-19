import { Component, OnInit } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { AppComponent } from "src/app/app.component";
import { SchemeTypeEnum, AchievementCategoryEnum, AchievementSubCategoryEnum, DefaultPopupPath } from "src/app/Shared/Enum/CommonEnum";
import { AdvertisementViewModel, GovermentAchievementViewModel, AdvertisementAchievementModel, ADVTJankalyanAdvertisementModel, RajAdvtPortalLogModel, AchievementViewModel, AchievementAllSearchModel } from "src/app/Shared/Model/Advertisement.model";
import { IndexModel } from "src/app/Shared/Model/general-model";
import { AdvertisementService } from "src/app/Shared/Service/advertisement.service";
import { CommonService } from "src/app/Shared/Service/common.service";
import { environment } from "src/environments/environment";

declare var $: any;

@Component({
  selector: 'app-advertisement',
  templateUrl: './advertisement.component.html',
  styleUrls: ['./advertisement.component.css']
})

export class AdvertisementComponent implements OnInit {

  model: AdvertisementViewModel[] = [];
  modelAcheivment: GovermentAchievementViewModel[] = [];
  indexModel: IndexModel = new IndexModel();

  mainmodel: AdvertisementAchievementModel = new AdvertisementAchievementModel();
  jankalyanModel: ADVTJankalyanAdvertisementModel[] = [];
  schemeTypeEnum = SchemeTypeEnum;
  logModel = new RajAdvtPortalLogModel();
  defaultPopupPath = DefaultPopupPath;
  originUrl: string;
  tempslider: boolean = false;

  //isPledge = true;
  //totalPage: number;
  //totalRecords: number;

  //#region <RajAdvt Register Variables>
  //registerModel = new RajAdvtPledgeRegisterModel();
  //isSave = false;
  //#endregion

  //#region  << Chiranjeevi Social Media of HCM >>
  socialMediaOfHCMModel: AchievementViewModel[] = [];
  socialMediaOfHCMIndexModel = new AchievementAllSearchModel();
  facebookModel: AchievementViewModel[] = [];
  twitterModel: AchievementViewModel[] = [];
  achievementEnum = AchievementCategoryEnum;
  achievementSubEnum = AchievementSubCategoryEnum;
  //#endregion

  constructor(
    private readonly _advertisementService: AdvertisementService,
    public readonly _appComponent: AppComponent,
    public readonly _sanitizer: DomSanitizer,
    private readonly _commonService: CommonService,
  ) {
    this.indexModel.PageSize = 5;
  }

  ngOnInit() {
    // this.isPledge = JSON.parse(localStorage.getItem('IsPledged')) === false ? JSON.parse(localStorage.getItem('IsPledged')) : true;

    this.GetList();
    //this.GetAllGovertmentAchivementList();
    //this.GetAllJankalyanAdvertisement();
    //this.hCMSocialMediaListData();

    this.SaveClick();
  }

  GetList() {
    this._advertisementService.GetAllAdvertisement().subscribe(data => {
      if (data.IsSuccess) {
        this.mainmodel = data.Data as AdvertisementAchievementModel;
        this.model = this.mainmodel.AdvertismentDataList as AdvertisementViewModel[];

        if (this.mainmodel && this.mainmodel.IsAdvertisementorGovermentAchivement == this.schemeTypeEnum.GovermentAchievement) {
          this.GetAllGovertmentAchivementList();
        }

        if (this.mainmodel && (this.mainmodel.IsAdvertisementorGovermentAchivement == this.schemeTypeEnum.Jankalyan) || (this.mainmodel.IsAdvertisementorGovermentAchivement == this.schemeTypeEnum.IsSocialMedia)) {
          this.GetAllJankalyanAdvertisement();
        }

        if (this.mainmodel && this.mainmodel.IsAdvertisementorGovermentAchivement == this.schemeTypeEnum.IsSocialMedia) {
          this.hCMSocialMediaListData();
        }

      }
    }, error => {
      // this._alertService.error(error.message);
    });
  }

  //#region  << Chiranjeevi Social Media of HCM  Work>>
  hCMSocialMediaListData() {
    this.socialMediaOfHCMIndexModel.IndexModel.OrderBy = "CreatedDate";
    this.socialMediaOfHCMIndexModel.IndexModel.OrderByAsc = 0;
    this.socialMediaOfHCMIndexModel.CategoryCode = Number(this.achievementEnum.ChiranjeeviSocialMediaofHCMCode);
    this.socialMediaOfHCMIndexModel.IsActive = true;
    this.socialMediaOfHCMIndexModel.IndexModel.PageSize = 101;

    this._advertisementService.GetAchievementListBySearchFilterData(this.socialMediaOfHCMIndexModel).subscribe(response => {
      if (response.IsSuccess) {
        this.socialMediaOfHCMModel = response.Data.Data;
        if (this.socialMediaOfHCMModel) {
          this.facebookModel = this.socialMediaOfHCMModel.filter(x => x.AchievementSubCategoryCode == Number(this.achievementSubEnum.FacebookCode)).splice(0, 1);
          this.twitterModel = this.socialMediaOfHCMModel.filter(x => x.AchievementSubCategoryCode == Number(this.achievementSubEnum.TwitterCode)).splice(0, 1);
        }
      }
    }, error => {
      this.socialMediaOfHCMModel = [];
    });
  }
  //#endregion

  onDownload(url) {
    const path = `${environment.ApiBaseUrl}${url}`;
    window.open(path);
  }

  //#region Get all jankalyan advertisement
  GetAllJankalyanAdvertisement() {
    this._advertisementService.GetAllJankalyanAdvertisement().subscribe(data => {
      if (data.IsSuccess) {
        this.jankalyanModel = data.Data as ADVTJankalyanAdvertisementModel[];
      }
    }, error => {
      // this._alertService.error(error.message);
    });
  }
  //#endregion

  GetAllGovertmentAchivementList() {
    this._advertisementService.GetAllGovermentAchivement(this.indexModel).subscribe(data => {
      if (data.IsSuccess) {
        this.modelAcheivment = data.Data.Data as GovermentAchievementViewModel[];
        if (this.modelAcheivment) {
          for (const item in this.modelAcheivment) {
            const desc = this.modelAcheivment[item].DetailText;
            this.modelAcheivment[item].DetailText = this._sanitizer.bypassSecurityTrustHtml(desc);
          }
        }

        //this.totalRecords = data.Data.TotalRecords;
      }
    }, error => {
      // this._alertService.error(error.message);
    });
  }

  // GetData(page) {
  //   this.indexModel.Page = page;
  //   this.GetAllGovertmentAchivementList();
  // }

  // onPaginateChange(event) {
  //   if (this.indexModel.PageSize < event) {
  //     this.indexModel.Page = 1;
  //   }
  //   this.indexModel.PageSize = event;
  //   this.GetAllGovertmentAchivementList();
  // }

  // counter() {
  //   this.totalPage = this.totalRecords > 0 ? Math.ceil(this.totalRecords / this.indexModel.PageSize) : 0;
  //   return new Array(this.totalPage);
  // }

  getSafeImageUrl(url) {
    const path = `${environment.ApiBaseUrl}${url}`;
    return this._sanitizer.bypassSecurityTrustUrl(path);
  }

  //#region  Save record of end user from advertisement popup on click on "I Pledge" button
  SaveClick() {
    this.originUrl = window.location !== window.parent.location ? document.referrer : document.location.href;

    if (this.originUrl && !this.originUrl.includes('{}') && !this.originUrl.toLowerCase().includes('localhost')) {
      if (this.originUrl.toLowerCase().includes('http://www.')) {
        this.originUrl = this.originUrl.replace('http://www.', 'http://');
      }

      if (this.originUrl.toLowerCase().includes('https://www.')) {
        this.originUrl = this.originUrl.replace('https://www.', 'https://');
      }

      if (this.originUrl.toLowerCase().includes('gov.in')) {
        this.originUrl = this.originUrl.substring(0, this.originUrl.indexOf('gov.in') + 'gov.in'.length);
      }

      this.logModel.WebSitUrl = this.originUrl;

      this._advertisementService.CreateRajAdvtPortalLog(this.logModel).subscribe(data => {
        if (data.IsSuccess) {
          // this._alertService.sus(data.Message);
        } else {
          //  this._alertService.error(data.Message);
        }
      }, error => { });
    }
  }

  //#endregion


  //#region <Message Dialog>

  open(content) {
    $('#BenificiaryCategory').modal('show');
  }

  //#endregion

  //#region <RajAdvt Register>

  // onSubmit(form) {
  //   const id = this.registerModel.Id;

  //   this._advertisementService.RegisterURL(this.registerModel).subscribe(data => {
  //     if (data.IsSuccess) {
  //       //this.isSave = true;
  //       if (id > 0) {
  //         //window.open(data.Data);
  //         const linkSource = data.Data;
  //         const downloadLink = document.createElement("a");
  //         const fileName = "PledgeCertificate";
  //         downloadLink.href = linkSource;
  //         downloadLink.download = fileName;
  //         downloadLink.target = "blank";
  //         downloadLink.click();

  //         document.getElementById('clodereg').click();
  //       }
  //       this.registerModel.Id = Number(data.Data);
  //     } else {
  //       window.alert(data.Message);
  //     }
  //   }, error => { });
  // }

  // reSendOTP() {
  //   this.registerModel.Id = 0;
  //   this.onSubmit(true);
  // }

  slider() {
    this.tempslider = true;
  }

  openSite(siteUrl: string) {
    window.open(environment.JankalyanAdvtUrl + siteUrl);
  }

  //#endregion

}
