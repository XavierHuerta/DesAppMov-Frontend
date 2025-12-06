import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-editar-user-modal',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule],
    templateUrl: './editar-user-modal.html',
    styleUrls: ['./editar-user-modal.scss']
})
export class EditarUserModalComponent implements OnInit {

    public rol: string = "";

    constructor(
        private dialogRef: MatDialogRef<EditarUserModalComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    ngOnInit(): void {
        this.rol = this.data.rol || 'usuario';
    }

    public cerrar_modal() {
        this.dialogRef.close({ isConfirmed: false });
    }

    public confirmar() {
        this.dialogRef.close({ isConfirmed: true });
    }

}
