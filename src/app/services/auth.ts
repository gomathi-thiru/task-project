import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    login(username:string, password:string): boolean {
       if(username === 'admin' && password === 'admin@123') {
         localStorage.setItem('isLoggedIn', 'true')
         return true;
       }
       return false;
    }

    isLogin(): boolean {
        return localStorage.getItem('isLoggedIn') === 'true'
    }

    logout() {
        localStorage.removeItem('isLoggedIn')
    }
}