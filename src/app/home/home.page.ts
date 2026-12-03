
import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {

  cursoForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.cursoForm = this.fb.group({

      nombreCurso: ['', [
        Validators.required,
        Validators.minLength(5),
        this.nombreValidator
      ]],

      instructor: ['', [
        Validators.required,
        this.noSoloEspaciosValidator
      ]],

      duracion: [null, [
        Validators.required,
        this.duracionValidator
      ]],

      cupos: [null, [
        Validators.required,
        this.enteroPositivoValidator
      ]]

    });
  }

  nombreValidator(control: AbstractControl): ValidationErrors | null {
    const valor = String(control.value ?? '').trim();

    return valor.length >= 5
      ? null
      : { nombreInvalido: true };
  }

  noSoloEspaciosValidator(control: AbstractControl): ValidationErrors | null {
    const valor = String(control.value ?? '').trim();

    return valor.length > 0
      ? null
      : { soloEspacios: true };
  }

  duracionValidator(control: AbstractControl): ValidationErrors | null {
    const numero = Number(control.value);

    return Number.isFinite(numero) && numero > 5
      ? null
      : { duracionInvalida: true };
  }

  enteroPositivoValidator(control: AbstractControl): ValidationErrors | null {
    const numero = Number(control.value);

    return Number.isInteger(numero) && numero > 0
      ? null
      : { noEnteroPositivo: true };
  }

  bloquearCaracteresCupos(event: KeyboardEvent) {
    if (['.', ',', '-', '+', 'e', 'E'].includes(event.key)) {
      event.preventDefault();
    }
  }

  guardarCurso() {

    if (this.cursoForm.invalid) {
      this.cursoForm.markAllAsTouched();
      return;
    }

    const curso = {
      nombreCurso: this.cursoForm.value.nombreCurso.trim(),
      instructor: this.cursoForm.value.instructor.trim(),
      duracionHoras: Number(this.cursoForm.value.duracion),
      cuposDisponibles: Number(this.cursoForm.value.cupos)
    };

    console.log('Curso registrado correctamente:');
    console.log(curso);
    console.table(curso);

    this.cursoForm.reset();
  }
}
