import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { itodo } from '../../model/todo';
import { Dialog } from '@angular/cdk/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { istd } from '../../model/student';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()getTodo!:Array<itodo>
@Output()eventremove:EventEmitter<string>=new EventEmitter<string>()
@Output()eventedit:EventEmitter<itodo>=new EventEmitter<itodo>()

  constructor(private _dailog :MatDialog) { }

  ngOnInit(): void {
  }


  onremove(id:string){

let config=new MatDialogConfig()
config.disableClose=true,
config.width='490px',
config.data=`are sure data form data base`
let matred=this._dailog.open(GetconfirmComponent, config)
matred.afterClosed()
.subscribe(res => {
  if(res){
this.eventremove.emit(id)
  }
})

  }

  oneditbtn(todo:itodo){
this.eventedit.emit(todo)
  }


  trackbytido(index :number, todo:itodo){
    return todo.TodoId
  }


}
