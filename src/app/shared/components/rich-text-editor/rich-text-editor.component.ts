import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from "@angular/core";

type EditorCommand = "bold" | "italic" | "underline" | "insertUnorderedList" | "insertOrderedList";

@Component({
    selector: "app-rich-text-editor",
    standalone: true,
    templateUrl: "./rich-text-editor.component.html",
})
export class RichTextEditorComponent implements OnChanges {
    @Input() value = "";
    @Output() valueChange = new EventEmitter<string>();
    @Output() touched = new EventEmitter<void>();

    @ViewChild("editor") editor?: ElementRef<HTMLDivElement>;

    ngOnChanges(changes: SimpleChanges): void {
        if ("value" in changes && this.editor) {
            const currentValue = this.editor.nativeElement.innerHTML;

            if (currentValue !== this.value) {
                this.editor.nativeElement.innerHTML = this.value;
            }
        }
    }

    runCommand(command: EditorCommand): void {
        document.execCommand(command, false);
        this.emitContent();
    }

    formatBlock(tag: "h2" | "h3" | "p"): void {
        document.execCommand("formatBlock", false, tag);
        this.emitContent();
    }

    createLink(): void {
        const url = window.prompt("Enter URL");

        if (!url || !url.trim()) {
            return;
        }

        document.execCommand("createLink", false, url.trim());
        this.emitContent();
    }

    emitContent(): void {
        const html = this.editor?.nativeElement.innerHTML ?? "";
        this.valueChange.emit(html);
    }
}
