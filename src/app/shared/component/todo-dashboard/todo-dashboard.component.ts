import { Component, OnInit } from '@angular/core';
import { itodo } from '../../model/todo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  editobje!:itodo
TodoArr:Array<itodo>=[
  {
    TodoItem:'Angular',
    TodoId:'1222'
  },
  {
    TodoItem:'Java',
    TodoId:'12282'
  },
  {
    TodoItem:'Springboot',
    TodoId:'12242'
  },
]
  constructor(private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  }


  onremoved(id:string){
    let getindex=this.TodoArr.findIndex(t => (t.TodoId===id))
   let removei= this.TodoArr.splice(getindex, 1)
   this._snackbar.opensnackbar(`todo are removed successfully ${removei[0].TodoId}`)
  }


  onaddevent(todosadd:itodo){
    this.TodoArr.push(todosadd)
   this._snackbar.opensnackbar(`todo are added successfully ${todosadd.TodoItem}`)

  }


  onedits(edittodos:itodo){
   this.editobje=edittodos
  }

  onupdate(update:itodo){
    let getindex=this.TodoArr.findIndex(t => (t.TodoId===update.TodoId))
    this.TodoArr[getindex]=update
   this._snackbar.opensnackbar(`todo are update successfully ${update.TodoId}`)

  }

}
