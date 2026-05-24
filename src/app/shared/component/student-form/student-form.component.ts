import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { itodo } from '../../model/todo';
import { istd } from '../../model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
  @Input() getstudent!:istd
isineditmode :boolean=false
@ViewChild('fname') fname !:ElementRef
@ViewChild('lname') lname !:ElementRef
@ViewChild('email') email !:ElementRef
@ViewChild('Isactive') Isactive !:ElementRef
@Output()eventadd :EventEmitter<istd>=new EventEmitter <istd>()
@Output()eventupdate :EventEmitter<istd>=new EventEmitter <istd>()


  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getstudent'].currentValue){
      this.isineditmode=true
      this.fname.nativeElement.value=this.getstudent.fname,
      this.lname.nativeElement.value=this.getstudent.lname,
      this.email.nativeElement.value=this.getstudent.email,
      this.Isactive.nativeElement.value=this.getstudent.Isactive
    }
  }


  onupdatebtn(){
  if(this.fname.nativeElement.value.length >0){
      let new_updatestd:istd={
      fname:this.fname.nativeElement.value,
      lname:this.lname.nativeElement.value,
      email:this.email.nativeElement.value,
      Isactive:this.Isactive.nativeElement.value==='true' ? true :false,
      stdid: this.getstudent.stdid
    }
    this.eventupdate.emit(new_updatestd)
    this.isineditmode=false
  this.fname.nativeElement.value=''
    this.lname.nativeElement.value=''
    this.email.nativeElement.value=''
this.Isactive.nativeElement.value==='true' ? true :false
  }
  }

  onaddstudent(){
  if(this.fname.nativeElement.value.length >0 ){
      let new_student:istd={
      fname:this.fname.nativeElement.value,
      lname:this.lname.nativeElement.value,
      email:this.email.nativeElement.value,
      Isactive:this.Isactive.nativeElement.value==='true' ? true :false,
      stdid:Date.now().toString()
    }
    this.eventadd.emit(new_student)
    this.fname.nativeElement.value=''
this.lname.nativeElement.value=''
this.email.nativeElement.value=''
     this.Isactive.nativeElement.value=''
  }
    
  }

}
