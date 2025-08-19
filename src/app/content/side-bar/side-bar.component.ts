import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AchievementSubCategoryEnum } from 'src/app/Shared/Enum/CommonEnum';
import { SideBarModel } from 'src/app/Shared/Model/Advertisement.model';
import { AdvertisementService } from 'src/app/Shared/Service/advertisement.service';
import { TranslateService } from 'src/app/translate.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css']
})


export class SideBarComponent implements OnInit {
  deptCode: Number = 0;
  sideBarList: SideBarModel[] = [];
  pageSize: Number = 0;
  totalRecords: Number = 0;
  public readonly subCatEnum = AchievementSubCategoryEnum;

  constructor(private _advtService: AdvertisementService,
    public readonly translate: TranslateService,
    public readonly route: ActivatedRoute) {
    this.deptCode = this.route.snapshot.params.deptCode || 0;
    this.pageSize = this.route.snapshot.params.pageSize || 0;

  }

  ngOnInit() {

    this.getSideBarData();
  }

  onDownload(url: string, isImage: boolean = false) {
    if (url) {
      var newWin = open("", "_blank");
      if (isImage) {
        newWin.document.write('<img src="' + url + '" style="max-height:100%;max-width:100%;" />');
      }
      else {
        newWin.document.write('<iframe title="PDF" src="' + url + '" height="99%" width="100%"></iframe>');
      }
    }
  }

  getSideBarData() {
    this._advtService.GetSideBarData(this.deptCode, this.pageSize).subscribe((response: any) => {
      if (response.IsSuccess) {
        this.sideBarList = response.Data;
        if (this.sideBarList && this.sideBarList.length > 0)
          this.totalRecords = this.sideBarList[0].TotalRows;
      }
    }, (error: any) => {
      console.error(error);
    });
  }

}
