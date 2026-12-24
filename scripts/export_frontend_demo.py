"""Export the repository's deterministic synthetic API data for a static demo."""
from pathlib import Path
import json

from backend.app import create_app
from backend.config import TestingConfig

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / 'frontend/src/data/demo'
ENDPOINTS = {
    'summary': '/api/dashboard/summary',
    'inventory': '/api/inventory',
    'suppliers': '/api/suppliers',
    'forecasts': '/api/forecasts',
    'purchaseOrders': '/api/purchase-orders',
    'shortages': '/api/shortages',
    'mitigation': '/api/mitigation',
}

def main():
    client = create_app(TestingConfig).test_client()
    result = {}
    for field, endpoint in ENDPOINTS.items():
        response = client.get(endpoint)
        if response.status_code != 200:
            raise RuntimeError(f'{endpoint} unexpectedly returned {response.status_code}')
        result[field] = response.get_json()
    response = client.get('/api/dashboard/export')
    if response.status_code != 200:
        raise RuntimeError('Dashboard CSV export failed')
    result['dashboardExport'] = response.get_data(as_text=True)
    TARGET.mkdir(parents=True, exist_ok=True)
    imports = []
    props = []
    for field, value in result.items():
        # Keep generated files small enough to review and distribute individually.
        pieces = [value[i:i+250] for i in range(0, len(value), 250)] if field == 'forecasts' else [value]
        names = []
        for i, piece in enumerate(pieces):
            name = f'{field}_{i}'
            path = TARGET / f'{name}.json'
            path.write_text(json.dumps(piece,ensure_ascii=False,separators=(',',':'))+'\n')
            imports.append(f"import {name} from './demo/{name}.json';")
            names.append(name)
        expression = '[' + ','.join('...'+name for name in names) + ']' if field == 'forecasts' else names[0]
        props.append(f'  {field}: {expression},')
    (TARGET.parent / 'demo-snapshot.js').write_text('\n'.join(imports)+'\n\nexport default {\n'+'\n'.join(props)+'\n};\n')
    print('Synthetic demo snapshot exported.')

if __name__ == '__main__':
    main()
