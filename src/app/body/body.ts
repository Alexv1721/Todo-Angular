
import { Component, OnInit,ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { TodoService } from '../todo';
import { todo } from '../todo.model';


@Component({
  selector: 'app-body',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body implements OnInit {
  todos: any[] = [];
  
  constructor(public todoService: TodoService,private cdr: ChangeDetectorRef) {}
  trackById(_i: number, it: todo){ return it.id; }

  ngOnInit(): void {
    console.log("INIT RUN"); 
    this.todoService.loadTodos()
    this.todoService.todos$.subscribe((data)=>{
      this.todos=[...data]
      this.cdr.detectChanges()
      console.log(this.todos);
    })
  }

  handleDelete(id:any){
  this.todos=this.todos.filter((todo)=>id!=todo.id)
  this.todoService.UpdateTodos(this.todos)

  }
}