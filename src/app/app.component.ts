import { AuthService } from './models/auth.service';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; 

import { ClienteService } from './models/cliente.service';
import { OportunidadService } from './models/oportunidad.service';
import { Cliente, ClienteRegistro } from './models/cliente.model';
import { Oportunidad, OportunidadRegistro } from './models/oportunidad.model';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop'; 
import { EtapaVenta } from './models/oportunidad.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DragDropModule],
  
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  
  listaClientes: Cliente[] = [];
  oportunidadesProspecto: Oportunidad[] = [];
  oportunidadesNegociacion: Oportunidad[] = [];
  oportunidadesGanadas: Oportunidad[] = [];

  formularioCliente!: FormGroup; 

  clienteEnEdicion: Cliente | null = null;

  mostrarModalOportunidad: boolean = false;
  formularioOportunidad!: FormGroup;

  estaAutenticado: boolean = false;
  formularioLogin!: FormGroup;
  errorLogin: string = '';

  constructor(
    private clienteService: ClienteService,
    private oportunidadService: OportunidadService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
    private authService: AuthService
  ) {

    this.formularioCliente = this.fb.group({
      nombreEmpresa: ['', Validators.required],
      sector: [''],
      emailContacto: ['', [Validators.required, Validators.email]],
      telefono: ['']
    });

    this.formularioOportunidad = this.fb.group({
      titulo: ['', Validators.required],
      montoEsperado: ['', [Validators.required, Validators.min(1)]], 
      etapa: ['PROSPECTO', Validators.required], 
      fechaCierreEstimada: ['', Validators.required],
      clienteId: ['', Validators.required] 
    });

    this.formularioLogin = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

  }

ngOnInit(): void {
    this.estaAutenticado = this.authService.estaAutenticado();

    if (this.estaAutenticado) {
      this.cargarDatosIniciales();
    }
  }

  cargarDatosIniciales(): void {
    this.cargarClientes();
    this.cargarOportunidades();
  }

  cargarClientes(): void {
    this.clienteService.obtenerClientes().subscribe({
      next: (datos) => {
        this.listaClientes = datos;
        this.cdr.detectChanges(); 
      },
      error: (err) => console.error(err)
    });
  }

  cargarOportunidades(): void {
    this.oportunidadService.obtenerOportunidades().subscribe({
      next: (datos) => {
        this.oportunidadesProspecto = datos.filter(op => op.etapa === 'PROSPECTO');
        this.oportunidadesNegociacion = datos.filter(op => op.etapa === 'NEGOCIACION');
        this.oportunidadesGanadas = datos.filter(op => op.etapa === 'GANADA');
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  cargarClienteParaEdicion(cliente: Cliente): void {
    this.clienteEnEdicion = cliente;

    this.formularioCliente.patchValue({
      nombreEmpresa: cliente.nombreEmpresa,
      emailContacto: cliente.emailContacto,
      sector: cliente.sector,
      telefono: cliente.telefono
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelarEdicion(): void {
    this.clienteEnEdicion = null;
    this.formularioCliente.reset();
  }

  guardarCliente(): void {
    if (this.formularioCliente.invalid) return;

    const datosFormulario: ClienteRegistro = this.formularioCliente.value;

    if (this.clienteEnEdicion) {  
      this.clienteService.actualizarCliente(this.clienteEnEdicion.id, datosFormulario).subscribe({
        next: (clienteActualizado) => {
          const index = this.listaClientes.findIndex(c => c.id === clienteActualizado.id);
          if (index !== -1) {
            this.listaClientes[index] = clienteActualizado;
          }
          console.log("¡Cliente actualizado!");
          this.cancelarEdicion();
          this.cdr.detectChanges();
        },
        error: (err) => alert("Error al actualizar. Verifica los datos.")
      });

    } else {
      this.clienteService.registrarCliente(datosFormulario).subscribe({
        next: (clienteGuardado) => {
          this.listaClientes.push(clienteGuardado);
          this.formularioCliente.reset();
          this.cdr.detectChanges();
        },
        error: (err) => alert("Error al guardar. Revisa si el email ya existe.")
      });
    }
  }

  abrirModalOportunidad(): void {
    this.mostrarModalOportunidad = true;
  }

  cerrarModalOportunidad(): void {
    this.mostrarModalOportunidad = false;
    this.formularioOportunidad.reset({ etapa: 'PROSPECTO' }); 
  }

  guardarOportunidad(): void {
    if (this.formularioOportunidad.invalid) return;

    const nuevaOp: OportunidadRegistro = this.formularioOportunidad.value;

    this.oportunidadService.registrarOportunidad(nuevaOp).subscribe({
      next: (opGuardada) => {
        if (opGuardada.etapa === 'PROSPECTO') this.oportunidadesProspecto.push(opGuardada);
        if (opGuardada.etapa === 'NEGOCIACION') this.oportunidadesNegociacion.push(opGuardada);
        if (opGuardada.etapa === 'GANADA') this.oportunidadesGanadas.push(opGuardada);
        
        console.log("¡Oportunidad creada!", opGuardada);
        this.cerrarModalOportunidad(); 
        this.cdr.detectChanges(); 
      },
      error: (err) => alert("Error al guardar la oportunidad.")
    });
  }

  soltarOportunidad(event: CdkDragDrop<Oportunidad[]>, nuevaEtapa: EtapaVenta): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } 
    else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );

      const oportunidadMovida = event.container.data[event.currentIndex];

      this.oportunidadService.actualizarEtapa(oportunidadMovida.id, nuevaEtapa).subscribe({
        next: () => console.log(`Etapa actualizada en BD a: ${nuevaEtapa}`),
        error: (err) => alert("Error de sincronización con la Base de Datos")
      });
    }
  }

  borrarCliente(cliente: Cliente): void {
    const confirmacion = window.confirm(`¿Estás completamente seguro de que deseas eliminar a la empresa ${cliente.nombreEmpresa}? Esta acción no se puede deshacer.`);
    
    if (confirmacion) {
      this.clienteService.eliminarCliente(cliente.id).subscribe({
        next: () => {
          this.listaClientes = this.listaClientes.filter(c => c.id !== cliente.id);
          console.log(`Cliente ${cliente.nombreEmpresa} eliminado.`);
          this.cdr.detectChanges();
        },
        error: (err) => {
          if (err.error && err.error.mensaje) {
            alert(err.error.mensaje);
          } else {
            alert("Ocurrió un error inesperado al intentar eliminar el cliente.");
          }
        }
      });
    }
  }

  iniciarSesion(): void {
    if (this.formularioLogin.invalid) return;

    const credenciales = this.formularioLogin.value;
    
    this.authService.login(credenciales).subscribe({
      next: () => {
        console.log("¡Login Exitoso!");
        this.estaAutenticado = true;
        this.errorLogin = '';
        this.cargarDatosIniciales(); 
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Error de login", err);
        this.errorLogin = 'Usuario o contraseña incorrectos. Intenta nuevamente.';
        this.cdr.detectChanges();
      }
    });
  }

  cerrarSesion(): void {
    this.authService.logout(); 
    this.estaAutenticado = false;
    this.listaClientes = [];
    this.oportunidadesProspecto = [];
    this.oportunidadesNegociacion = [];
    this.oportunidadesGanadas = [];
  }

}