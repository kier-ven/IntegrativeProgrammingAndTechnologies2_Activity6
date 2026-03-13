import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import {CommonModule} from '@angular/common';

interface usersModel {
  username: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgIf, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('login');

  isLogin: boolean = true;

  email: string = '';
  password: string = '';
  usernameReg: string = '';

  regEmail: string = '';
  regPassword: string = '';
  role: string = 'student';

  message: string = '';

  students: any[] = [];
  instructors: any[] = [];
  newuserList: usersModel[]=[];
  hasValidated: boolean = false;

  switchForm(){
    this.isLogin = !this.isLogin;
    this.message = '';
  }

  register(){
    if (!this.regEmail || !this.usernameReg || !this.regPassword || !this.role) {
      this.message = "Please fill in all registration fields";
      return;
    }
    this.hasValidated = true;

    const newUser: usersModel = {
      username: this.usernameReg,
      email: this.regEmail,
      password: this.regPassword,
    };

    if (this.role === 'student') {
      this.students.push(newUser);
    } else if (this.role === 'instructor') {
      this.instructors.push(newUser);
    }

    this.loadTableValues();
    this.message = "Registration successful";

    // clear registration fields after successful registration
    this.regEmail = '';
    this.usernameReg = '';
    this.regPassword = '';
    this.role = 'student';
  }

  Validate(){
    if(!this.email && !this.password){
      this.message = "Empty email and password";
      return;
    }
    if(!this.email){
      this.message = "Empty email";
      return;
    }
    if(!this.password){
      this.message = "Empty password";
      return;
    }
    const student = this.students.find(
      u => u.email === this.email && u.password === this.password
    );
    const instructor = this.instructors.find(
      u => u.email === this.email && u.password === this.password
    );
    if(student){
      this.message = "Logged in as Student";
    }
    else if(instructor){
      this.message = "Logged in as Instructor";
    }
    else{
      this.message = "Invalid credentials";
    }
  }
  loadTableValues(){
    const newUser: usersModel = {
      username: this.usernameReg,
      email: this.regEmail,
      password: this.regPassword,
    }
    this.newuserList.push(newUser);
  }
}