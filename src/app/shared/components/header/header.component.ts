import { AsyncPipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthStateService } from "../../../services/auth-state.service";



@Component({
    selector: "app-header",
    standalone: true,
    imports: [AsyncPipe, RouterLink, RouterLinkActive],
    templateUrl: "./header.component.html",
})
export class HeaderComponent {
    readonly authStateService = inject(AuthStateService);

    logout(): void {
        this.authStateService.logout();
    }
}
