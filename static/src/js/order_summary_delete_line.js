/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { OrderSummary } from "@point_of_sale/app/screens/product_screen/order_summary/order_summary";

patch(OrderSummary.prototype, {
    async updateSelectedOrderline({ buffer, key }) {
        const order = this.pos.getOrder();
        let selectedLine = order?.getSelectedOrderline?.();

        if (selectedLine && key === "Backspace") {
            if (selectedLine.combo_parent_id) {
                selectedLine = selectedLine.combo_parent_id;
            }

            order.removeOrderline(selectedLine);
            this.numberBuffer.reset();
            this.pos.numpadMode = "quantity";
            return;
        }

        return await super.updateSelectedOrderline(...arguments);
    },
});
