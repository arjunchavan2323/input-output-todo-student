import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit ,OnChanges {
  @Input()getformtodoss!:itodo
  editobj!:itodo
isineditmode : boolean=false
@Output()eventadd :EventEmitter<itodo>=new EventEmitter<itodo> ()
@Output()eventupdate :EventEmitter<itodo>=new EventEmitter<itodo> ()

@ViewChild('TodoItem') TodoItem!:ElementRef
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getformtodoss'].currentValue){
      this.isineditmode=true
      
      this.TodoItem.nativeElement.value=this.getformtodoss.TodoItem
    }
  }

  onaddtodo(){
  if(this.TodoItem.nativeElement.value.length > 0){
      let new_todo:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      TodoId:Date.now().toString()
    }
    this.eventadd.emit(new_todo)
   this.TodoItem.nativeElement.value=''
  }
  }



  onupdate(){
  if(this.TodoItem.nativeElement.value.length >0){
      let new_todos:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      TodoId:this.getformtodoss.TodoId
    }
    this.eventupdate.emit(new_todos)
    this.isineditmode=false
    this.TodoItem.nativeElement.value=''
  }
  }
}
