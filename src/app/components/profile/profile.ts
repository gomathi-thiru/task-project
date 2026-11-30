import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth";

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './profile.html',
    styleUrl: './profile.css'
})

export class Profile {
    username ='admin';

    constructor(private authService: AuthService, private router: Router) {}

    logout(){
        this.authService.logout();
        this.router.navigate(['login']);
    }
}