import { Component, OnInit } from '@angular/core';

import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { Istudent } from '../../models/student';
import { StudentsService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackBar.service';


@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
  studentsArr: Array<Istudent> = []
  constructor(
    private _studentService: StudentsService,
    private _snackBar: SnackbarService,
    private _matDialog : MatDialog

  ) { }

  ngOnInit(): void {
    this.getStudents()
  }

  getStudents() {
    this._studentService.fetchStudents()
      .subscribe({
        next: data => {
          this.studentsArr = data
        },
        error: err => {
          this._snackBar.openSnackBar(err)
        }
      })
  }

  onRemove(id: string) {

    let matConfig = new MatDialogConfig()

    matConfig.width = '350px'

    matConfig.disableClose = true

    matConfig.data = `Are you sure, you want to remove student with ID ${id}`

    let matRef = this._matDialog.open(GetConfirmComponent, matConfig)

    matRef.afterClosed()
      .subscribe(res => {

        if (res) {

          this._studentService.removeStudent(id)
            .subscribe({
              next: res => {
                this._snackBar.openSnackBar(res.msg)
              },
              error: err => {
                this._snackBar.openSnackBar(err.msg)
              }
            })
        }
      })
  }

  onEdit(std : Istudent){
    this._studentService.emitEditStd(std)
  }



}