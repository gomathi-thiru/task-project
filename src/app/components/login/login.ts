import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  standalone: true,
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})

export class Login {
  errorMessage = '';

  loginForm = new FormGroup({
    username: new FormControl('',[Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    const username = this.loginForm.value.username!;
    const password = this.loginForm.value.password!;
    const result = this.authService.login(username, password);

    if (result) {
      this.router.navigate(['/dashboard']);
    } else {
       this.errorMessage = 'Invalid username or password';
    }
  }
}
