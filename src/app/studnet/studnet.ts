import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-studnet',
  imports: [CommonModule, FormsModule],
  templateUrl: './studnet.html',
  styleUrl: './studnet.css',
})
export class Studnet {

  name:string = '';
  age:number = 20;
  city:string = 'Banglore';
  msg:string = '';
  outStr:string = '';

  studs:any [] = []

  saveStudent(){
    let s = {name:this.name, age:this.age, city:this.city}
    this.studs.push(s)
    this.name = ''
    this.msg = 'Student Saved Successfully..'
  }

  showStudents(){
    this.outStr = `<table border='1'>`;
    this.outStr += `<tr><th>Name</th><th>Age</th></tr>`;
    console.log(this.studs);
    for(let s1 of this.studs){
      this.outStr += `<tr><td>${s1.name}</td><td>${s1.age}</td></tr>`;
    }    
    this.outStr += `</table>`;
  }
}
