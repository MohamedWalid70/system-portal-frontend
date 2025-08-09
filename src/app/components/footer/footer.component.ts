import { Component } from '@angular/core';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  progress : number

  constructor(private _progressBarService: ProgressBarService){
    this.progress = 1;
  }

  ngOnInit(){
    this._progressBarService.getProgress().subscribe(p => 
      this.progress = p
    )  
  }

}
