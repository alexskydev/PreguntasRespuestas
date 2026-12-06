import { Injectable } from '@angular/core';
import { Pregunta } from '../models/pregunta';
import { Respuesta } from '../models/respuesta';

@Injectable({
  providedIn: 'root'
})
export class PreguntaService {
  indexPregunta = 0;
  opcionSeleccionada: Respuesta;
  deshabilitarBtn = true;
  pregConfirmada = false;
  indexRespuesta = null;
  respuestasUsuario: Array<number> = [];

  public preguntas: Pregunta[] = [
    new Pregunta('¿Cual es la capital de Colombia?', [
      new Respuesta('Bogotá', 1),
      new Respuesta('Montevideo', 0),
      new Respuesta('Santiago', 0),
      new Respuesta('Lima', 0),
    ]),
    new Pregunta('¿Cual es la capital de Francia?', [
      new Respuesta('Roma', 0),
      new Respuesta('Paris', 1),
      new Respuesta('Dublin', 0),
      new Respuesta('Atenas', 0),
    ]),
    new Pregunta('¿Cual es la capital de Egipto?', [
      new Respuesta('Londres', 0),
      new Respuesta('Berlin', 0),
      new Respuesta('El Cairo', 1),
      new Respuesta('Casablanca', 0),
    ]),
    new Pregunta('¿Cual es la capital de Alemania?', [
      new Respuesta('Toronto', 0),
      new Respuesta('Moscú', 0),
      new Respuesta('El Cairo', 0),
      new Respuesta('Berlin', 1),
    ]),
  ];
  constructor() { }

  getPreguntas() {
    return this.preguntas.slice();
  }
}
