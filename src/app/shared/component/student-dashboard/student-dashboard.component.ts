import { Component, OnInit } from '@angular/core';
import { itodo } from '../../model/todo';
import { istd } from '../../model/student';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
 editstudent !:istd
  StudentArr:Array<istd>=[
    {
      fname:'jhon',
      lname:'doe',
      email:'jhondoe@gmail.com',
      stdid:'11233',
      Isactive:true
    },

     {
      fname:'Angular',
      lname:'java',
      email:'Angularjava@gmail.com',
      stdid:'112533',
      Isactive:false
    }
  ]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }


  onupdate(update:istd){
    let getindex=this.StudentArr.findIndex(s => s.stdid ===update.stdid)
    this.StudentArr[getindex]=update
    this._snackbar.opensnackbar(`Todo are update successfully ${update.fname}`)
  }


  ondelete(id:string){
    let getindex=this.StudentArr.findIndex(s => (s.stdid===id))
    let rem=this.StudentArr.splice(getindex, 1)
    this._snackbar.opensnackbar(`Todo are removed successfully ${rem[0].stdid}`)

  }

  onaddstudent(addstd:istd){
    this.StudentArr.push(addstd)
    this._snackbar.opensnackbar(`Todo are added successfully ${addstd.fname}`)

  }


  oneditbtn(std:istd){
this.editstudent=std

  }
}
