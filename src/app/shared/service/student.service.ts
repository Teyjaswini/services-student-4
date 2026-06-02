import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { IRes, Istudent } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  stdsArr: Array<Istudent> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: false
    },
    {
      fname: 'May',
      lname: 'Doe',
      email: 'May@gmail.com',
      contact: 1234567890,
      stdId: '124',
      isActive: true
    }
  ]

  private editStdSub$ : Subject<Istudent> = new Subject()
  editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
  constructor() { }

  emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
  }

  fetchStudents(): Observable<Istudent[]> {
    return of(this.stdsArr)
  }

  createStudent(student: Istudent): Observable<IRes<Istudent>> {
    this.stdsArr.push(student)
    return of({
      msg: `The student with id ${student.stdId} added successfully !!!`,
      data: student
    })
  }

  updateStudent(updatedStd : Istudent){
    let GET_INDEX = this.stdsArr.findIndex(s  => s.stdId === updatedStd.stdId)
    this.stdsArr[GET_INDEX] = updatedStd
    return of({
      msg : `The student with id ${updatedStd.stdId} is updated successfully !!!`,
      data : updatedStd
    })
  }
  


  removeStudent(id: string): Observable<IRes<Istudent>> {

    let GET_INDEX = this.stdsArr.findIndex(std => std.stdId === id)

    let REMOVED_STD = this.stdsArr.splice(GET_INDEX, 1)

    return of({
      msg: `The Student with id ${REMOVED_STD[0].stdId} is removed successfully !!!`,
      data: REMOVED_STD[0]
    })
  }
}