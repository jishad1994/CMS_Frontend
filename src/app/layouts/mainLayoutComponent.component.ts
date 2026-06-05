import { Component } from "@angular/core";
import { HeaderComponent } from "../shared/components/header/header.component";
import { RouterOutlet } from "@angular/router";
import { FooterComponent } from "../shared/components/footer/footer.component";

@Component({
    selector: "app-main-layout",
    standalone: true,
    imports: [RouterOutlet, HeaderComponent,FooterComponent],
    template: `<app-header /><main class="mx-auto max-w-6xl px-4 py-8"><router-outlet /></main><app-footer />`,
})
export class MainLayoutComponent {}
