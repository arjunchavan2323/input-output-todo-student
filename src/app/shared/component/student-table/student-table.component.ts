import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { istd } from '../../model/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-table',

  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input()student!:Array<istd>
@Output()eventremove:EventEmitter<string>=new EventEmitter<string>()
@Output()eventEdit:EventEmitter<istd>=new EventEmitter<istd>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }


  onremve(id:string){
 

   let config=new MatDialogConfig()
   config.disableClose=true,
   config.width='490px',
   config.data=`are sure data form data base`
   let matred=this._matdailog.open(GetconfirmComponent, config)
   matred.afterClosed()
   .subscribe(res => {
     if(res){
    this.eventremove.emit(id)
     }
   })
  }

  oneditstd(std:istd){
this.eventEdit.emit(std)
  }

  trackbystudent(index :number, student :istd){
    return student.stdid
  }

}
