import { Injectable } from "@nestjs/common";
import {
  firstValueFrom,
  toArray,
  from,
  map,
  mergeAll,
  take,
  Observable,
  pipe,
} from "rxjs";
import axios from "axios";

@Injectable()
export class RxjsService {
  private readonly githubURL = "https://api.github.com/search/repositories?q=";
  private readonly gitlabURL = "https://gitlab.com/api/v4/projects?search=";

  private getGithub(text: string, count: number): Observable<any> {
    return from(axios.get(`${this.githubURL}${text}`))
      .pipe(
        map((res: any) => res.data.items),
        mergeAll(),
      )
      .pipe(take(count));
  }
  private getGitlab (text: string, count: number): Observable<any> {
    return from(axios.get(`${this.gitlabURL}${encodeURIComponent(text)}`))
      .pipe(
        map((res: any) =>res.data),
        mergeAll(),
      ).pipe(take(count));
  }
  async searchRepositories(text: string, hub: string): Promise<any[]> {
    let repositories$: Observable<any>;

    if (hub === "gitlab") {
      repositories$ = this.getGitlab(text, 10);
    } else {
      repositories$ = this.getGithub(text, 10);
    }

    const data$ = repositories$.pipe(toArray());

    return await firstValueFrom(data$);
  }
}