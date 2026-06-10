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

  
    private _editor?: ElementRef<HTMLDivElement>;
    
    @ViewChild("editor") set editor(element: ElementRef<HTMLDivElement> | undefined) {
        this._editor = element;
        if (element && element.nativeElement.innerHTML !== this.value) {
            element.nativeElement.innerHTML = this.value || "";
        }
    }

    get editorRef(): ElementRef<HTMLDivElement> | undefined {
        return this._editor;
    }

    ngOnChanges(changes: SimpleChanges): void {
    
        if ("value" in changes && this._editor) {
            const currentValue = this._editor.nativeElement.innerHTML;
            if (currentValue !== this.value) {
                this._editor.nativeElement.innerHTML = this.value || "";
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
        const html = this._editor?.nativeElement.innerHTML ?? "";
        this.valueChange.emit(html);
    }
}