/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3299786656")

  // update field
  collection.fields.addAt(4, new Field({
    "help": "",
    "hidden": false,
    "id": "select643686883",
    "maxSelect": 0,
    "name": "estado",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "solicitada",
      "en_diagnostico",
      "presupuestada",
      "aprobada",
      "rechazada",
      "en_reparacion",
      "lista",
      "entregada",
      "cancelada"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3299786656")

  // update field
  collection.fields.addAt(4, new Field({
    "help": "",
    "hidden": false,
    "id": "select643686883",
    "maxSelect": 0,
    "name": "estado",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "solicitada",
      " en_diagnostico",
      " presupuestada",
      " aprobada",
      " en_reparacion",
      " lista",
      " entregada",
      "rechazada ",
      "cancelada"
    ]
  }))

  return app.save(collection)
})
