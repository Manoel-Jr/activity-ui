import { Component } from '@angular/core';
import { ActivityService } from '../service/activity-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Activity } from '../activity.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-activity-update',
  standalone: false,
  templateUrl: './activity-update.html',
  styleUrls: ['./activity-update.css']
})
export class ActivityUpdate {

  activity: Activity = {
    id: 0,
    name: '',
    description: '',
    executionDate: new Date()
  };

  constructor(
    private activityService: ActivityService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.activityService.readById(id).subscribe(activity => {
      this.activity = activity;
      console.log("RETORNO:", activity);
    });

  }

  updateActivity(): void {

    const activityToSend: Activity = {
    ...this.activity,
    executionDate: this.activity.executionDate
      ? new Date(this.activity.executionDate).toISOString().split('T')[0]
      : ''
  };

  this.activityService.update(activityToSend).subscribe(() => {
    this.activityService.showMessege('Alteração feita com sucesso.')
    this.router.navigate(['activitys'])
  });
  }

  cancel(): void {
    this.router.navigate(['activitys'])
  }

}
