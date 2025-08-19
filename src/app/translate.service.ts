import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class TranslateService {

  data: any = {};
  currlang: string;
  constructor(private http: HttpClient) {
    this.currlang = 'hi';
  }

  use(lang: string): Promise<{}> {
    this.currlang = lang;
    return new Promise<{}>((resolve, reject) => {
      const langPath = `assets/i18n/${lang || 'hi'}.json`;

      this.http.get<{}>(langPath).subscribe(
        translation => {
          this.data = Object.assign({}, translation || {});
          resolve(this.data);
          return this.data;
        },
        error => {
          this.data = {};
          resolve(this.data);
        }
      );
    });
  }

}
