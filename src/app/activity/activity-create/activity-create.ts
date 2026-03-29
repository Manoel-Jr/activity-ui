import { Component } from '@angular/core';
import { ActivityService } from '../service/activity-service';
import { Router } from '@angular/router';
import { Activity } from '../activity.model';

@Component({
  selector: 'app-activity-create',
  standalone: false,
  templateUrl: './activity-create.html',
  styleUrls: ['./activity-create.css']
})
export class ActivityCreate {

  activity: Activity = {
    name: '',
    description: '',
    executionDate: new Date()
  }

  constructor(
    private activityService: ActivityService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  createActivity(): void {

    const formattedDate = this.activity.executionDate
      ? new Date(this.activity.executionDate).toISOString().split('T')[0]
      : null;

    const activityToSend = {
      ...this.activity,
      executionDate: formattedDate
    };

    this.activityService.create(activityToSend as Activity).subscribe(() => {
      this.activityService.showMessege('Atividade criada com sucesso.')
      this.router.navigate(['activitys'])
    });

  }

  cancel(): void {
    this.router.navigate(['activitys'])
  }

  validation():void{

  }

}
