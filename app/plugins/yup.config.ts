import * as yup from 'yup'
export default defineNuxtPlugin(() => {
  yup.setLocale({
    mixed: {
      default: 'Este campo no es válido',
      required: 'Este campo es obligatorio',
      oneOf: 'Este campo debe ser uno de los siguientes valores: ${values}',
      notOneOf:
        'Este campo no puede ser uno de los siguientes valores: ${values}',
      defined: 'Este campo debe estar definido',
    },
    string: {
      length: 'Este campo debe tener exactamente ${length} caracteres',
      min: 'Este campo debe tener al menos ${min} caracteres',
      max: 'Este campo debe tener como máximo ${max} caracteres',
      matches: 'Este campo debe coincidir con el patrón especificado',
      email: 'Este campo debe ser un email válido',
      url: 'Este campo debe ser una URL válida',
      uuid: 'Este campo debe ser un UUID válido',
      trim: 'Este campo no debe contener espacios al inicio o final',
      lowercase: 'Este campo debe estar en minúsculas',
      uppercase: 'Este campo debe estar en mayúsculas',
    },
    number: {
      min: 'Este campo debe ser mayor o igual a ${min}',
      max: 'Este campo debe ser menor o igual a ${max}',
      lessThan: 'Este campo debe ser menor que ${less}',
      moreThan: 'Este campo debe ser mayor que ${more}',
      positive: 'Este campo debe ser un número positivo',
      negative: 'Este campo debe ser un número negativo',
      integer: 'Este campo debe ser un número entero',
    },
    date: {
      min: 'Este campo debe ser posterior a ${min}',
      max: 'Este campo debe ser anterior a ${max}',
    },
    boolean: {
      isValue: 'Este campo debe ser ${value}',
    },
    object: {
      noUnknown: 'Este campo contiene claves no especificadas: ${unknown}',
    },
    array: {
      min: 'Este campo debe tener al menos ${min} elementos',
      max: 'Este campo debe tener como máximo ${max} elementos',
      length: 'Este campo debe tener exactamente ${length} elementos',
    },
  })
})
