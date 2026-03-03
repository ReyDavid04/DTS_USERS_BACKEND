# Racks Summary GraphQL Query Examples

## Query básica con detalles mínimos
```graphql
query GetRacksSummary {
  racksSummary(input: {
    date: "2026-01-16"
    includeRackDetails: false
    filterType: "fullDay"
  }) {
    summary {
      totalRacks
      fisrtTimeRacksCount
      reprocessedRacksCount
      reprocessedRackSerials
    }
    racks {
      rack
      description
      createdAt
      processedRackAtLocal
    }
  }
}
```

## Query completa con todos los detalles
```graphql
query GetRacksSummaryDetailed {
  racksSummary(input: {
    date: "2026-01-16"
    includeRackDetails: true
    filterType: "fullShift"
  }) {
    summary {
      totalRacks
      fisrtTimeRacksCount
      reprocessedRacksCount
      reprocessedRackSerials
    }
    racks {
      rack
      description
      createdAt
      processedRackAtLocal
      reprocessingHistory {
        registerDate
        isFirtsTime
        revisedBy {
          _id
          clock
          userName
        }
        location {
          trLocation
          bay
          line
        }
      }
    }
  }
}
```

## Query solo para el resumen
```graphql
query GetOnlySummary {
  racksSummary(input: {
    date: "2026-01-16"
    includeRackDetails: false
    filterType: "fullDay"
  }) {
    summary {
      totalRacks
      fisrtTimeRacksCount
      reprocessedRacksCount
    }
  }
}
```

## Uso con variables
```graphql
query GetRacksSummary($input: RacksSummaryInput!) {
  racksSummary(input: $input) {
    summary {
      totalRacks
      fisrtTimeRacksCount
      reprocessedRacksCount
      reprocessedRackSerials
    }
    racks {
      rack
      description
      createdAt
      processedRackAtLocal
    }
  }
}
```

### Variables JSON:
```json
{
  "input": {
    "date": "2026-01-16",
    "includeRackDetails": false,
    "filterType": "fullDay"
  }
}
```

## Tipos de filtro disponibles:
- **fullDay**: 00:00 a 23:59 del mismo día
- **fullShift**: 06:00 del día de inicio hasta 05:59 del día siguiente
