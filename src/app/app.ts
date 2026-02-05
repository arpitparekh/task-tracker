import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Second} from './second/second';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule,Second],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  task : string = "";
  tasks : string[] = [];

  addTask(){
    if(this.task){
      this.tasks.push(this.task);
      this.task = "";
    }
  }

  updateTask(){

  }

  removeTask(index : number){
    this.tasks.splice(index,1)
  }
}
