import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProgressBarService {

  private _progress = new BehaviorSubject<number>(1);

  private _accountCreationStatus = new BehaviorSubject<number>(1);

  constructor() { }

  advanceProgress(progress: number) : void {
    this._progress.next(progress);
  }

  getProgress() : Observable<number> {
    return this._progress.asObservable();
  }

  setACStatus(ACStatus: number) : void{
    this._accountCreationStatus.next(ACStatus);
  }

  getACStatus() : Observable<number> {
    return this._accountCreationStatus.asObservable();
  }
  
}
