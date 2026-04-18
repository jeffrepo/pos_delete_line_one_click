# -*- coding: utf-8 -*-
{
    "name": "POS Delete Line One Click",
    "version": "19.0.1.0.0",
    "summary": "Elimina la linea completa del POS con un solo clic en borrar",
    "category": "Point of Sale",
    "author": "Jefferson Silva",
    "license": "LGPL-3",
    "depends": ["point_of_sale"],
    "assets": {
        "point_of_sale._assets_pos": [
            "pos_delete_line_one_click/static/src/js/order_summary_delete_line.js",
        ],
    },
    "installable": True,
    "application": False,
}
