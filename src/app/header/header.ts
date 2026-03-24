import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../todo';

@Component({
  selector: 'app-header',
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public todoService:TodoService){}
  todo=""
  todos:any=[]
  searchValue=""

  handleAddTask(){
    this.todoService.todos$.subscribe((data)=>this.todos=data)
    this.todos=[...this.todos,{id:this.todos.length+1,title:this.todo,completed:false}]
    this.todoService.UpdateTodos(this.todos)
  }

  handleSearch(ipvalue:any){
    if(ipvalue.length>0){
      this.todoService.searchTodo(ipvalue)
    }
    
  }
}
