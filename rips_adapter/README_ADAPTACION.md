# ADAPTACION RIPS - TuSalu

Esta carpeta contiene utilidades para la conversión y validación de archivos RIPS.

## Contenido

- `generator.py`: Script para convertir archivos planos (TXT) de RIPS a formato JSON y generar el XML de extensión de salud para Facturación Electrónica (FEV).

## Uso básico

```bash
python rips_adapter/generator.py --input ./rips_input --output ./rips_output
```

## Estructura de Salida

El script generará:
1. `RIPS_2019_JSON_adaptado.json`: Los datos estructurados en formato JSON.
2. `FEV_EXTENSION_SALUD.xml`: Fragmento XML para la integración con proveedores de factura electrónica.
