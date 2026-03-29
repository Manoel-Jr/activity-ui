import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { ActivityService } from '../service/activity-service';
import { Activity } from '../activity.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../../modal/shared/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-activitys',
  standalone: false,
  templateUrl: './activitys.html',
  styleUrls: ['./activitys.css'],
})
export class Activitys {

  seach = '';
  activities: Activity[] = [];
  displayedColumns: string[] = ['id', 'name', 'description','executionDate', 'acoes'];
  dataSource = new MatTableDataSource<Activity>();

  constructor(
    private router: Router,
    private activityService: ActivityService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.readActivities();
  }

  readActivities(): void {
    this.activityService.read().subscribe(response => {
      this.activities = response;
      this.dataSource.data = this.activities;
      console.log(response);
      this.cdr.detectChanges();
    });
  }

  delete(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialog);

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.activityService.delete(id).subscribe(() => {
          this.activityService.showMessege('Atividade excluída com sucesso');
          this.activities = this.activities.filter(a => a.id !== id);
          this.dataSource.data = this.activities;
          this.cdr.detectChanges();
        });
      }
    });
  }

  navigateCreateActivity(): void {
    this.router.navigate(['create-activity']);
  }

  searchActivities(): void {
    const query = this.seach.trim();

    if (query.length >= 1) {
      this.activityService.searchByCode(query).subscribe({
        next: data => {
          if (data) {
            this.activities = [data];
            this.dataSource.data = this.activities;
          } else {
            this.activities = [];
            this.dataSource.data = [];
            this.activityService.showMessege('Código não encontrado.');
          }
          this.cdr.detectChanges();
        },
        error: err => {
          this.activities = [];
          this.dataSource.data = [];

          this.cdr.detectChanges();
        }
      });
    } else {
      this.activities = [];
      this.dataSource.data = [];
      this.activityService.showMessege('Digite algum código para pesquisar.');
      this.cdr.detectChanges();
    }
  }
}
