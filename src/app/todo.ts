import { HttpClient } from '@angular/common/http';
import { Injectable, } from '@angular/core';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { BehaviorSubject, Subject } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private searchObject=new Subject<string>();

  constructor(private http: HttpClient) {
   this.searchObject.pipe(
    debounceTime(300),
      distinctUntilChanged(),
      switchMap(term =>
        this.http.get<any[]>(`https://jsonplaceholder.typicode.com/todos?q=${term}&&_limit=10`)
      )
    ).subscribe(
      (data)=>{
        this.UpdateTodos(data)
       }
      )
  }
  
  private  todos=new BehaviorSubject([])
  todos$=this.todos.asObservable()

  loadTodos(){
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos?_limit=10').
    subscribe(
      (data:any)=>this.todos.next(data)
    )
  }

  UpdateTodos(updatedTodo:any){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    console.log(headers);
    

    this.http.post('https://jsonplaceholder.typicode.com/todos',
      {
      body:{
      title: 'foo',
      completed:false,
      userId: 1,}
      },{headers:headers}
    ).subscribe({next:(data)=>console.log(data),error:err=>console.log(err)
    
    })


    this.todos.next(updatedTodo)
  }

  searchTodo(value:any){
    this.searchObject.next(value)
  }

  
}
