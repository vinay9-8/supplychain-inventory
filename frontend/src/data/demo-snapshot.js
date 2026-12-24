import summary_0 from './demo/summary_0.json';
import inventory_0 from './demo/inventory_0.json';
import suppliers_0 from './demo/suppliers_0.json';
import forecasts_0 from './demo/forecasts_0.json';
import forecasts_1 from './demo/forecasts_1.json';
import forecasts_2 from './demo/forecasts_2.json';
import forecasts_3 from './demo/forecasts_3.json';
import purchaseOrders_0 from './demo/purchaseOrders_0.json';
import shortages_0 from './demo/shortages_0.json';
import mitigation_0 from './demo/mitigation_0.json';
import dashboardExport_0 from './demo/dashboardExport_0.json';

export default {
  summary: summary_0,
  inventory: inventory_0,
  suppliers: suppliers_0,
  forecasts: [...forecasts_0,...forecasts_1,...forecasts_2,...forecasts_3],
  purchaseOrders: purchaseOrders_0,
  shortages: shortages_0,
  mitigation: mitigation_0,
  dashboardExport: dashboardExport_0,
};
