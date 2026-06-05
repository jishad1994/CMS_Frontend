import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AsyncPipe } from "@angular/common";
import { AuthStateService } from "../../../services/auth-state.service";

@Component({
    selector: "app-footer",
    standalone: true,
    imports: [RouterLink, AsyncPipe],
    templateUrl: "./footer.component.html",
})
export class FooterComponent {
    readonly authStateService = inject(AuthStateService);
    readonly currentYear = new Date().getFullYear();
}