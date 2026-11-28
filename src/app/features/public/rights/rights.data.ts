/**
 * Derechos laborales vinculados a cada criterio de la reseña (RF7, tarea 3.7; vínculo con la ley: decisión R10, 27/11/2026).
 *
 * Contenido estático: resume el texto vigente de la Ley 213/93 (Código del Trabajo), con los artículos que modificó la
 * Ley 496/95, la Ley 5508/15 y el Decreto-Ley 1860/50 en el texto de la Ley 98/92, tomados de la BACN el 27/11/2026.
 * Se enlaza por el código del criterio (`/derechos#CP07`): si se agrega un criterio en /admin/criterios, hay que sumar
 * su entrada acá; mientras falte, el asistente no muestra el enlace «¿Qué dice la ley?».
 */

export interface Right {
  /** Código del criterio de la reseña (`CP01`); también es el ancla en la página. */
  codigo: string;
  titulo: string;
  /** Qué garantiza la ley, en palabras simples. */
  explicacion: string;
  /** Artículos y ley, para citar y buscar. */
  fuente: string;
  /** Aclaración cuando otra ley cambió lo que dice el Código. */
  nota?: string;
}

export interface RightsCategory {
  /** Código de la categoría de criterios; también es el ancla de la sección. */
  codigo: string;
  nombre: string;
  derechos: Right[];
}

