import { Component, EventEmitter, Input, Output } from "@angular/core";

import { PaginationMeta } from "../../../models/api-response.model";

@Component({
    selector: "app-pagination",
    standalone: true,
    imports: [],
    templateUrl: "./pagination.component.html",
})
export class PaginationComponent {
    @Input({ required: true }) pagination: PaginationMeta | null = null;
    @Output() pageChange = new EventEmitter<number>();
}
