// Datos sacados del juego (datos/mundo.json y datos/personajes.json del repo pikivoley-godot).
// Para actualizar: volver a copiar desde esos archivos.
window.PIKI = {
 "jugadores": [
  {
   "id": "juancito",
   "apodo": "Juancito",
   "ciudad": "Luque",
   "pose": "festejo",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "peluche",
   "apodo": "Peluche",
   "ciudad": "Concepción",
   "pose": "caminar",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "comando",
   "apodo": "Comando",
   "ciudad": "Asunción",
   "pose": "festejo",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "turri",
   "apodo": "Turri",
   "ciudad": "Salto del Guairá",
   "pose": "festejo",
   "voz": false,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "josecito",
   "apodo": "Josecito",
   "ciudad": "Encarnación",
   "pose": "festejo",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "torno",
   "apodo": "Torno",
   "ciudad": "Caacupé",
   "pose": "caminar",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "miguelito",
   "apodo": "Miguelito",
   "ciudad": "Capitán Miranda",
   "pose": "festejo",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "indio",
   "apodo": "Indio",
   "ciudad": "Arroyos y Esteros",
   "pose": "caminar",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "taki",
   "apodo": "Taki",
   "ciudad": "Ciudad del Este",
   "pose": "caminar",
   "voz": true,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "lacolo",
   "apodo": "La Colo",
   "ciudad": "San Bernardino",
   "pose": "caminar",
   "voz": false,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  },
  {
   "id": "dorita",
   "apodo": "Dorita",
   "ciudad": "Villarrica",
   "pose": "caminar",
   "voz": false,
   "poses": [
    "festejo",
    "espera",
    "caminar",
    "correr",
    "salto",
    "cabezazo",
    "patada"
   ]
  }
 ],
 "iniciales": [
  "juancito",
  "turri"
 ],
 "orden": [
  "san_pedro",
  "concepcion",
  "pedro_juan_caballero",
  "salto_del_guaira",
  "ciudad_del_este",
  "coronel_oviedo",
  "villarrica",
  "caazapa",
  "encarnacion",
  "capitan_miranda",
  "san_juan_bautista",
  "pilar",
  "paraguari",
  "caacupe",
  "arroyos_y_esteros",
  "san_bernardino",
  "luque",
  "asuncion",
  "villa_hayes",
  "filadelfia",
  "fuerte_olimpo"
 ],
 "puntosCiudad": 60,
 "puntosVictoria": [
  12,
  15,
  20
 ],
 "contra2": 5,
 "regiones": [
  {
   "id": "norte",
   "nombre": "Norte"
  },
  {
   "id": "este",
   "nombre": "Este"
  },
  {
   "id": "sur",
   "nombre": "Sur"
  },
  {
   "id": "central",
   "nombre": "Central"
  },
  {
   "id": "chaco",
   "nombre": "Chaco"
  }
 ],
 "ciudades": [
  {
   "id": "luque",
   "nombre": "Luque",
   "region": "central",
   "rival": "juancito",
   "vecinos": [
    "asuncion",
    "san_bernardino",
    "caacupe"
   ]
  },
  {
   "id": "asuncion",
   "nombre": "Asunción",
   "region": "central",
   "rival": "comando",
   "vecinos": [
    "luque",
    "villa_hayes"
   ]
  },
  {
   "id": "san_bernardino",
   "nombre": "San Bernardino",
   "region": "central",
   "rival": "lacolo",
   "vecinos": [
    "luque",
    "caacupe",
    "arroyos_y_esteros"
   ]
  },
  {
   "id": "caacupe",
   "nombre": "Caacupé",
   "region": "central",
   "rival": "torno",
   "vecinos": [
    "luque",
    "san_bernardino",
    "arroyos_y_esteros",
    "paraguari",
    "coronel_oviedo"
   ]
  },
  {
   "id": "arroyos_y_esteros",
   "nombre": "Arroyos y Esteros",
   "region": "central",
   "rival": "indio",
   "vecinos": [
    "caacupe",
    "san_bernardino",
    "san_pedro"
   ]
  },
  {
   "id": "paraguari",
   "nombre": "Paraguarí",
   "region": "central",
   "rival": "",
   "vecinos": [
    "caacupe",
    "villarrica",
    "san_juan_bautista"
   ]
  },
  {
   "id": "san_pedro",
   "nombre": "San Pedro",
   "region": "norte",
   "rival": "",
   "vecinos": [
    "arroyos_y_esteros",
    "concepcion",
    "pedro_juan_caballero",
    "coronel_oviedo"
   ]
  },
  {
   "id": "concepcion",
   "nombre": "Concepción",
   "region": "norte",
   "rival": "peluche",
   "vecinos": [
    "san_pedro",
    "pedro_juan_caballero",
    "fuerte_olimpo"
   ]
  },
  {
   "id": "pedro_juan_caballero",
   "nombre": "Pedro Juan Caballero",
   "region": "norte",
   "rival": "",
   "vecinos": [
    "san_pedro",
    "concepcion",
    "salto_del_guaira"
   ]
  },
  {
   "id": "ciudad_del_este",
   "nombre": "Ciudad del Este",
   "region": "este",
   "rival": "taki",
   "vecinos": [
    "coronel_oviedo",
    "salto_del_guaira",
    "encarnacion"
   ]
  },
  {
   "id": "salto_del_guaira",
   "nombre": "Salto del Guairá",
   "region": "este",
   "rival": "turri",
   "vecinos": [
    "ciudad_del_este",
    "pedro_juan_caballero"
   ]
  },
  {
   "id": "coronel_oviedo",
   "nombre": "Coronel Oviedo",
   "region": "este",
   "rival": "",
   "vecinos": [
    "caacupe",
    "villarrica",
    "ciudad_del_este",
    "san_pedro"
   ]
  },
  {
   "id": "villarrica",
   "nombre": "Villarrica",
   "region": "este",
   "rival": "dorita",
   "vecinos": [
    "paraguari",
    "coronel_oviedo",
    "caazapa"
   ]
  },
  {
   "id": "encarnacion",
   "nombre": "Encarnación",
   "region": "sur",
   "rival": "josecito",
   "vecinos": [
    "ciudad_del_este",
    "capitan_miranda",
    "caazapa",
    "san_juan_bautista"
   ]
  },
  {
   "id": "capitan_miranda",
   "nombre": "Capitán Miranda",
   "region": "sur",
   "rival": "miguelito",
   "vecinos": [
    "encarnacion"
   ]
  },
  {
   "id": "caazapa",
   "nombre": "Caazapá",
   "region": "sur",
   "rival": "",
   "vecinos": [
    "encarnacion",
    "villarrica",
    "san_juan_bautista"
   ]
  },
  {
   "id": "san_juan_bautista",
   "nombre": "San Juan Bautista",
   "region": "sur",
   "rival": "",
   "vecinos": [
    "paraguari",
    "encarnacion",
    "caazapa",
    "pilar"
   ]
  },
  {
   "id": "pilar",
   "nombre": "Pilar",
   "region": "sur",
   "rival": "",
   "vecinos": [
    "san_juan_bautista"
   ]
  },
  {
   "id": "villa_hayes",
   "nombre": "Villa Hayes",
   "region": "chaco",
   "rival": "",
   "vecinos": [
    "asuncion",
    "filadelfia"
   ]
  },
  {
   "id": "filadelfia",
   "nombre": "Filadelfia",
   "region": "chaco",
   "rival": "",
   "vecinos": [
    "villa_hayes",
    "fuerte_olimpo"
   ]
  },
  {
   "id": "fuerte_olimpo",
   "nombre": "Fuerte Olimpo",
   "region": "chaco",
   "rival": "",
   "vecinos": [
    "filadelfia",
    "concepcion"
   ]
  }
 ],
 "torneos": [
  {
   "id": "copa_norte",
   "nombre": "Copa Norte",
   "region": "norte",
   "niveles": [
    1,
    2,
    2
   ]
  },
  {
   "id": "copa_este",
   "nombre": "Copa Este",
   "region": "este",
   "niveles": [
    1,
    1,
    2
   ]
  },
  {
   "id": "copa_sur",
   "nombre": "Copa Sur",
   "region": "sur",
   "niveles": [
    1,
    2,
    2
   ]
  },
  {
   "id": "copa_central",
   "nombre": "Copa Central",
   "region": "central",
   "niveles": [
    1,
    1,
    2
   ]
  },
  {
   "id": "copa_chaco",
   "nombre": "Copa Chaco",
   "region": "chaco",
   "niveles": [
    2,
    2,
    2
   ]
  },
  {
   "id": "copa_paraguay",
   "nombre": "Copa Paraguay",
   "requiere_torneos": [
    "copa_central",
    "copa_norte",
    "copa_este",
    "copa_sur",
    "copa_chaco"
   ],
   "niveles": [
    2,
    2,
    2
   ],
   "rivales": [
    "comando",
    "josecito",
    "peluche"
   ],
   "canchas": [
    "asuncion",
    "ciudad_del_este",
    "polideportivo"
   ]
  }
 ],
 "canchasExtra": [
  {
   "id": "polideportivo",
   "nombre": "Polideportivo"
  }
 ]
};