export const RIGHTS: RightsCategory[] = [
  {
    codigo: 'CONTRATACION_PAGOS',
    nombre: 'Contratación, formalidad y pagos',
    derechos: [
      {
        codigo: 'CP01',
        titulo: 'Contrato escrito y con copia',
        explicacion:
          'El contrato puede ser verbal, pero tiene que constar por escrito si cobrás más que el salario mínimo. Se firman tantos ejemplares como partes y cada una se queda con el suyo.',
        fuente: 'Código del Trabajo, arts. 43 y 45',
      },
      {
        codigo: 'CP02',
        titulo: 'Inscripción en el IPS',
        explicacion:
          'Tenés derecho a las prestaciones de la seguridad social, y el empleador tiene que inscribirte en el IPS dentro de los plazos que fija su reglamento. Si no lo hace, la ley lo sanciona con una multa por cada trabajador sin inscribir.',
        fuente: 'Código del Trabajo, art. 67, inc. d; Decreto-Ley 1860/50, art. 67 (texto de la Ley 98/92)',
      },
      {
        codigo: 'CP03',
        titulo: 'Período de prueba',
        explicacion:
          'Al empezar puede haber un período de prueba de 30 días como máximo en el servicio doméstico y en trabajos no calificados, y de 60 días en trabajos calificados y para aprendices. Solo en puestos técnicos muy especializados se puede pactar otro plazo.',
        fuente: 'Código del Trabajo, art. 58',
      },
      {
        codigo: 'CP04',
        titulo: 'Salario mínimo',
        explicacion:
          'Si sos mayor de 18 años, por la jornada legal te corresponde al menos el salario mínimo. Una cláusula que fije menos es nula, y podés reclamar al empleador la diferencia que no te pagó.',
        fuente: 'Código del Trabajo, arts. 249, 257 (texto de la Ley 496/95) y 259',
      },
      {
        codigo: 'CP05',
        titulo: 'Pago en fecha',
        explicacion:
          'El empleador tiene que pagarte en los períodos y el lugar convenidos. El salario se paga por semana, por quincena o por mes.',
        fuente: 'Código del Trabajo, arts. 62, inc. b, y 232 (texto de la Ley 496/95)',
      },
      {
        codigo: 'CP06',
        titulo: 'Recibo de cada pago',
        explicacion:
          'Junto con cada pago tenés que recibir una hoja de liquidación firmada por el empleador, con el salario básico, los días trabajados, lo que se suma al básico y el concepto de cada descuento.',
        fuente: 'Código del Trabajo, art. 235',
      },
      {
        codigo: 'CP07',
        titulo: 'Horas extra',
        explicacion:
          'Cada hora extra se paga al menos un 50 % más que la hora normal. Las horas extra nocturnas y las horas trabajadas en un feriado se pagan un 100 % más. El trabajo nocturno, aunque no sea extra, lleva un recargo del 30 %.',
        fuente: 'Código del Trabajo, art. 234',
      },
      {
        codigo: 'CP08',
        titulo: 'Aguinaldo',
        explicacion:
          'El aguinaldo es la doceava parte de todo lo que cobraste en el año: salario, horas extra, comisiones y otros conceptos. Se paga antes del 31 de diciembre, o cuando termina la relación laboral si termina antes.',
        fuente: 'Código del Trabajo, art. 243',
      },
      {
        codigo: 'CP09',
        titulo: 'Descuentos permitidos',
        explicacion:
          'Solo te pueden descontar del salario: anticipos que te dio el empleador, el aporte al seguro social, cuotas sindicales, de cooperativas o mutuales que autorizaste por escrito, lo que ordene una autoridad competente y los daños que causaste por culpa o a propósito, si los establece una sentencia judicial.',
        fuente: 'Código del Trabajo, arts. 63, inc. a, y 240',
      },
    ],
  },
  {
    codigo: 'JORNADA_LICENCIAS',
    nombre: 'Jornada, descansos y licencias',
    derechos: [
      {
        codigo: 'JL01',
        titulo: 'Jornada',
        explicacion:
          'La jornada diurna no puede pasar de 8 horas por día ni de 48 por semana, y la nocturna de 7 horas por día ni de 42 por semana. Hay excepciones para algunos puestos, como gerentes y jefes, que igual no pueden trabajar más de 12 horas por día.',
        fuente: 'Código del Trabajo, arts. 194 y 205 (texto de la Ley 496/95)',
      },
      {
        codigo: 'JL02',
        titulo: 'Descanso durante la jornada',
        explicacion:
          'La jornada se divide al menos en dos partes, con un descanso intermedio de media hora como mínimo. Ese descanso no se cuenta como tiempo de trabajo.',
        fuente: 'Código del Trabajo, art. 200',
      },
      {
        codigo: 'JL03',
        titulo: 'Descanso semanal',
        explicacion:
          'Tenés derecho a un día de descanso por semana, normalmente el domingo. En trabajos que no se pueden interrumpir se puede cambiar por 24 horas seguidas de descanso otro día.',
        fuente: 'Código del Trabajo, art. 213',
      },
      {
        codigo: 'JL04',
        titulo: 'Feriados',
        explicacion:
          'Los feriados que fija la ley son días de descanso obligatorio. Si trabajás en un feriado, cada hora se paga con un recargo del 100 %.',
        fuente: 'Código del Trabajo, arts. 217 y 234',
      },
      {
        codigo: 'JL05',
        titulo: 'Vacaciones pagadas',
        explicacion:
          'Después de cada año de trabajo continuo con el mismo empleador te corresponden vacaciones pagadas: 12 días hábiles corridos hasta 5 años de antigüedad, 18 de 5 a 10 años y 30 con más de 10 años. Empiezan un lunes, o el siguiente día hábil si es feriado.',
        fuente: 'Código del Trabajo, art. 218 (texto de la Ley 496/95)',
      },
      {
        codigo: 'JL06',
        titulo: 'Licencias pagadas',
        explicacion:
          'Si la pedís, la empresa tiene que darte licencia con goce de salario: 3 días para casarte y 4 días por el fallecimiento del cónyuge, de un hijo, de tus padres, abuelos o hermanos.',
        fuente: 'Código del Trabajo, art. 62, inc. j',
        nota: 'El Código da 2 días por el nacimiento de un hijo, pero la Ley 5508/15 lo amplió: el padre tiene 2 semanas de permiso de paternidad (ver el criterio siguiente).',
      },
      {
        codigo: 'JL07',
        titulo: 'Maternidad y paternidad',
        explicacion:
          'La trabajadora tiene 18 semanas seguidas de permiso de maternidad, cualquiera sea su contrato, y puede empezarlo 2 semanas antes del parto. Durante el permiso cobra un subsidio del IPS igual al 100 % de su remuneración; si el empleador no la inscribió, lo paga él. El padre tiene 2 semanas de permiso después del parto, pagadas por el empleador. Desde que la empresa sabe del embarazo y mientras dura el permiso, el despido es nulo.',
        fuente: 'Ley 5508/15, arts. 11, 12 y 13, inc. b; Código del Trabajo, art. 136',
      },
    ],
  },
  {
    codigo: 'SEGURIDAD_TRATO',
    nombre: 'Seguridad, trato y ambiente laboral',
    derechos: [
      {
        codigo: 'ST01',
        titulo: 'Equipos de protección',
        explicacion:
          'El empleador tiene que darte gratis la ropa y el equipo de protección que requiere tu trabajo. Las medidas de seguridad no pueden costarle nada al trabajador, que a su vez tiene que usarlas y cuidarlas.',
        fuente: 'Código del Trabajo, arts. 274, 275, inc. d, y 277, inc. b',
      },
      {
        codigo: 'ST02',
        titulo: 'Capacitación en seguridad',
        explicacion:
          'El empleador tiene que darte formación práctica en salud, seguridad e higiene cuando entrás, cuando cambiás de puesto o cuando tenés que usar una técnica nueva que pueda ser riesgosa.',
        fuente: 'Código del Trabajo, art. 276',
      },
      {
        codigo: 'ST03',
        titulo: 'Exámenes médicos',
        explicacion:
          'El empleador tiene que disponer el examen médico de ingreso y los exámenes periódicos que correspondan a los riesgos de tu trabajo, y pagarlos.',
        fuente: 'Código del Trabajo, art. 275, inc. a',
      },
      {
        codigo: 'ST04',
        titulo: 'Trato con respeto',
        explicacion: 'El empleador tiene que respetar tu dignidad y no puede maltratarte de palabra ni de hecho.',
        fuente: 'Código del Trabajo, art. 62, inc. k',
      },
      {
        codigo: 'ST05',
        titulo: 'Sin discriminación',
        explicacion:
          'No se puede discriminar a nadie en el trabajo por impedimento físico, raza, color, sexo, religión, opinión política o condición social.',
        fuente: 'Código del Trabajo, art. 9 (texto de la Ley 496/95)',
      },
      {
        codigo: 'ST06',
        titulo: 'Igual salario por igual trabajo',
        explicacion:
          'A trabajo de igual naturaleza, valor, duración y eficacia le corresponde el mismo salario, sin diferencias por sexo, impedimento físico, nacionalidad, religión, condición social ni preferencia política o sindical. Solo se puede pagar más por productividad o por mérito.',
        fuente: 'Código del Trabajo, arts. 67, inc. c, y 229 (texto de la Ley 496/95)',
      },
      {
        codigo: 'ST07',
        titulo: 'Libertad sindical',
        explicacion:
          'Tenés derecho a afiliarte a un sindicato o a dejarlo. El empleador no puede obligarte a retirarte ni influir en tus convicciones sindicales. Los dirigentes y algunos otros cargos sindicales tienen además estabilidad: no pueden ser despedidos ni trasladados sin una justa causa que antes admita un juez.',
        fuente: 'Código del Trabajo, arts. 63, incs. d y f, 284, 317 y 318 (texto de la Ley 496/95)',
      },
    ],
  },
];

/** Criterios que tienen su derecho en la página, para enlazar solo los que existen. */
export const RIGHT_CODES: ReadonlySet<string> = new Set(RIGHTS.flatMap((category) => category.derechos.map((right) => right.codigo)));
