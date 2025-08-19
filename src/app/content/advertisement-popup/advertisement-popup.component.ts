import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { AchievementSubCategoryEnum, DefaultPopupPath, SchemeTypeEnum } from 'src/app/Shared/Enum/CommonEnum';
import { GetAdvertisementPoppupDataModel, RajAdvtPortalLogModel, SocialMediaAndEbookletAdvertisementPoppupModel } from 'src/app/Shared/Model/Advertisement.model';
import { AdvertisementService } from 'src/app/Shared/Service/advertisement.service';
import { CommonService } from 'src/app/Shared/Service/common.service';
import { environment } from 'src/environments/environment';
declare var $: any;

@Component({
  selector: 'app-advertisement-popup',
  templateUrl: './advertisement-popup.component.html',
  styleUrls: ['./advertisement-popup.component.css']
})

export class AdvertisementPopupComponent implements OnInit {

  model: GetAdvertisementPoppupDataModel;
  schemeTypeEnum = SchemeTypeEnum;
  facebookModel: SocialMediaAndEbookletAdvertisementPoppupModel[] = [];
  twitterModel: SocialMediaAndEbookletAdvertisementPoppupModel[] = [];
  achievementSubEnum = AchievementSubCategoryEnum;
  defaultPopupPath = DefaultPopupPath;

  logModel = new RajAdvtPortalLogModel();
  isGovtPortal: boolean = true;

  constructor(
    public _advertisementService: AdvertisementService,
    public _commonService: CommonService,
    public readonly _sanitizer: DomSanitizer) {
    this.isGovtPortal = this._commonService.IsGovernmentPortal();
  }

  ngOnInit() {
    if (this.isGovtPortal) {
      this.AdvertisementPoppup();
      this.saveLogDetail();
    }
  }

  AdvertisementPoppup() {
    this._advertisementService.GetRajAdvtAdvertisementPopupData().subscribe((result: any) => {
      if (result.IsSuccess) {
        this.model = result.Data;
        let randomNumber = this._commonService.getGenerateRandom();
        if (this.model && this.model.DisplayNewspaperAdvertisementPoppupList)
          this.model.DisplayNewspaperAdvertisementPoppupList.forEach(element => {
            element.DocumentUrl = element.DocumentUrl + "?" + String(randomNumber);
          });

        if (this.model.SocialMediaAndEbookletAdvertisementPoppupList != null) {
          this.facebookModel = this.model.SocialMediaAndEbookletAdvertisementPoppupList.filter(x => x.AchievementSubCategoryCode == Number(this.achievementSubEnum.FacebookCode)).splice(0, 1);
          this.twitterModel = this.model.SocialMediaAndEbookletAdvertisementPoppupList.filter(x => x.AchievementSubCategoryCode == Number(this.achievementSubEnum.TwitterCode)).splice(0, 1);
        }
      }
    })
  }

  getSafeImageUrl(url) {
    const path = `${environment.RWApiBaseUrl}${url}`;
    return this._sanitizer.bypassSecurityTrustUrl(path);
  }

  openSite(siteUrl: string) {
    window.open(environment.JankalyanAdvtUrl + siteUrl);
  }

  onDownload(url) {
    window.open(url);
  }

  saveLogDetail() {
    let originUrl = window.location !== window.parent.location ? document.referrer : document.location.href;

    if (originUrl && !originUrl.includes('{}') && !originUrl.toLowerCase().includes('localhost')) {
      if (originUrl.toLowerCase().includes('http://www.')) {
        originUrl = originUrl.replace('http://www.', 'http://');
      }

      if (originUrl.toLowerCase().includes('https://www.')) {
        originUrl = originUrl.replace('https://www.', 'https://');
      }

      if (originUrl.toLowerCase().includes('gov.in')) {
        originUrl = originUrl.substring(0, originUrl.indexOf('gov.in') + 'gov.in'.length);
      }

      this.logModel.WebSitUrl = originUrl;

      this._advertisementService.CreateRajAdvtPortalLog(this.logModel).subscribe(data => {
        if (data.IsSuccess) {
          // this._alertService.sus(data.Message);
        } else {
          //  this._alertService.error(data.Message);
        }
      }, error => { });
    }
  }

}
